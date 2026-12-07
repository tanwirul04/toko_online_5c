import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entity/role.entity.js';
import { UserRole } from './entity/user-role.entity.js';
import { Permission } from '../permissions/entity/entity.permissions.js';
import { RolePermission } from '../permissions/entity/role-permissions.entity.js';
import { CreateRoleDto } from './dto/create-role.js';
import { UpdateRoleDto } from './dto/update-role.js';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
        @InjectRepository(UserRole)
        private readonly userRoleRepository: Repository<UserRole>,
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
        @InjectRepository(RolePermission)
        private readonly rolePermissionRepository: Repository<RolePermission>,
    ) {}

    async findAll(): Promise<Role[]> {
        return this.roleRepository.find({ order: { name: 'ASC' } });
    }

    async findOne(id: string): Promise<Role> {
        const role = await this.roleRepository.findOne({
            where: { id },
            // ikut tampilkan permission yang dimiliki role ini
            relations: { rolePermissions: { permission: true } },
        });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }
        // buang permission yang sudah di-soft-delete
        role.rolePermissions = role.rolePermissions.filter((rp) => rp.permission);
        return role;
    }

    private async ensureRoleExists(id: string): Promise<Role> {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }
        return role;
    }

    async create(dto: CreateRoleDto): Promise<Role> {
        const newRole = this.roleRepository.create(dto);
        try {
            return await this.roleRepository.save(newRole);
        } catch (error: any) {
            // 23505 = pelanggaran unique (nama role sudah ada)
            if (error?.code === '23505' || error?.driverError?.code === '23505') {
                throw new ConflictException('Nama role sudah digunakan');
            }
            throw error;
        }
    }

    async update(id: string, dto: UpdateRoleDto): Promise<Role> {
        const role = await this.ensureRoleExists(id);
        const updated = this.roleRepository.merge(role, dto);
        try {
            return await this.roleRepository.save(updated);
        } catch (error: any) {
            if (error?.code === '23505' || error?.driverError?.code === '23505') {
                throw new ConflictException('Nama role sudah digunakan');
            }
            throw error;
        }
    }

    async delete(id: string): Promise<{ message: string; deletedId: string }> {
        await this.ensureRoleExists(id);

        // role yang masih dipakai user tidak boleh dihapus begitu saja
        const usedBy = await this.userRoleRepository.count({ where: { roleId: id } });
        if (usedBy > 0) {
            throw new ConflictException(
                `Role masih digunakan oleh ${usedBy} user. Cabut role dari user terlebih dahulu`,
            );
        }

        // role_permissions ikut terhapus (ON DELETE CASCADE)
        await this.roleRepository.delete(id);
        return { message: 'Role berhasil dihapus', deletedId: id };
    }

    //daftar permission milik satu role
    async findPermissions(roleId: string) {
        const role = await this.ensureRoleExists(roleId);
        const rolePermissions = await this.rolePermissionRepository.find({
            where: { roleId },
            relations: { permission: true },
        });
        return {
            roleId: role.id,
            name: role.name,
            // permission yang sudah di-soft-delete tidak ikut tampil
            permissions: rolePermissions.map((rp) => rp.permission).filter(Boolean),
        };
    }

    //menambahkan permission ke role
    async assignPermission(roleId: string, permissionId: string) {
        await this.ensureRoleExists(roleId);

        const permission = await this.permissionRepository.findOne({ where: { id: permissionId } });
        if (!permission) {
            throw new NotFoundException('Permission tidak ditemukan');
        }
        if (!permission.isActive) {
            throw new BadRequestException('Permission tidak aktif');
        }

        const existing = await this.rolePermissionRepository.findOne({ where: { roleId, permissionId } });
        if (existing) {
            // idempotent: sudah terpasang, anggap berhasil
            return { message: 'Permission sudah terpasang pada role ini', roleId, permissionId };
        }

        await this.rolePermissionRepository.save(
            this.rolePermissionRepository.create({ roleId, permissionId }),
        );
        return {
            message: 'Permission berhasil ditambahkan ke role',
            roleId,
            permissionId,
            permission: { id: permission.id, action: permission.action, subject: permission.subject },
        };
    }

    //menghapus permission dari role
    async removePermission(roleId: string, permissionId: string) {
        await this.ensureRoleExists(roleId);

        const existing = await this.rolePermissionRepository.findOne({ where: { roleId, permissionId } });
        if (!existing) {
            throw new NotFoundException('Role tidak memiliki permission ini');
        }

        await this.rolePermissionRepository.delete({ roleId, permissionId });
        return { message: 'Permission berhasil dihapus dari role', roleId, permissionId };
    }
}