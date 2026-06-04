import { Logger, ValidationPipe } from "@nestjs/common";
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalRpcExceptionFilter } from "./common/exceptions/rpc-exception.filter";
import { environments } from "./config";

async function main() {
  const logger = new Logger('Gateway');
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api')
  app.useGlobalFilters(new GlobalRpcExceptionFilter())
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }));
  await app.listen(environments.port);
  logger.log(`Gateway is running on port ${environments.port}`);
}
main();
