var express = require('express');
var drug = express.Router();

drug.get('/',(req,res)=>{
 var drugDetails = [
   {drugName:'atorvastatin', price:600, drugClass:'statins', rowColumn:'A43'},
   {drugName:'Lisinopril', price:500, drugClass:'ACE inhibitors', rowColumn:'A44'},
   {drugName:'Metformin', price:700, drugClass:'biguanides', rowColumn:'A45'}
 ];

 res.send(drugDetails);
});

module.exports = drug;