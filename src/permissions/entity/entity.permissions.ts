import {
    Entity, PrimaryGeneratedColumn, Column, OneToMany,
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn
} from 'typeorm';
import type { Relation } from 'typeorm';
import { RolePermission } from './role-permissions.entity.js';


@Entity('permissions')
export class Permission {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    // aksi yang diizinkan: create, read, update, delete, manage
    @Column({ type: 'varchar', length: 50 })
    action: string;

    // resource yang diakses: Product, Order, User, dst.
    @Column({ type: 'varchar', length: 100 })
    subject: string;

    // kondisi tambahan untuk ABAC, contoh: { "authorId": "$user.id" }
    @Column({ type: 'jsonb', nullable: true })
    conditions: Record<string, any> | null;

    // menandai aturan penolakan (cannot)
    @Column({ type: 'boolean', default: false })
    inverted: boolean;

    @Column({ type: "varchar", length: 255, nullable: true })
    description: string;

    @Column({ type: "boolean", default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at" })
    updatedAt: Date;

    @DeleteDateColumn({ name: "deleted_at", nullable: true })
    deletedAt: Date | null;

    @OneToMany(
        () => RolePermission,
        (rolePermission) => rolePermission.permission,
    )
    rolePermissions: Relation<RolePermission[]>;
}