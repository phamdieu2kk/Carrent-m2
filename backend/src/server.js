require('dotenv').config();

const express = require('express');
const session = require('express-session');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const MongoStore = require('connect-mongo');

const Logging = require('./Library/Logging');
const config = require('./config/config'); // ✅ chỉ giữ 1 lần require config

console.log("MONGO_URL:", config.mongo.url); // ✅ debug kiểm tra

const carRoutes = require('./routes/Car');
const userRoutes = require('./routes/User');

const app = express();
const CLIENT_LINK = 'http://localhost:5173';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: CLIENT_LINK, credentials: true }));

// ✅ Cấu hình session với MongoStore
app.use(
  session({
    secret: 'black cat',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 3600000 }, // 1 tiếng
    store: MongoStore.create({
      mongoUrl: config.mongo.url,
    }),
  })
);

// ✅ Middleware log request
app.use((req, res, next) => {
  Logging.info(`Incoming => [${req.method}] ${req.url}`);
  res.on('finish', () => {
    Logging.info(`Response => [${req.method}] ${req.url} Status: ${res.statusCode}`);
  });
  next();
});

// ✅ Các route chính
app.use('/cars', carRoutes);
app.use('/users', userRoutes);

// ✅ Route test
app.get('/ping', (req, res) => res.status(200).json({ message: 'pong' }));

// ✅ Route không tìm thấy
app.use((req, res) => {
  Logging.error('Not Found: ' + req.url);
  res.status(404).json({ message: 'Not Found' });
});

// ✅ Kết nối MongoDB
mongoose.connect(`${config.mongo.url}/car_rental_web_app`, {
  retryWrites: true,
  w: 'majority',
})
  .then(() => {
    Logging.info('✅ Connected to MongoDB.');
    http.createServer(app).listen(config.server.port, () => {
      Logging.info(`🚀 Server running on port ${config.server.port}.`);
    });
  })
  .catch((error) => {
    Logging.error('❌ Unable to connect to MongoDB.');
    Logging.error(error);
  });
