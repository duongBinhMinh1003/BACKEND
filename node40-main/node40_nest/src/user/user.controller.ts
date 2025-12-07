import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UploadedFiles, UseGuards, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { ApiBody, ApiConsumes, ApiProperty, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

class FileUploadDto {
  @ApiProperty({ type: 'string', format: 'binary' })
  avatar: any;
}

class FilesUploadDto {
  @ApiProperty({ type: 'array', items: { type: 'string', format: 'binary' } })
  avatar: any[];
}


export const fileInter = FileInterceptor("avatar", {
  storage: diskStorage({
    destination: process.cwd() + "/public/img",
    filename: (req, file, callback) => callback(null, new Date().getTime() + "_" + file.originalname)
  })
})

@UseGuards(AuthGuard("jwt"))
@ApiTags("user")
@Controller('/user')
export class UserController {
  constructor(private readonly userService: UserService) { }


  @UseGuards(AuthGuard("jwt"))
  //yarn add  @types/multer
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: FileUploadDto
  })
  @UseInterceptors(fileInter)
  @Post("/upload")
  upload(@UploadedFile() file: Express.Multer.File) {

    return file
  }




  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: FilesUploadDto
  })
  @UseInterceptors(FilesInterceptor("avatar", 5, {
    storage: diskStorage({
      destination: process.cwd() + "/public/img",
      filename: (req, file, callback) => callback(null, new Date().getTime() + "_" + file.originalname)
    })
  }))
  @Post("/upload-multiple")
  uploadMultiple(@UploadedFiles() files: Express.Multer.File) {

    return files
  }








  @Post()
  create(@Body() createUserDto: CreateUserDto) {


    return this.userService.create(createUserDto);
  }

  @UseGuards(AuthGuard("jwt"))
  @Get()
  findAll(@Req() req) {

    let data = req.user;

    return this.userService.findAll();
  }

  @Get('/:id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch('/:id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete('/:id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }

  @Post("/login")
  login(@Body() body) {
    return this.userService.login(body);
  }
}

