var express = require('express');
var Emp = express.Router();

Emp.get('/',(req,res)=>{
 var EmpDetails = [
   {EmpName:'M.Rajesh', role_department:'Emergency medical technician', salary:25000},
   {EmpName:'S.Ganesh', role_department:'Radiologic technologist', salary:30000},
   {EmpName:'M.Upendra', role_department:'Clinical pharmacist', salary:18000}
 ];

 res.send(EmpDetails);
});

module.exports = Emp;