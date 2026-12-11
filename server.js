const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Appointment = require('./models/Appointment');
const paymentRouter = require('./routers/payment.js')


const app = express();
app.use(cors());
app.use(express.json());
//app.use("/api/v1/user", userRouter);
app.use("/api/payment", paymentRouter);

app.use(cors({
    origin:["https://vercel-back1.vercel.app"],
    methods: ["GET", "POST", "PUT","DELETE"],
    credentials:true
}))



// Local MongoDB connection (ya apna MongoDB Atlas URI dalein)
const connection=()=>{
    mongoose.connect('mongodb://rashmi:rashmi123@cluster0-shard-00-00.pszpa.mongodb.net:27017,cluster0-shard-00-01.pszpa.mongodb.net:27017,cluster0-shard-00-02.pszpa.mongodb.net:27017/?ssl=true&replicaSet=atlas-cfodzj-shard-0&authSource=admin').then(()=>{
        console.log("Db Connected");

    }).catch((error)=>{
       console.log(error);
    })
    
}
connection();

// 1. Saare appointments lane ke liye (GET)
app.get('/api/appointments', async (req, res) => {
  const list = await Appointment.find();
  res.json(list);
});

// 2. Naya appointment add karne ke liye (POST)
app.post('/api/appointments', async (req, res) => {
  const newApp = new Appointment(req.body);
  const saved = await newApp.save();
  res.json(saved);
});
// Status update karne ke liye (PUT)
app.put('/api/appointments/:id', async (req, res) => {
  const updated = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updated);
});

// 3. Appointment delete karne ke liye (DELETE)
app.delete('/api/appointments/:id', async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(5000, () => console.log('Server running on port 5000'));
