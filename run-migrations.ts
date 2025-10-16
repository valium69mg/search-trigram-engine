import * as dotenv from 'dotenv';
dotenv.config();

import { AppDataSource } from './src/data-source';

AppDataSource.initialize()
  .then(async () => {
    await AppDataSource.runMigrations();
    console.log('✅ Migrations ran successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Migration error:', error);
    process.exit(1);
  });
