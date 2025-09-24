const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const nodemailer = require('nodemailer');
const app = express();
const Subsribers = require('./models/Subscribers');
const Subscribers = require("./models/Subscribers");

//Middlewares
app.use(cors());
app.use(express.json());

// Nodemailer transporter
//const transporter = nodemailer.createTransport({
   // service: 'gmail',
   // auth: {
    //  user: "mohammedrogers579@gmail.com",
     // pass: "Rogers@2006",
   // },
 // });


mongoose.connect("mongodb://localhost:27017/EmailForm")
.then(() => console.log("Database connected"))
.catch(() => console.log("Error"))

app.post('/api/subscribers', async (req, res) => {
    const { name, email } = req.body;

    try{
        const newSubscriber = new Subscribers({ name, email });
        await newSubscriber.save();

        //  await transporter.sendMail({
            // from: "mohammedrogers579@gmail.com",
            // to: email,
            // subject: 'Thanks for signing up!',
            // html: `<h2>Welcome!</h2><p>You’ve been added to our list ✅</p>`,
          // });
        
        res.json({ message: `User ${name} saved successfully`, subsciber: newSubscriber})
    }
    catch (err) { 
        if(err.name === 'ValidationError') {
            return res.status(400).json({error: err.message });
        }
        res.status(500).json({ error: "Something went wrong", details: err });
    }
})

app.get("/", async (req, res) => {
    await Subscribers.find({})
    .then(subscribers => res.json(subscribers))
    .catch(err => res.json(err))
})

app.delete("/deleteSubscriber/:id", (req, res) => {
    const id = req.params.id;
    Subscribers.findByIdAndDelete({_id:id})
    .then(res => res.json(res))
    .catch(err => res.json(err))
})



app.listen(process.env.PORT || 3001, () => {
    console.log('Server is running...');
  });
  