import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssetRequestController } from './asset-request.controller';
import { AssetRequestService } from './asset-request.service';
import { AssetRequest } from '../entities/trans-asset-request.entity';
import { Employee } from '../entities/master-employee.entity';
import { Asset } from '../entities/master-asset.entity';
import { HttpModule } from '@nestjs/axios';
import { NotificationModule } from 'src/notification/notification.module';
@Module({
  imports: [TypeOrmModule.forFeature([ 
      Employee,
      Asset,
      AssetRequest,]),
      HttpModule,NotificationModule],

  controllers: [AssetRequestController],
  providers: [AssetRequestService],
})
export class AssetRequestModule {}