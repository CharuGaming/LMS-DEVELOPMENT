const express = require('express');
const router = express.Router();
const { verifyToken, checkRole } = require('../middleware/auth');
const { getAllUsers, updateUserRole, deleteUser, createUser } = require('../controllers/userController');

// All routes here require Admin role
router.use(verifyToken);
router.use(checkRole(['admin']));

router.get('/', getAllUsers);
router.post('/', createUser);
router.put('/:id/role', updateUserRole);
router.delete('/:id', deleteUser);

module.exports = router;
