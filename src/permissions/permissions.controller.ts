import { Controller, Get, Post, Param, Body, Patch, Delete, ParseUUIDPipe } from '@nestjs/common';
import { PermissionsService } from './permissions.service.js';
import { CreatePermissionDto } from './dto/create-permission.js';
import { UpdatePermissionDto } from './dto/update-permission.js';

@Controller('permissions')
export class PermissionsController {
    constructor(private permissionService: PermissionsService) {}

    //menampilkan daftar permission
    @Get()
    getAllPermissions() {
        return this.permissionService.findAll();
    }

    //mengambil data permission berdasarkan id
    @Get(':id')
    getPermissionById(@Param('id', ParseUUIDPipe) id: string) {
        return this.permissionService.findOne(id);
    }

    //menyimpan permission baru
    @Post()
    createPermission(@Body() permission: CreatePermissionDto) {
        return this.permissionService.create(permission);
    }

    //update permission berdasarkan id
    @Patch(':id')
    updatePermission(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() permission: UpdatePermissionDto,
    ) {
        return this.permissionService.update(id, permission);
    }

    //menghapus permission berdasarkan id (soft delete)
    @Delete(':id')
    deletePermission(@Param('id', ParseUUIDPipe) id: string) {
        return this.permissionService.delete(id);
    }
}