import { Controller, Get, Post, Param, Body, Patch, Delete, ParseUUIDPipe } from '@nestjs/common';
import { RolesService } from './roles.service.js';
import { CreateRoleDto } from './dto/create-role.js';
import { UpdateRoleDto } from './dto/update-role.js';
import { AssignPermissionDto } from './dto/assign-permission.js';

@Controller('roles')
export class RolesController {
    constructor(private roleService: RolesService) {}

    //menampilkan daftar role
    @Get()
    getAllRoles() {
        return this.roleService.findAll();
    }

    //mengambil data role berdasarkan id
    @Get(':id')
    getRoleById(@Param('id', ParseUUIDPipe) id: string) {
        return this.roleService.findOne(id);
    }

    //menyimpan role baru
    @Post()
    createRole(@Body() role: CreateRoleDto) {
        return this.roleService.create(role);
    }

    //update role berdasarkan id
    @Patch(':id')
    updateRole(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() role: UpdateRoleDto,
    ) {
        return this.roleService.update(id, role);
    }

    //menghapus role berdasarkan id
    @Delete(':id')
    deleteRole(@Param('id', ParseUUIDPipe) id: string) {
        return this.roleService.delete(id);
    }

    //menampilkan semua permission milik role
    @Get(':id/permissions')
    getRolePermissions(@Param('id', ParseUUIDPipe) id: string) {
        return this.roleService.findPermissions(id);
    }

    //menambahkan permission ke role
    @Post(':id/permissions')
    assignPermission(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() body: AssignPermissionDto,
    ) {
        return this.roleService.assignPermission(id, body.permissionId);
    }

    //menghapus permission dari role
    @Delete(':id/permissions/:permissionId')
    removePermission(
        @Param('id', ParseUUIDPipe) id: string,
        @Param('permissionId', ParseUUIDPipe) permissionId: string,
    ) {
        return this.roleService.removePermission(id, permissionId);
    }
}