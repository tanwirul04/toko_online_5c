import { IsNotEmpty, IsUUID } from 'class-validator';

export class AssignRoleDto {
    @IsNotEmpty({ message: 'roleId harus diisi' })
    @IsUUID('4', { message: 'roleId harus berupa UUID yang valid' })
    readonly roleId: string;
}