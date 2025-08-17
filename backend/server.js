const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const todoRoutes = require('./routes/todoRoutes');
const path = require('path');
require('dotenv').config({ path: path.resolve('../.env') }); //Loads variable from the .env file

const app = express();
const PORT = process.env.PORT || 5000;

//Middlewares
app.use(cors());
app.use(express.json());

//Routes
app.use('/api/todos', todoRoutes);

//Connecting to MongoDB
const MONGO_URI = process.env.MONGO_URI;
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Connection to MongoDB Atlas Successful ✅');
    app.listen(PORT, () =>
      console.log(`🚀 Server is running on Port: ${PORT}`)
    );
  })
  .catch((err) => console.log(`❌ Mongo DB Atlas connection error: ${err}`));
