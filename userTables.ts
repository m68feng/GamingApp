import { getDBConnection } from './db';

export const createUserRelatedTables = async (): Promise<void> => {
  const db = await getDBConnection();

  try {
    await db.transaction(async tx => {
      await tx.executeSql(`
        CREATE TABLE IF NOT EXISTS Users (
          user_id TEXT PRIMARY KEY NOT NULL,
          username TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          phone TEXT NOT NULL,
          profile_image TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await tx.executeSql(`
        CREATE TABLE IF NOT EXISTS Addresses (
          address_id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id TEXT NOT NULL,
          recipient_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          address_line1 TEXT NOT NULL,
          address_line2 TEXT,
          city TEXT NOT NULL,
          state TEXT NOT NULL,
          postcode TEXT NOT NULL,
          is_default INTEGER NOT NULL DEFAULT 0 CHECK (is_default IN (0, 1)),
          FOREIGN KEY (user_id) REFERENCES Users(user_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE
        );
      `);

      await tx.executeSql(`
        CREATE TABLE IF NOT EXISTS Cart (
          cart_id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id TEXT NOT NULL,
          product_color_id TEXT NOT NULL,
          quantity INTEGER NOT NULL CHECK (quantity > 0),
          FOREIGN KEY (user_id) REFERENCES Users(user_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE,
          FOREIGN KEY (product_color_id) REFERENCES ProductColors(product_color_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE
        );
      `);

      await tx.executeSql(`
        CREATE TABLE IF NOT EXISTS Reviews (
          review_id INTEGER PRIMARY KEY AUTOINCREMENT,
          product_id TEXT NOT NULL,
          user_id TEXT NOT NULL,
          rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
          comment TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (product_id) REFERENCES Products(product_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES Users(user_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE
        );
      `);
    });

    console.log('User-related tables created successfully.');
  } catch (error) {
    console.error('Error creating user-related tables:', error);
    throw error;
  }
};