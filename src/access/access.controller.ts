import { Controller, Get, UseGuards } from '@nestjs/common';
import { AccessService } from './access.service';
import { AdminGuard } from './admin.guard';

@Controller('access')
export class AccessController {
    constructor(private accessService: AccessService) { }

    @UseGuards(AdminGuard)
    @Get('check')
    checkAccess() {
        return this.accessService.check();
    }
}
