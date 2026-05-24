import { openDatabaseSync, type SQLiteDatabase } from 'expo-sqlite';

const DB_NAME = 'greenscoop.db';

let database: SQLiteDatabase | null = null;

export function getDatabase(): SQLiteDatabase {
  if (!database) {
    database = openDatabaseSync(DB_NAME);
  }
  return database;
}
