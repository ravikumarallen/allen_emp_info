import {Entity,PrimaryGeneratedColumn,Column} from 'typeorm';

@Entity('masterAssets')
export class Asset {

  @PrimaryGeneratedColumn()
  masterAssetId!: number;

  @Column()
  assetName!: string;

  @Column({
    default: 0,
  })
  availableStock!: number;

  @Column()
  location!: string;
}