import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaClient } from '@prisma/client';
import { JwtService } from '@nestjs/jwt';
export declare class UserService {
    private jwtService;
    constructor(jwtService: JwtService);
    prisma: PrismaClient<import(".prisma/client").Prisma.PrismaClientOptions, never, import("@prisma/client/runtime/library").DefaultArgs>;
    login(body: any): Promise<string>;
    create(createUserDto: CreateUserDto): string;
    findAll(): Promise<{
        user_id: number;
        full_name: string;
        email: string;
        avatar: string;
        pass_word: string;
        face_app_id: string;
        role: string;
        refresh_token: string;
    }[]>;
    findOne(id: number): string;
    update(id: number, updateUserDto: UpdateUserDto): string;
    remove(id: number): string;
}
