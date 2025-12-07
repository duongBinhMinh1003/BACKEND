/// <reference types="multer" />
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare const fileInter: import("@nestjs/common").Type<import("@nestjs/common").NestInterceptor<any, any>>;
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    upload(file: Express.Multer.File): Express.Multer.File;
    uploadMultiple(files: Express.Multer.File): Express.Multer.File;
    create(createUserDto: CreateUserDto): string;
    findAll(req: any): Promise<{
        user_id: number;
        full_name: string;
        email: string;
        avatar: string;
        pass_word: string;
        face_app_id: string;
        role: string;
        refresh_token: string;
    }[]>;
    findOne(id: string): string;
    update(id: string, updateUserDto: UpdateUserDto): string;
    remove(id: string): string;
    login(body: any): Promise<string>;
}
