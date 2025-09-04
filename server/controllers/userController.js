const userModel = require('../models/userModel');

async function getUsers(req, res) {
  const users = await userModel.getAllUsers();
  res.json(users);
}

async function getUser(req, res) {
  const user = await userModel.getUserById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

//Ví dụ với errorthrow
// async function getUser(req, res, next) {
//   try {
//     const user = await userModel.getUserById(req.params.id);
//     if (!user) {
//       res.status(404);
//       throw new Error('User not found');
//     }
//     res.json(user);
//   } catch (err) {
//     next(err); // Gửi lỗi cho errorHandler
//   }
// }

async function createUser(req, res) {
  const newUser = await userModel.createUser(req.body);
  res.status(201).json(newUser);
}

async function updateUser(req, res) {
  const updated = await userModel.updateUser(req.params.id, req.body);
  res.json(updated);
}

async function deleteUser(req, res) {
  const result = await userModel.deleteUser(req.params.id);
  res.json(result);
}

module.exports = { getUsers, getUser, createUser, updateUser, deleteUser };
