import * as dotenv from 'dotenv';
dotenv.config();

import { DataSource } from 'typeorm';
import { Product } from './products/entities/product.entity';

const port = process.env.DB_PORT;

if (!port) {
  throw new Error('Database port is undefined');
}

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(port, 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [Product],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
