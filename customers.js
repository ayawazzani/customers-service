const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

require("./Customer");
const Customer = mongoose.model("Customer");

const uri = "mongodb+srv://aya:aya123@cluster0.t6s6wt8.mongodb.net/?appName=Cluster0";

mongoose.connect(uri)
.then(()=>console.log("Connected to MongoDB"))
.catch(err=>console.log(err));

// HOME
app.get("/",(req,res)=>{
    res.send("Welcome to customers service !!!");
});

// ADD CUSTOMER
app.post("/customer",(req,res)=>{

    const newCustomer = {
        name:req.body.name,
        email:req.body.email
    };

    const customer = new Customer(newCustomer);

    customer.save()
    .then(()=>{
        res.json({message:"a new customer added !!!"});
    });

});

// GET CUSTOMERS
app.get("/customers",(req,res)=>{

    Customer.find()
    .then(customers=>{
        res.json({customers});
    });

});

// GET CUSTOMER BY ID
app.get("/customers/:id",(req,res)=>{

    Customer.findById(req.params.id)
    .then(customer=>{
        res.json({customer});
    });

});

// DELETE CUSTOMER
app.delete("/customers/:id",(req,res)=>{

    Customer.findByIdAndDelete(req.params.id)
    .then(()=>{
        res.json({message:"Customer deleted"});
    });

});

app.listen(5555,()=>{
console.log("Up and running! -- This is our customers service");
});