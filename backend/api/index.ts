import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import express, { Request, Response } from 'express';

const expressApp = express();
let isBootstrapped = false;

async function bootstrap(): Promise<void> {
  if (isBootstrapped) return;
  const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp), {
    logger: false,
  });
  app.enableCors({ origin: process.env.FRONTEND_URL || '*' });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  await app.init();
  isBootstrapped = true;
}

export default async (req: Request, res: Response) => {
  await bootstrap();
  expressApp(req, res);
};
