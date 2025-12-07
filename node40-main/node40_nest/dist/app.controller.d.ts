import { AppService } from './app.service';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { ClientProxy } from '@nestjs/microservices';
declare class bodyDemoClass {
    id: number;
    name: string;
    email: string;
}
export declare class AppController {
    private readonly appService;
    private configService;
    private cacheManager;
    private client;
    constructor(appService: AppService, configService: ConfigService, cacheManager: Cache, client: ClientProxy);
    sendData(): import("rxjs").Observable<any>;
    getHello(req: Request, id: string, id2: string, body: bodyDemoClass): any;
    getHelloTwo(so1: number, so2: number): number;
    demoCache(): Promise<string>;
    setCache(): Promise<unknown>;
    createVideo(): void;
}
export {};
