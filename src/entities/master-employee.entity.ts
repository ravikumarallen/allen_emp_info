import {Entity,PrimaryGeneratedColumn,Column} from 'typeorm';


@Entity('masterEmployee')
export class Employee {

  @PrimaryGeneratedColumn()
  employeeId!: number;

  @Column()
  employeeName!: string;

  @Column()
  employeeMobile!: string;

  @Column()
  employeeEmail!: string;
}