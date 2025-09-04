const db = require('../config/db');

// Lấy tất cả user
async function getAllUsers() {
  const [rows] = await db.query('SELECT * FROM users');
  return rows;
}

// Lấy user theo id
async function getUserById(id) {
  const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0];
}

// Thêm user
async function createUser(user) {
  const { name, email } = user;
  const [result] = await db.query(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email]
  );
  return { id: result.insertId, ...user };
}

// Cập nhật user
async function updateUser(id, user) {
  const { name, email } = user;
  await db.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
  return { id, ...user };
}

// Xóa user
async function deleteUser(id) {
  await db.query('DELETE FROM users WHERE id = ?', [id]);
  return { message: 'User deleted successfully' };
}

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
