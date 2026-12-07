import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// membaca file .env
config();

export default new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || '12345',
    database: process.env.DB_DATABASE || 'uts_toko_online',

    entities: [__dirname + '/../**/entity/*.js'],
    migrations: [__dirname + '/../migrations/*.js'],
    synchronize: false,
});