import { IsBoolean, IsIn, IsNotEmpty, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import { PERMISSION_ACTIONS, PERMISSION_SUBJECTS } from '../permission.constants.js';

export class CreatePermissionDto {
    @IsNotEmpty({ message: 'action harus diisi' })
    @IsIn(PERMISSION_ACTIONS, { message: `action harus salah satu dari: ${PERMISSION_ACTIONS.join(', ')}` })
    readonly action: string;

    @IsNotEmpty({ message: 'subject harus diisi' })
    @IsIn(PERMISSION_SUBJECTS, { message: `subject harus salah satu dari: ${PERMISSION_SUBJECTS.join(', ')}` })
    readonly subject: string;

    // contoh: { "authorId": "$user.id" }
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