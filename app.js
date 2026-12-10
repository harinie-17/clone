const express=require('express');
const helmet=require('helmet');
const  cors=require('cors')

const userRoutes=require('./routes/userRoutes');
const trackRoutes=require('./routes/trackRoutes');
const foodRoutes=require('./routes/foodRoutes')

//creating a server
const app=express();

//applying middleware & security to all routes
app.use(express.json());
app.use(helmet());
app.use(cors());

//Routes
app.use("/api/user",userRoutes);
app.use("/api/track",trackRoutes);
app.use("/api/food",foodRoutes);

module.exports=app;
