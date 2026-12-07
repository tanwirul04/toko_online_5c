import { Controller, Get, Post, Param, Body, Put, Delete, ParseUUIDPipe } from '@nestjs/common';
import { RolesService } from './roles.service.js';
import { CreateRoleDto } from './dto/create-role.js';
import { UpdateRoleDto } from './dto/update-role.js';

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
    @Put(':id')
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
}