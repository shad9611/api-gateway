import { Module } from '@nestjs/common';
import {
    ClientsModule, Transport
} from '@nestjs/microservices';
import { environments, NATS_SERVICE } from 'src/config';

@Module({
    imports: [
        ClientsModule.register([
            {
                name: NATS_SERVICE,
                transport: Transport.NATS,
                options: {
                    servers: environments.natsServer
                }
            }
        ])
    ],
    exports: [
        ClientsModule.register([
            {
                name: NATS_SERVICE,
                transport: Transport.NATS,
                options: {
                    servers: environments.natsServer
                }
            }
        ])
    ]
})

export class NatsModule { }