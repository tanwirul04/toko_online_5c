import { MigrationInterface, QueryRunner } from "typeorm";

// Mengubah tabel permissions dari satu kolom "name"
// menjadi struktur "action" + "subject" + "conditions" + "inverted".
export class PermissionActionSubject1796700000000 implements MigrationInterface {
    name = 'PermissionActionSubject1796700000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Data permission lama memakai format "name" yang tidak bisa dipetakan otomatis
        // ke action/subject, jadi dikosongkan (role_permissions ikut terhapus lewat CASCADE).
        await queryRunner.query(`DELETE FROM "permissions"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "UQ_48ce552495d14eae9b187bb6716"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "action" character varying(50) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "subject" character varying(100) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "conditions" jsonb`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "inverted" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "permissions"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "inverted"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "conditions"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "subject"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "action"`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "name" character varying(100) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "UQ_48ce552495d14eae9b187bb6716" UNIQUE ("name")`);
    }

}
