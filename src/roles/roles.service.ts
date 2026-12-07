import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entity/role.entity.js';
import { CreateRoleDto } from './dto/create-role.js';
import { UpdateRoleDto } from './dto/update-role.js';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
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
        const role = await this.findOne(id);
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
        await this.findOne(id);
        // user_roles dan role_permissions ikut terhapus (ON DELETE CASCADE)
        await this.roleRepository.delete(id);
        return { message: 'Role berhasil dihapus', deletedId: id };
    }
}