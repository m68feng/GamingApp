import { getDBConnection } from './db';

export const createOrderRelatedTables = async (): Promise<void> => {
  const db = await getDBConnection();

  try {
    await db.transaction(async tx => {
      await tx.executeSql(`
        CREATE TABLE IF NOT EXISTS Orders (
          order_id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id TEXT NOT NULL,
          address_id INTEGER NOT NULL,
          order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          merchandise_subtotal REAL NOT NULL DEFAULT 0,
          shipping_fee REAL NOT NULL DEFAULT 0,
          total_amount REAL NOT NULL DEFAULT 0,
          payment_method TEXT NOT NULL,
          FOREIGN KEY (user_id) REFERENCES Users(user_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE,
          FOREIGN KEY (address_id) REFERENCES Addresses(address_id)
            ON UPDATE CASCADE
            ON DELETE RESTRICT
        );
      `);

      await tx.executeSql(`
        CREATE TABLE IF NOT EXISTS OrderItems (
          order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
          order_id INTEGER NOT NULL,
          product_color_id TEXT NOT NULL,
          quantity INTEGER NOT NULL CHECK (quantity > 0),
          price_each REAL NOT NULL CHECK (price_each >= 0),
          subtotal REAL NOT NULL CHECK (subtotal >= 0),
          FOREIGN KEY (order_id) REFERENCES Orders(order_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE,
          FOREIGN KEY (product_color_id) REFERENCES ProductColors(product_color_id)
            ON UPDATE CASCADE
            ON DELETE RESTRICT
        );
      `);

      await tx.executeSql(`
        CREATE TABLE IF NOT EXISTS Delivery (
          delivery_id INTEGER PRIMARY KEY AUTOINCREMENT,
          order_id INTEGER NOT NULL UNIQUE,
          delivery_status TEXT NOT NULL,
          shipout_date DATETIME,
          delivered_date DATETIME,
          FOREIGN KEY (order_id) REFERENCES Orders(order_id)
            ON UPDATE CASCADE
            ON DELETE CASCADE
        );
      `);
    });

    console.log('Order tables created successfully.');
  } catch (error) {
    console.error('Error creating order tables:', error);
    throw error;
  }
};