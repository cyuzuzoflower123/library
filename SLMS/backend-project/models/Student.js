const db = require('../db');

const toStudentRecord = (row) => ({
  _id: row.id,
  studentId: row.studentId,
  firstName: row.firstName,
  lastName: row.lastName,
  gender: row.gender,
  className: row.className,
  telephone: row.telephone,
  address: row.address,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt
});

const Student = {
  async find() {
    const [rows] = await db.query('SELECT * FROM students ORDER BY id DESC');
    return rows.map(toStudentRecord);
  },

  async create(data) {
    const [result] = await db.query(
      'INSERT INTO students (studentId, firstName, lastName, gender, className, telephone, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [data.studentId, data.firstName, data.lastName, data.gender, data.className, data.telephone, data.address]
    );

    const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
    return toStudentRecord(rows[0]);
  }
};

module.exports = Student;