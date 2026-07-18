import { ConfigService } from "@nestjs/config"
import { Transport, ClientOptions } from "@nestjs/microservices"



export class ClientConfigService {
    constructor(private config: ConfigService) { }


    getBooksClientPort(): number {
        return this.config.get<number>("BOOK_PORT", 3002)
    }


    getUserClientPort(): number {
        return this.config.get<number>("USER_PORT", 3001)
    }


    getBooksClientConfig(): ClientOptions {
        return {
            transport: Transport.TCP,
            options: {
                port: this.getBooksClientPort()
            }
        }
    }

    getUserClientConfig(): ClientOptions {
        return {
            transport: Transport.TCP,
            options: {
                port: this.getUserClientPort()
            }
        }
    }

}