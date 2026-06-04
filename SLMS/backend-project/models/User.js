const db = require('../db');

const toUserRecord = (row) => ({
  _id: row.id,
  username: row.username,
  password: row.password,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt
});

const User = {
  async findOne(criteria) {
    if (criteria.username && criteria.password) {
      const [rows] = await db.query(
        'SELECT * FROM users WHERE username = ? AND password = ? LIMIT 1',
        [criteria.username, criteria.password]
      );
      return rows[0] ? toUserRecord(rows[0]) : null;
    }

    if (criteria.username) {
      const [rows] = await db.query(
        'SELECT * FROM users WHERE username = ? LIMIT 1',
        [criteria.username]
      );
      return rows[0] ? toUserRecord(rows[0]) : null;
    }

    return null;
  },

  async create(data) {
    const [result] = await db.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [data.username, data.password]
    );

    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
    return toUserRecord(rows[0]);
  }
};

module.exports = User;