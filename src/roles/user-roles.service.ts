import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRole } from './entity/user-role.entity.js';
import { Role } from './entity/role.entity.js';
import { User } from '../auth/entity/entity-users.js';

@Injectable()
export class UserRolesService {
    constructor(
        @InjectRepository(UserRole)
        private readonly userRoleRepository: Repository<UserRole>,
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    // memastikan user ada, kalau tidak lempar 404
    private async ensureUserExists(userId: string): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new NotFoundException('User tidak ditemukan');
        }
        return user;
    }

    //daftar role milik satu user
    async findRolesByUser(userId: string) {
        const user = await this.ensureUserExists(userId);
        const userRoles = await this.userRoleRepository.find({
            where: { userId },
            relations: { role: true },
        });
        return {
            userId: user.id,
            name: user.name,
            email: user.email,
            roles: userRoles.map((ur) => ur.role),
        };
    }

    //menambahkan role ke user
    async assign(userId: string, roleId: string) {
        await this.ensureUserExists(userId);

        const role = await this.roleRepository.findOne({ where: { id: roleId } });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }
        if (!role.isActive) {
            throw new BadRequestException('Role tidak aktif');
        }

        const existing = await this.userRoleRepository.findOne({ where: { userId, roleId } });
        if (existing) {
            throw new ConflictException('User sudah memiliki role ini');
        }

        await this.userRoleRepository.save(this.userRoleRepository.create({ userId, roleId }));
        return { message: 'Role berhasil ditambahkan ke user', userId, roleId, roleName: role.name };
    }

    //menghapus role dari user
    async remove(userId: string, roleId: string) {
        await this.ensureUserExists(userId);

        const existing = await this.userRoleRepository.findOne({ where: { userId, roleId } });
        if (!existing) {
            throw new NotFoundException('User tidak memiliki role ini');
        }

        await this.userRoleRepository.delete({ userId, roleId });
        return { message: 'Role berhasil dihapus dari user', userId, roleId };
    }
}