

import { Module } from "@nestjs/common";
import { ClientConfigService } from "./client-config.service";
import { ConfigModule } from "@nestjs/config"
import * as Joi from "joi"

@Module({
    imports: [ConfigModule.forRoot({
        isGlobal: false,
        validationSchema: Joi.object({
            USER_PORT: Joi.number().required(),
            BOOK_PORT: Joi.number().required()
        })
    })],
    providers: [ClientConfigService],
    exports: [ClientConfigService]
})

export class ClientConfigModule { }