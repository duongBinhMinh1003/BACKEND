import { HttpException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {

  constructor(private configService: ConfigService) { }

  getHello(): string {
    return this.configService.get("KEY");
  }

  tinhTong(so1: number, so2: number): number {
    try {


      return so1 + so2
    }
    catch (exption) {
      throw new HttpException("Lỗi server", 500)
    }
  }
}
