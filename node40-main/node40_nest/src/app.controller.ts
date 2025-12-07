import { Body, Controller, Delete, Get, HttpCode, HttpException, Inject, Param, Post, Put, Query, Req, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { ApiBody, ApiParam, ApiProperty, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CACHE_MANAGER, Cache, CacheInterceptor } from '@nestjs/cache-manager';
import { ClientProxy } from '@nestjs/microservices';

// entities => DAO: Data Access Object => model (sequelize, prisma,...)
// DTO: data transfer object

// type
type bodyDemo = {
  id: number,
  name: string,
  email: string
}
// interface
// class
class bodyDemoClass {

  @ApiProperty()
  id: number

  @ApiProperty()
  name: string

  @ApiProperty()
  email: string
}
@ApiTags("app")
@Controller("/app")
export class AppController {
  constructor(
    private readonly appService: AppService,
    private configService: ConfigService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,

    @Inject("SEND_DATA") private client: ClientProxy
  ) { }

  // yarn add @nestjs/microservices
  // yarn add amqplib amqp-connection-manager


  @Get("send-data")
  sendData() {

    // return this.client.send("order-data", { data: 123 });
    this.client.emit("order-data", { data: 123 });
    return this.client.send("order-data", { data: 123 });
  }








  // requests
  // @ApiQuery({
  //   name: "id"
  // })
  // @ApiParam({
  //   name: "id2"
  // })
  // @ApiBody({
  //   type: bodyDemoClass
  // })
  @HttpCode(200)
  @Get("/demo/:id2")
  getHello(
    @Req() req: Request,

    @Query("id") id: string,
    @Param("id2") id2: string,
    @Body() body: bodyDemoClass

  ) {

    // Request

    // query string => /demo?id=123
    // let { id } = req.query;
    // query params
    // let { id2 } = req.params;

    // body (json)
    // let { name, email } = body;

    return this.configService.get("KEY")
  }


  @HttpCode(200)
  @Get("/tinhTong/:so1/:so2")
  getHelloTwo(@Param("so1") so1: number, @Param("so2") so2: number): number {
    try {

      return this.appService.tinhTong(Number(so1), Number(so2));
    }
    catch (exption) {
      console.log(exption)
      throw new HttpException(exption.response, exption.status)
    }
  }


  // @UseInterceptors(CacheInterceptor)
  @Get("demo-cache")
  async demoCache() {
    let cacheData = await this.cacheManager.get("CACHE_1")
    console.log(cacheData)
    return "New data"
  }

  @Get("set-cache")
  async setCache() {


    let cacheData = await this.cacheManager.get("CACHE_1")
    if (cacheData) {
      console.log("lần 2,..")
      return cacheData
    }
    else {
      // prisma.video.findMany() => 100 000
      console.log("lần 1")
      this.cacheManager.set("CACHE_1", "new data", 5000)
    }


    return "New data";
  }
  @Get("remove-cache")
  createVideo() {
    this.cacheManager.del("CACHE_1")
  }



}

// yarn add redis cache-manager-redis-store@2.0.0
