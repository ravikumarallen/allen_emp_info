import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class EmailService {
    private readonly logger = new Logger(EmailService.name);
    constructor(private readonly configService: ConfigService, private readonly httpService: HttpService) { }

    async sendAssetNotification(
        email: string,
        assetName: string,
        quantity: number,
        status: string,
    ) {
        try {

            const payload = {
                sender: {
                    name: this.configService.get('BREVO_FROM_NAME'),
                    email: this.configService.get('BREVO_FROM_EMAIL'),
                },

                to: [
                    {
                        email,
                    },
                ],

                subject: `Asset Request ${status}`,

                htmlContent: `
                    <h2>Asset Request Update</h2>
                    <p>Status: <b>${status}</b></p>
                    <p>Asset: ${assetName}</p>
                    <p>Quantity: ${quantity}</p>
                    `,
                 };
         console.log('Sending email with payload:', payload);
            await firstValueFrom(
                this.httpService.post(
                    'https://api.brevo.com/v3/smtp/email',
                    payload,
                    {
                        headers: {'api-key': this.configService.get('BREVO_API_KEY'),
                                 'Content-Type':'application/json'},
                    },
                ),
            );

            this.logger.log('Email Sent');

        } catch (error: any) {

            console.log(error.response?.data);

            this.logger.error(
                JSON.stringify(error.response?.data),
            );
        }
    }
}