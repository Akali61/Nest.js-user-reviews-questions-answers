import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { EvaluationsModule } from './evaluations/evaluations.module';
import { QuestionsModule } from './questions/questions.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: ':memory:',
      autoLoadEntities: true,  // entity’leri tek tek yazmana gerek yok
      synchronize: true,      // production için doğru: migration ile yönet
    }),
    UsersModule,
    RolesModule,
    EvaluationsModule,
    QuestionsModule, // yeni ekledik
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}