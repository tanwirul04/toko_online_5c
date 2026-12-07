import { IsBoolean, IsIn, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import { PERMISSION_ACTIONS, PERMISSION_SUBJECTS } from '../permission.constants.js';

// semua field opsional: kirim hanya field yang ingin diubah
export class UpdatePermissionDto {
    @IsOptional()
    @IsIn(PERMISSION_ACTIONS, { message: `action harus salah satu dari: ${PERMISSION_ACTIONS.join(', ')}` })
    readonly action?: string;

    @IsOptional()
    @IsIn(PERMISSION_SUBJECTS, { message: `subject harus salah satu dari: ${PERMISSION_SUBJECTS.join(', ')}` })
    readonly subject?: string;

    @IsOptional()
    @IsObject({ message: 'conditions harus berupa objek' })
    readonly conditions?: Record<string, any>;

    @IsOptional()
    @IsBoolean({ message: 'inverted harus berupa true atau false' })
    readonly inverted?: boolean;

    @IsOptional()
    @IsString({ message: 'Deskripsi permission harus berupa teks' })
    @MaxLength(255, { message: 'Deskripsi permission maksimal 255 karakter' })
    readonly description?: string;

    @IsOptional()
    @IsBoolean({ message: 'isActive harus berupa true atau false' })
    readonly isActive?: boolean;
}