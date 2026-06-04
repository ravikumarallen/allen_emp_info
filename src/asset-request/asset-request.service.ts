import {Injectable,NotFoundException,BadRequestException,Logger} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { AssetRequest } from '../entities/trans-asset-request.entity';
import { CreateAssetRequestDto } from '../dto/create-asset-request.dto';
import { Employee } from 'src/entities/master-employee.entity';
import { UpdateAssetStatusDto } from '../dto/update-asset-status.dto';
import { RequestStatus } from '../common/enums/request-status.enum';
import { Asset } from 'src/entities/master-asset.entity';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { EmailService } from 'src/notification/email.service';

@Injectable()
export class AssetRequestService {
    private readonly logger = new Logger(AssetRequestService.name);

    constructor(
        @InjectRepository(Employee)
        private readonly employeeRepo: Repository<Employee>,

        @InjectRepository(Asset)
        private readonly assetRepo: Repository<Asset>,

        @InjectRepository(AssetRequest)
        private readonly assetRequestRepo: Repository<AssetRequest>,

        private readonly dataSource: DataSource,
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
        private readonly emailService: EmailService,
    ) { }

    // ---------------- CREATE REQUEST ----------------
    async create(requestData: CreateAssetRequestDto) {
        const employee = await this.employeeRepo.findOne({
            where: { employeeId: requestData.employeeId },
        });

        if (!employee) {
            throw new NotFoundException('Employee not found');
        }

        const request = this.assetRequestRepo.create({
            ...requestData,
            status: RequestStatus.PENDING,
        });

        return await this.assetRequestRepo.save(request);
    }

    // ---------------- UPDATE STATUS ----------------
    async updateStatus(id: number, dto: UpdateAssetStatusDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
       
        try {
            const request = await queryRunner.manager.findOne(AssetRequest, {
                where: { requestId: id },
                lock: { mode: 'pessimistic_write' },
            });

            if (!request) {
                throw new NotFoundException('Request not found');
            }

            if (request.status !== RequestStatus.PENDING) {
                throw new BadRequestException(`Already processed: ${request.status}`);
            }

            if (dto.status === RequestStatus.APPROVED) {
                const asset = await queryRunner.manager.findOne(Asset, {
                    where: { assetName: request.assetName },
                    lock: { mode: 'pessimistic_write' },
                });

                if (!asset) {
                    throw new NotFoundException('Asset not found');
                }

                if (asset.availableStock < request.quantity) {
                    throw new BadRequestException('Insufficient stock available');
                }

                asset.availableStock -= request.quantity;
                await queryRunner.manager.save(asset);
            }

            request.status = dto.status;
            const updatedRequest = await queryRunner.manager.save(request);

            await queryRunner.commitTransaction();
            
            const fullRequest = await this.assetRequestRepo.findOne({
                where: { requestId: updatedRequest.requestId },
                relations: {
                    employee: true,
                },
            });
            // void this.sendNotification(fullRequest!);

            void this.emailService.sendAssetNotification(
                fullRequest!.employee.employeeEmail,
                fullRequest!.assetName,
                fullRequest!.quantity,
                fullRequest!.status,
                );

            return updatedRequest;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
    }

    // ---------------- NOTIFICATION ----------------
    // private async sendNotification(request: AssetRequest): Promise<void> {
    //    const apiKey = this.configService.get<string>('FAST2SMS_API_KEY') ?? process.env.FAST2SMS_API_KEY;
    //    const url = this.configService.get<string>('FAST2SMS_URL') ?? process.env.FAST2SMS_URL;
    //        console.log('Sending notification for request ID:', request.requestId, 'to employee mobile:', request.employee?.employeeMobile);
    //        console.log('Using Fast2SMS API Key:', apiKey ? 'Provided' : 'Not Provided');
    //        console.log('Using Fast2SMS URL:', url);
    //     if (!apiKey || !url) {
    //         this.logger.error('Fast2SMS config missing');
    //         return;
    //     }
       
    //     const message = `Your asset request is ${request.status}
    //         Asset: ${request.assetName}
    //         Quantity: ${request.quantity}`;
      
    //     const payload = {
    //         route: 'q',
    //         message : message,
    //         schedule_time: '',
    //         numbers: request.employee?.employeeMobile,
    //     };
    //     try {
    //         await firstValueFrom(
    //             this.httpService.post(url, payload, {
    //                 headers: {
    //                     authorization: apiKey,
    //                     'Content-Type': 'application/json',
    //                 },
    //             }),
    //         );

    //         this.logger.log(
    //             `SMS sent to ${request.employee?.employeeMobile}`,
    //         );
    //     } catch (error) {
    //         this.logger.error('Fast2SMS failed', {
    //             requestId: request.requestId,
    //             error: error?.message,
    //         });
    //     }
    // }


}