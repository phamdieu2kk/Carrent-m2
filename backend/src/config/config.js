require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || '';
const SERVER_PORT = process.env.SERVER_PORT || 5001;

const config = {
  mongo: {
    url: MONGO_URI,
  },
  server: {
    port: SERVER_PORT,
  },
};

module.exports = config;
