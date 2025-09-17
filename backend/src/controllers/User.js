const User = require('../models/User');

const getOneUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params._id);
    user ? res.status(200).json({ user }) : res.status(404).json({ message: 'User was not found' });
  } catch (error) {
    res.status(500).json({ error });
  }
};

module.exports = { getOneUser };