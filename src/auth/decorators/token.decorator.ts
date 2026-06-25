import { createParamDecorator, ExecutionContext, InternalServerErrorException } from "@nestjs/common";

export const Token = createParamDecorator((_: unknown, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest()
    if (!req.token) {
        throw new InternalServerErrorException('Token not provided from auth.guard')
    } else {
        return req.token
    }
})