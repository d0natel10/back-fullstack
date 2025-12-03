import { Injectable } from '@nestjs/common';

@Injectable()
export class AccessService {
    check() {
        return { access: true };
    }
}
