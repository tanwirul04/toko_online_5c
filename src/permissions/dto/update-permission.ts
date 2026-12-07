import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

// semua field opsional, kirim hanya field yang ingin diubah
export class UpdatePermissionDto {
    @IsOptional()
    @IsString({ message: 'Nama permission harus berupa teks' })
    @MaxLength(100, { message: 'Nama permission maksimal 100 karakter' })
    readonly name?: string;

    @IsOptional()
    @IsString({ message: 'Deskripsi permission harus berupa teks' })
    @MaxLength(255, { message: 'Deskripsi permission maksimal 255 karakter' })
    readonly description?: string;

    @IsOptional()
    @IsBoolean({ message: 'isActive harus berupa true atau false' })
    readonly isActive?: boolean;
}