import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Employee } from '../entities/master-employee.entity';
import { Asset } from '../entities/master-asset.entity';
import { AssetRequest } from '../entities/trans-asset-request.entity';

export default new DataSource({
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

  migrations: ['src/database/migrations/*.ts'],

  synchronize: false,
});