// ============================================
// SQLITE DATABASE CONNECTION MODULE
// This file manages the connection to the local
// SQLite database used in the mobile application
// ============================================
import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

// Enable Promise-based API for SQLite
// Allows use of async/await instead of callbacks
SQLite.enablePromise(true);


const DATABASE_NAME = 'gamegear_v2.db';
let dbInstance: SQLiteDatabase | null = null;
export const getDBConnection = async (): Promise<SQLiteDatabase> => {
  try {
    if (dbInstance) {
      return dbInstance;
    }
    dbInstance = await SQLite.openDatabase({
      name: DATABASE_NAME,
      location: 'default',
    });
    await dbInstance.executeSql('PRAGMA foreign_keys = ON;');

    return dbInstance;

    // Error handling for database connection issues
    // Logs error and prevents app from crashing silently
  } catch (error) {
    console.error('DB connection error:', error);
    throw error;
  }
};