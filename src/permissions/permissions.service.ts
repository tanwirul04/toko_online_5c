import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entity/entity.permissions.js';
import { CreatePermissionDto } from './dto/create-permission.js';
import { UpdatePermissionDto } from './dto/update-permission.js';

@Injectable()
export class PermissionsService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    async findAll(): Promise<Permission[]> {
        // data yang sudah di-soft-delete otomatis tidak ikut tampil
        return this.permissionRepository.find({ order: { name: 'ASC' } });
    }

    async findOne(id: string): Promise<Permission> {
        const permission = await this.permissionRepository.findOne({ where: { id } });
        if (!permission) {
            throw new NotFoundException('Permission tidak ditemukan');
        }
        return permission;
    }

    async create(dto: CreatePermissionDto): Promise<Permission> {
        const newPermission = this.permissionRepository.create(dto);
        try {
            return await this.permissionRepository.save(newPermission);
        } catch (error: any) {
            // 23505 = pelanggaran unique (nama permission sudah ada)
            if (error?.code === '23505' || error?.driverError?.code === '23505') {
                throw new ConflictException('Nama permission sudah digunakan');
            }
            throw error;
        }
    }

    async update(id: string, dto: UpdatePermissionDto): Promise<Permission> {
        const permission = await this.findOne(id);
        const updated = this.permissionRepository.merge(permission, dto);
        try {
            return await this.permissionRepository.save(updated);
        } catch (error: any) {
            if (error?.code === '23505' || error?.driverError?.code === '23505') {
                throw new ConflictException('Nama permission sudah digunakan');
            }
            throw error;
        }
    }

    async delete(id: string): Promise<{ message: string; deletedId: string }> {
        await this.findOne(id);
        // soft delete: baris tetap ada, kolom deleted_at diisi
        await this.permissionRepository.softDelete(id);
        return { message: 'Permission berhasil dihapus', deletedId: id };
    }
}