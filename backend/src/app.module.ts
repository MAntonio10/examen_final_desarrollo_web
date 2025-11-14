import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { TurnosModule } from './turnos/turnos.module';

@Module({
  imports: [PrismaModule, TurnosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
