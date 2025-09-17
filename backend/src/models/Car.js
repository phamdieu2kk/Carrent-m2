const mongoose = require('mongoose');

const CarsSchema = new mongoose.Schema(
  {
    car_title: { type: String, required: true, unique: true },
    car_brand: { type: String, required: true },
    car_body_type: { type: String, required: true },
    maximum_gasoline: { type: Number, required: true },
    transmission_type: { type: String, required: true },
    seat_capacity: { type: Number, required: true },
    daily_rate: { type: Number, required: true },
    pickUp_Location: { type: String },
    dropOff_Location: { type: String },
    availability_From: { type: Date },
    availability_To: { type: Date },
    file_path: { type: String },
    uploaded_car_image: { type: String }
  },
  {
    versionKey: false
  }
);

module.exports = mongoose.model('Car', CarsSchema);