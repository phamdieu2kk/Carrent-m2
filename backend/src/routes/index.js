const authRoutes = require('./Auth');
const carRoutes = require('./Car');
const stripeRoutes = require('./payment');
const userRoutes = require('./User');

module.exports = {
  authRoutes,
  carRoutes,
  stripeRoutes,
  userRoutes,
};
