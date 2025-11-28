
const express = require('express')
const dotEnv = require('dotenv')
const mongoose = require('mongoose');
const vendorroutes = require('./routes/VendorRoutes')
const bodyParser = require('body-parser')
const firmRoutes = require('./routes/firmRoutes')
const productRouters = require('./routes/productRoutes')
const path = require('path')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 4000;

dotEnv.config();
 
mongoose.connect(process.env.MONGO_URI)
.then(()=>{console.log("MongoDB connected")})
.catch((e)=>{ console.log("database is not connected",e);})

app.use(cors())
app.use(express.json())
app.use(bodyParser.json());
app.use('/vendor',vendorroutes)
app.use('/firm',firmRoutes)
app.use('/product',productRouters)
app.use('/uploads',express.static('uploads'))
app.listen(port, () => console.log(`Server started run at ${port}!`));

app.use('/',(req,res)=>{
    res.send("<h1>Welcome to Neo Bite</h1>")
})
