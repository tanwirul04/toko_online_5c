import { IsNotEmpty, IsUUID } from 'class-validator';

export class AssignPermissionDto {
    @IsNotEmpty({ message: 'permissionId harus diisi' })
    @IsUUID('4', { message: 'permissionId harus berupa UUID yang valid' })
    readonly permissionId: string;
}