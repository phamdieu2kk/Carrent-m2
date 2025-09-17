const mongoose = require('mongoose');
const Car = require('../models/Car');

const createCar = async (req, res, next) => {
  try {
    const car = new Car({ _id: new mongoose.Types.ObjectId(), ...req.body });
    await car.save();
    res.status(201).json({ car });
  } catch (error) {
    res.status(500).json({ error });
  }
};

const findByOneCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.carId);
    car ? res.status(200).json({ car }) : res.status(404).json({ message: 'Car not found' });
  } catch (error) {
    res.status(500).json({ error });
  }
};

const allCars = async (req, res, next) => {
  const q = req.query.q || '';
  try {
    const cars = await Car.find();
    if (q && cars) {
      const searchResults = cars.filter(
        (car) =>
          car.car_brand.toLowerCase().includes(q.toLowerCase()) ||
          car.car_title.toLowerCase().includes(q.toLowerCase())
      );
      res.status(200).json({ searchResults });
    } else {
      res.status(200).json({ car: cars });
    }
  } catch (error) {
    res.status(500).json({ error });
  }
};

const updateCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.carId);
    if (car) {
      car.set(req.body);
      await car.save();
      return res.status(201).json({ car });
    } else {
      return res.status(404).json({ message: 'No car found' });
    }
  } catch (error) {
    return res.status(500).json({ error });
  }
};

const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.carId);
    car
      ? res.status(201).json({ car, message: 'Deleted the car' })
      : res.status(404).json({ message: 'No car by that id was found' });
  } catch (error) {
    res.status(500).json({ error });
  }
};

module.exports = {
  createCar,
  findByOneCar,
  allCars,
  updateCar,
  deleteCar,
};