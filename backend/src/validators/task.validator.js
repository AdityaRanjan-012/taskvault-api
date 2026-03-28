const { check } = require('express-validator');

exports.createTaskValidator = [
  check('title', 'Title is required').not().isEmpty().trim().escape(),
  check('description', 'Description is required').not().isEmpty().trim().escape(),
  check('status', 'Invalid status').optional().isIn(['todo', 'in-progress', 'done']),
  check('priority', 'Invalid priority').optional().isIn(['low', 'medium', 'high']),
];

exports.updateTaskValidator = [
  check('title', 'Title must be a string').optional().isString().trim().escape(),
  check('description', 'Description must be a string').optional().isString().trim().escape(),
  check('status', 'Invalid status').optional().isIn(['todo', 'in-progress', 'done']),
  check('priority', 'Invalid priority').optional().isIn(['low', 'medium', 'high']),
];
