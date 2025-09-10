const express = require('express');
const mongoose = require('mongoose');
const connectDb = require('./config/db')
const cors = require('cors');
require('dotenv').config();
//eports your pakeges on projects // 

connectDb()
const app = express();
app.use(cors());
app.use(express.json());

// import your routers
const userRouter = require('./routes/userRouter');  // make sure path is correct
const authRouter = require('./routes/authRouter')

// use routes
// app.use('/api/users', userRoutes);

app.use('/api/user' ,userRouter)
app.use('/api' , authRouter);

// start server
const PORT = process.env.PORT || 2000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
