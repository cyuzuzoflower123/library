const db = require('../db');

const toBorrowingRecord = (row) => ({
  _id: row.id,
  borrowId: row.borrowId,
  borrowDate: row.borrowDate,
  returnDate: row.returnDate,
  status: row.status,
  fine: row.fine,
  studentId: row.student_id ? {
    _id: row.student_id,
    studentId: row.studentStudentId,
    firstName: row.studentFirstName,
    lastName: row.studentLastName,
    gender: row.studentGender,
    className: row.studentClassName,
    telephone: row.studentTelephone,
    address: row.studentAddress
  } : null,
  bookId: row.book_id ? {
    _id: row.book_id,
    bookId: row.bookBookId,
    title: row.bookTitle,
    author: row.bookAuthor,
    category: row.bookCategory,
    quantity: row.bookQuantity
  } : null,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt
});

const Borrowing = {
  async find() {
    const [rows] = await db.query(`
      SELECT
        b.id,
        b.borrowId,
        b.borrowDate,
        b.returnDate,
        b.status,
        b.fine,
        b.createdAt,
        b.updatedAt,
        s.id AS student_id,
        s.studentId AS studentStudentId,
        s.firstName AS studentFirstName,
        s.lastName AS studentLastName,
        s.gender AS studentGender,
        s.className AS studentClassName,
        s.telephone AS studentTelephone,
        s.address AS studentAddress,
        bk.id AS book_id,
        bk.bookId AS bookBookId,
        bk.title AS bookTitle,
        bk.author AS bookAuthor,
        bk.category AS bookCategory,
        bk.quantity AS bookQuantity
      FROM borrowings b
      LEFT JOIN students s ON s.id = b.studentId
      LEFT JOIN books bk ON bk.id = b.bookId
      ORDER BY b.id DESC
    `);

    return rows.map(toBorrowingRecord);
  },

  async create(data) {
    const [result] = await db.query(
      'INSERT INTO borrowings (borrowId, borrowDate, returnDate, status, fine, studentId, bookId) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [data.borrowId, data.borrowDate, data.returnDate, data.status, data.fine || 0, data.studentId, data.bookId]
    );

    const [rows] = await db.query(`
      SELECT
        b.id,
        b.borrowId,
        b.borrowDate,
        b.returnDate,
        b.status,
        b.fine,
        b.createdAt,
        b.updatedAt,
        s.id AS student_id,
        s.studentId AS studentStudentId,
        s.firstName AS studentFirstName,
        s.lastName AS studentLastName,
        s.gender AS studentGender,
        s.className AS studentClassName,
        s.telephone AS studentTelephone,
        s.address AS studentAddress,
        bk.id AS book_id,
        bk.bookId AS bookBookId,
        bk.title AS bookTitle,
        bk.author AS bookAuthor,
        bk.category AS bookCategory,
        bk.quantity AS bookQuantity
      FROM borrowings b
      LEFT JOIN students s ON s.id = b.studentId
      LEFT JOIN books bk ON bk.id = b.bookId
      WHERE b.id = ?
    `, [result.insertId]);

    return toBorrowingRecord(rows[0]);
  },

  async findByIdAndUpdate(id, data) {
    await db.query(
      'UPDATE borrowings SET borrowId = ?, borrowDate = ?, returnDate = ?, status = ?, fine = ?, studentId = ?, bookId = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [data.borrowId, data.borrowDate, data.returnDate, data.status, data.fine || 0, data.studentId, data.bookId, id]
    );

    const [rows] = await db.query(`
      SELECT
        b.id,
        b.borrowId,
        b.borrowDate,
        b.returnDate,
        b.status,
        b.fine,
        b.createdAt,
        b.updatedAt,
        s.id AS student_id,
        s.studentId AS studentStudentId,
        s.firstName AS studentFirstName,
        s.lastName AS studentLastName,
        s.gender AS studentGender,
        s.className AS studentClassName,
        s.telephone AS studentTelephone,
        s.address AS studentAddress,
        bk.id AS book_id,
        bk.bookId AS bookBookId,
        bk.title AS bookTitle,
        bk.author AS bookAuthor,
        bk.category AS bookCategory,
        bk.quantity AS bookQuantity
      FROM borrowings b
      LEFT JOIN students s ON s.id = b.studentId
      LEFT JOIN books bk ON bk.id = b.bookId
      WHERE b.id = ?
    `, [id]);

    return rows[0] ? toBorrowingRecord(rows[0]) : null;
  },

  async findByIdAndDelete(id) {
    const [result] = await db.query('DELETE FROM borrowings WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = Borrowing;