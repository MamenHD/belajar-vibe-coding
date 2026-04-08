import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema';

console.log('⏳ Connecting to database...');
let connection;
try {
  connection = await mysql.createConnection({
    uri: process.env.DATABASE_URL!,
    connectTimeout: 5000,
  });
  console.log('✅ Database connected successfully');
} catch (error) {
  console.error('❌ Database connection failed:');
  console.error(error);
  process.exit(1);
}

export const db = drizzle(connection, { schema, mode: 'default' });

export * from './schema';
