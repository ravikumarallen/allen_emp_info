import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AssetRequestModule } from './asset-request/asset-request.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './entities/master-employee.entity';
import { Asset } from './entities/master-asset.entity';
import { AssetRequest } from './entities/trans-asset-request.entity';
import { NotificationModule } from './notification/notification.module';
@Module({
  
  imports: [ConfigModule.forRoot({isGlobal: true,  envFilePath: '.env'}),
     TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [
        Employee,
        Asset,
        AssetRequest,
      ],

      // autoLoadEntities: true,

      synchronize: false,
}), AssetRequestModule, NotificationModule],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
