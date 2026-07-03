var express = require('express');
var doc = express.Router();

doc.get('/',(req,res)=>{
 var doctorDetails = [
   {docName:'ravi', ID:111, speciality:'psychiatry', available:true},
   {docName:'giri', ID:112, speciality:'dermatology', available:true},
   {docName:'asha', ID:113, speciality:'cardiology', available:false},
   {docName:'sita', ID:114, speciality:'anesthesiology', available:true},
   {docName:'khan', ID:115, speciality:'neurologist', available:false},
   {docName:'kiran', ID:116, speciality:'general checkup', available:true}
 ];

 res.send(doctorDetails);
});

module.exports = doc;