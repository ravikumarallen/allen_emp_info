import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1780416165481 implements MigrationInterface {
    name = 'Init1780416165481'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`masterEmployee\` (\`employeeId\` int NOT NULL AUTO_INCREMENT, \`employeeName\` varchar(255) NOT NULL, \`employeeMobile\` varchar(255) NOT NULL, \`employeeEmail\` varchar(255) NOT NULL, PRIMARY KEY (\`employeeId\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`masterAssets\` (\`masterAssetId\` int NOT NULL AUTO_INCREMENT, \`assetName\` varchar(255) NOT NULL, \`availableStock\` int NOT NULL DEFAULT '0', \`location\` varchar(255) NOT NULL, PRIMARY KEY (\`masterAssetId\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`transAssetRequests\` (\`requestId\` int NOT NULL AUTO_INCREMENT, \`employeeId\` int NOT NULL, \`assetName\` varchar(255) NOT NULL, \`quantity\` int NOT NULL, \`reason\` text NOT NULL, \`status\` enum ('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING', \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`requestId\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`transAssetRequests\``);
        await queryRunner.query(`DROP TABLE \`masterAssets\``);
        await queryRunner.query(`DROP TABLE \`masterEmployee\``);
    }

}
