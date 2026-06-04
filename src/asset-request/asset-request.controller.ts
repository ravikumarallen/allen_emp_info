import { Body, Controller, Get, Post, Patch, Param } from '@nestjs/common';
import { UpdateAssetStatusDto } from '../dto/update-asset-status.dto';
import { AssetRequestService } from './asset-request.service';
import { CreateAssetRequestDto } from 'src/dto/create-asset-request.dto';

@Controller('infra-ims/api/asset-requests')
export class AssetRequestController {
    constructor(private readonly assetRequestService: AssetRequestService) {}

    @Post()
    async create(@Body() dto: CreateAssetRequestDto) {
        return this.assetRequestService.create(dto);
    }


    @Patch(':id/status')
    updateStatus(@Param('id') id: number, @Body() dto: UpdateAssetStatusDto) {
        return this.assetRequestService.updateStatus(Number(id),dto);
    }

  

}