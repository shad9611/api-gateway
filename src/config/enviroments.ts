/// <reference types="node" />
import 'dotenv/config';
import * as joi from 'joi';

interface EnvConfig {
    PORT: number;
    NATS_SERVER: string;
}

const envConfigSchema = joi.object({
    PORT: joi.number().required(),
    NATS_SERVER: joi.string().required(),
}).unknown()

const { error, value } = envConfigSchema.validate({ ...process.env })

if (error) {
    throw new Error(`Environments error: ${error.message}`);

}

const env: EnvConfig = value
export const environments = {
    port: env.PORT,
    natsServer: env.NATS_SERVER
}