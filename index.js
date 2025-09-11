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
const authRouter = require('./routes/authRouter');
const careerRouter = require('./routes/careerRouter');
const feedbackRouter = require('./routes/feedbackRouter');
const resoucresRouter = require('./routes/rescoucesRouter');
const adminRouter = require('./routes/adminRouter');
const multimediaRouter = require('./routes/multimediaRouter');
const userprofileRouter = require('./routes/userprofileRouter')

// use routes
// app.use('/api/users', userRoutes);

app.use('/api/user' ,userRouter)
app.use('/api' , authRouter);
app.use('/api/career',careerRouter);
app.use('/api/feedback',feedbackRouter);
app.use('/api/resources',resoucresRouter);
app.use('/api/admin', adminRouter);
app.use('/api/multimedia',multimediaRouter);
app.use('/api/userprofile',userprofileRouter);

// start server
const PORT = process.env.PORT || 2000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
