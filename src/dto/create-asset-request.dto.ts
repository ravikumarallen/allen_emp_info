import {IsInt,IsNotEmpty,IsPositive,IsString} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAssetRequestDto {
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  employeeId!: number;

  @IsString()
  @IsNotEmpty()
  assetName!: string;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  quantity!: number;

  @IsString()
  @IsNotEmpty()
  reason!: string;
}