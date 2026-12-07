export { User } from '../../auth/entity/entity-users.js';


// import {
// Entity,
// PrimaryGeneratedColumn,
// Column,
// CreateDateColumn,
// UpdateDateColumn,
// OneToMany,
// } from 'typeorm';




// @Entity('users')
// export class User {
//     @PrimaryGeneratedColumn('uuid')
//     id: string;

//     @Column({ length: 100 })
//     name: string;

//     @Column({ unique: true, length: 150 })
//     email: string;

//     // Hanya menyimpan password hash, bukan password asli.
//     @Column({ select: false })
//     password: string;

//     @Column({ default: true })
//     isActive: boolean;

//     @CreateDateColumn()
//     createdAt: Date;
    
//     @UpdateDateColumn()
//     updatedAt: Date;


// }