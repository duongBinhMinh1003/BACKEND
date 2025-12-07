import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategy/jwt.strategy';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store'
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [

    ClientsModule.register([{
      name: "SEND_DATA",
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://root:1234@localhost:5672'],
        queue: "send_data_queue",
        queueOptions: {
          durable: false
        }
      }
    }]),

    CacheModule.register({
      store: redisStore,
      host: 'localhost',
      port: 6379,
      isGlobal: true,
      // ttl: 86400000 // time to life (ms) => RAM
      // ttl: 2000 // Redis (s)

    }),


    UserModule,

    ConfigModule.forRoot({
      isGlobal: true
    }),

    JwtModule.register({ global: true })
  ],
  controllers: [AppController],
  providers: [AppService, JwtStrategy],
})
// module gốc
export class AppModule { }


// module: kết nối controller và service của đối tượng. Kết nối Module của đối tượng khác
// controller: tạo API, request, response
// service: xử lý chức năng, truy vấn data, ...

// decorator: @

// nest g resource user

// PRISMA ORM
// yarn add prisma @prisma/client
// yarn prisma init
// Update chuỗi kết nối CSDL
// yarn prisma db pull
// yarn prisma generate
