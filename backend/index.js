const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/AuthRoute");

require('dotenv').config();

const {HoldingsModel} = require('./model/HoldingsModel');
const {PositionsModel} = require('./model/PositionsModel');
const {OrdersModel} = require('./model/OrdersModel');

const PORT = process.env.PORT || 8080;
console.log({PORT});
const MONGO_URL = process.env.MONGO_URL;
const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true })); // Optional for form data
app.use(cookieParser()); // For JWT cookies


app.use(cors());
app.use(bodyParser.json());


app.use(
  cors({
    origin: ["http://localhost:8080","http://localhost:3000"],
    credentials: true,
  })
);

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use("/", authRoute);

app.get("/", (req, res) => {
  res.json({ message: "Zerodha Clone Backend Running!" });
});

app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({ success: false, message: "Something went wrong!" });
});


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

app.get('/allHoldings',async(req,res)=>{
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get('/allPositions',async(req,res)=>{
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

app.post('/newOrder',async(req,res)=>{
    let newOrder = new OrdersModel({
      name : req.body.name,
      qty : req.body.qty,
      price : req.body.price,
      mode : req.body.mode,
    });

    newOrder.save();

    res.send("order saved!")
});



app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
 
