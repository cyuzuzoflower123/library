const db = require('../db');

const toBookRecord = (row) => ({
  _id: row.id,
  bookId: row.bookId,
  title: row.title,
  author: row.author,
  category: row.category,
  quantity: row.quantity,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt
});

const Book = {
  async find() {
    const [rows] = await db.query('SELECT * FROM books ORDER BY id DESC');
    return rows.map(toBookRecord);
  },

  async create(data) {
    const [result] = await db.query(
      'INSERT INTO books (bookId, title, author, category, quantity) VALUES (?, ?, ?, ?, ?)',
      [data.bookId, data.title, data.author, data.category, data.quantity]
    );

    const [rows] = await db.query('SELECT * FROM books WHERE id = ?', [result.insertId]);
    return toBookRecord(rows[0]);
  }
};

module.exports = Book;