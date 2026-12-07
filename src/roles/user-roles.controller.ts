import { Controller, Get, Post, Delete, Param, Body, ParseUUIDPipe } from '@nestjs/common';
import { UserRolesService } from './user-roles.service.js';
import { AssignRoleDto } from './dto/assign-role.js';

@Controller('users/:userId/roles')
export class UserRolesController {
    constructor(private userRolesService: UserRolesService) {}

    //menampilkan semua role milik user
    @Get()
    getUserRoles(@Param('userId', ParseUUIDPipe) userId: string) {
        return this.userRolesService.findRolesByUser(userId);
    }

    //menambahkan role ke user
    @Post()
    assignRole(
        @Param('userId', ParseUUIDPipe) userId: string,
        @Body() body: AssignRoleDto,
    ) {
        return this.userRolesService.assign(userId, body.roleId);
    }

    //menghapus role dari user
    @Delete(':roleId')
    removeRole(
        @Param('userId', ParseUUIDPipe) userId: string,
        @Param('roleId', ParseUUIDPipe) roleId: string,
    ) {
        return this.userRolesService.remove(userId, roleId);
    }
}