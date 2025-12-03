import { Controller, Get, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminGuard } from '../access/admin.guard';

@Controller('admin')
export class AdminController {
    constructor(private adminService: AdminService) { }

    @UseGuards(AdminGuard)
    @Get('data')
    getData() {
        return this.adminService.getData();
    }
}
