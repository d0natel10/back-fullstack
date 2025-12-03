import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminService {
    getData() {
        return { testAdmin: true };
    }
}
