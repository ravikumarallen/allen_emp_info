import {IsEnum,IsNotEmpty} from 'class-validator';
import { RequestStatus }from '../common/enums/request-status.enum';

export class UpdateAssetStatusDto {
  @IsEnum(RequestStatus)
  @IsNotEmpty()
  status!: RequestStatus;
}