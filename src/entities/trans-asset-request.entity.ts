import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn ,CreateDateColumn} from 'typeorm';
import { Employee } from '../entities/master-employee.entity';
import { RequestStatus } from '../common/enums/request-status.enum';

@Entity('transAssetRequests')
export class AssetRequest {

  @PrimaryGeneratedColumn()
  requestId!: number;

  @Column()
  employeeId!: number;

  @ManyToOne(() => Employee)
  @JoinColumn({ name: 'employeeId' })
  employee!: Employee;

  @Column()
  assetName!: string;

  @Column()
  quantity!: number;

  @Column('text')
  reason!: string;

  @Column({
    type: 'enum',
    enum: RequestStatus,
    default: RequestStatus.PENDING,
  })
  status!: RequestStatus;

  @CreateDateColumn()
  createdAt!: Date;
}