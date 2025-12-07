import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaClient } from '@prisma/client';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class UserService {

  constructor(private jwtService: JwtService) { }

  prisma = new PrismaClient()

  login(body) {
    // check email
    // check pass

    let token = this.jwtService.signAsync(
      { data: "abc" },
      { secret: "BI_MAT", expiresIn: "5m" });

    return token;
  }

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  async findAll() {
    let data = await this.prisma.users.findMany();

    return data;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
