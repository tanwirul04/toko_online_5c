import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entity/entity.permissions.js';
import { CreatePermissionDto } from './dto/create-permission.js';
import { UpdatePermissionDto } from './dto/update-permission.js';
import { ALLOWED_PLACEHOLDERS } from './permission.constants.js';

@Injectable()
export class PermissionsService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    async findAll(): Promise<Permission[]> {
        // data yang sudah di-soft-delete otomatis tidak ikut tampil
        return this.permissionRepository.find({ order: { subject: 'ASC', action: 'ASC' } });
    }

    async findOne(id: string): Promise<Permission> {
        const permission = await this.permissionRepository.findOne({ where: { id } });
        if (!permission) {
            throw new NotFoundException('Permission tidak ditemukan');
        }
        return permission;
    }

    // conditions hanya boleh berisi teks/angka/boolean, dan placeholder yang dikenal.
    // Tidak ada ekspresi bebas dari database yang dijalankan.
    private validateConditions(conditions?: Record<string, any> | null) {
        if (!conditions) return;
        for (const [key, value] of Object.entries(conditions)) {
            if (!['string', 'number', 'boolean'].includes(typeof value)) {
                throw new BadRequestException(
                    `Nilai kondisi "${key}" hanya boleh teks, angka, atau true/false`,
                );
            }
            if (typeof value === 'string' && value.startsWith('$')
                && !(ALLOWED_PLACEHOLDERS as readonly string[]).includes(value)) {
                throw new BadRequestException(
                    `Placeholder "${value}" tidak dikenal. Yang tersedia: ${ALLOWED_PLACEHOLDERS.join(', ')}`,
                );
            }
        }
    }

    // membandingkan dua conditions tanpa peduli urutan key
    private sameConditions(a?: Record<string, any> | null, b?: Record<string, any> | null): boolean {
        const normalize = (c?: Record<string, any> | null) =>
            c ? JSON.stringify(Object.fromEntries(Object.entries(c).sort(([x], [y]) => x.localeCompare(y)))) : 'null';
        return normalize(a) === normalize(b);
    }

    // permission yang sama persis (action + subject + conditions + inverted) tidak boleh ganda
    private async ensureNotDuplicate(
        action: string, subject: string,
        conditions: Record<string, any> | null | undefined,
        inverted: boolean, excludeId?: string,
    ) {
        const candidates = await this.permissionRepository.find({ where: { action, subject } });
        const duplicate = candidates.find(
            (p) => p.id !== excludeId
                && p.inverted === inverted
                && this.sameConditions(p.conditions, conditions),
        );
        if (duplicate) {
            throw new ConflictException('Permission dengan action, subject, dan kondisi yang sama sudah ada');
        }
    }

    async create(dto: CreatePermissionDto): Promise<Permission> {
        this.validateConditions(dto.conditions);
        await this.ensureNotDuplicate(dto.action, dto.subject, dto.conditions, dto.inverted ?? false);
        const newPermission = this.permissionRepository.create({
            ...dto,
            conditions: dto.conditions ?? null,
        });
        return this.permissionRepository.save(newPermission);
    }

    async update(id: string, dto: UpdatePermissionDto): Promise<Permission> {
        const permission = await this.findOne(id);
        this.validateConditions(dto.conditions);
        const updated = this.permissionRepository.merge(permission, dto);
        await this.ensureNotDuplicate(
            updated.action, updated.subject, updated.conditions, updated.inverted, id,
        );
        return this.permissionRepository.save(updated);
    }

    async delete(id: string): Promise<{ message: string; deletedId: string }> {
        await this.findOne(id);
        // soft delete: baris tetap ada, kolom deleted_at diisi
        await this.permissionRepository.softDelete(id);
        return { message: 'Permission berhasil dihapus', deletedId: id };
    }
}