const User = require('../models/User');
const Task = require('../models/Task');

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select('-password');
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({}).populate('createdBy', 'name email').populate('assignedTo', 'name email');
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Delete all tasks created by the user
    await Task.deleteMany({ createdBy: user._id });

    await user.deleteOne();

    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
