import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateRoleDto {
    @IsNotEmpty({ message: 'Nama role harus diisi' })
    @IsString({ message: 'Nama role harus berupa teks' })
    @MaxLength(50, { message: 'Nama role maksimal 50 karakter' })
    readonly name: string;

    @IsOptional()
    @IsString({ message: 'Deskripsi role harus berupa teks' })
    @MaxLength(255, { message: 'Deskripsi role maksimal 255 karakter' })
    readonly description?: string;

    @IsOptional()
    @IsBoolean({ message: 'isActive harus berupa true atau false' })
    readonly isActive?: boolean;
}