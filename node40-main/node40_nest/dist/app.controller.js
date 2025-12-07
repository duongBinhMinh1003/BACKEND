"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const swagger_1 = require("@nestjs/swagger");
const cache_manager_1 = require("@nestjs/cache-manager");
const microservices_1 = require("@nestjs/microservices");
class bodyDemoClass {
}
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], bodyDemoClass.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], bodyDemoClass.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], bodyDemoClass.prototype, "email", void 0);
let AppController = class AppController {
    constructor(appService, configService, cacheManager, client) {
        this.appService = appService;
        this.configService = configService;
        this.cacheManager = cacheManager;
        this.client = client;
    }
    sendData() {
        this.client.emit("order-data", { data: 123 });
        return this.client.send("order-data", { data: 123 });
    }
    getHello(req, id, id2, body) {
        return this.configService.get("KEY");
    }
    getHelloTwo(so1, so2) {
        try {
            return this.appService.tinhTong(Number(so1), Number(so2));
        }
        catch (exption) {
            console.log(exption);
            throw new common_1.HttpException(exption.response, exption.status);
        }
    }
    async demoCache() {
        let cacheData = await this.cacheManager.get("CACHE_1");
        console.log(cacheData);
        return "New data";
    }
    async setCache() {
        let cacheData = await this.cacheManager.get("CACHE_1");
        if (cacheData) {
            console.log("lần 2,..");
            return cacheData;
        }
        else {
            console.log("lần 1");
            this.cacheManager.set("CACHE_1", "new data", 5000);
        }
        return "New data";
    }
    createVideo() {
        this.cacheManager.del("CACHE_1");
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)("send-data"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "sendData", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Get)("/demo/:id2"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)("id")),
    __param(2, (0, common_1.Param)("id2")),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, bodyDemoClass]),
    __metadata("design:returntype", void 0)
], AppController.prototype, "getHello", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Get)("/tinhTong/:so1/:so2"),
    __param(0, (0, common_1.Param)("so1")),
    __param(1, (0, common_1.Param)("so2")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Number)
], AppController.prototype, "getHelloTwo", null);
__decorate([
    (0, common_1.Get)("demo-cache"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "demoCache", null);
__decorate([
    (0, common_1.Get)("set-cache"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "setCache", null);
__decorate([
    (0, common_1.Get)("remove-cache"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "createVideo", null);
exports.AppController = AppController = __decorate([
    (0, swagger_1.ApiTags)("app"),
    (0, common_1.Controller)("/app"),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __param(3, (0, common_1.Inject)("SEND_DATA")),
    __metadata("design:paramtypes", [app_service_1.AppService,
        config_1.ConfigService,
        cache_manager_1.Cache,
        microservices_1.ClientProxy])
], AppController);
//# sourceMappingURL=app.controller.js.map