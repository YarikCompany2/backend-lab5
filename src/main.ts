import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Products Lab 5')
    .addOAuth2({
      type: 'oauth2',
      flows: {
        authorizationCode: {
          authorizationUrl: 'http://localhost:8080/realms/Yaroslav/protocol/openid-connect/auth',
          tokenUrl: 'http://localhost:8080/realms/Yaroslav/protocol/openid-connect/token',
          scopes: { openid: 'openid' },
        },
      },
    }, 'keycloak')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
  swaggerOptions: {
    oauth2RedirectUrl: 'http://localhost:3000/api/oauth2-redirect.html',
    persistAuthorization: true,
  },
});
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
