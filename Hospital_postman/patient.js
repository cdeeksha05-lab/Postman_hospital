var express = require('express');
var patient = express.Router();

patient.get('/',(req,res)=>{
 var patientDetails = [
   {patientName:'Rajesh', age:60, gender:'male', address:'...', roomNo:200},
   {patientName:'Ganesh', age:50, gender:'male', address:'...', roomNo:201}
 ];

 res.send(patientDetails);
});

module.exports = patient;