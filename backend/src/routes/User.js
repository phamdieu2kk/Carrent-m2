const express = require('express');
const controller = require('../controllers/User');

const userRouter = express.Router();

userRouter.get('/get/:_id', controller.getOneUser);

module.exports = userRouter;