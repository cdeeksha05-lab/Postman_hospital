const express = require('express');
const Exp = express();
const mysql = require('mysql');

// MySQL connection
var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'appolo'
});

connection.connect();

// ---------------- DOCTOR ----------------
const doctors = [
 ['ravi',111,'psychiatry',true],
 ['giri',112,'dermatology',true],
 ['asha',113,'cardiology',false],
 ['sita',114,'anesthesiology',true],
 ['khan',115,'neurologist',false],
 ['kiran',116,'general checkup',true]
];

const query = "INSERT INTO doctor(name,ID,speciality,available) VALUES ?";

connection.query(query,[doctors],(err,result)=>{
    if(err){
        console.log("Doctor Error",err);
    } else {
        console.log("Doctor inserted",result);
    }
});


// ---------------- PATIENT ----------------
const patients = [
 ['Rajesh',60,'male','H.no 1-111/3 tej towers',260],
 ['Ganesh',50,'male','H.no 2-223/4 hitech city',261],
 ['Upendra',52,'male','H.no 1-777/3 navi mumbai',262],
 ['Sitara',48,'female','H.no 1-345/3 new delhi',263],
 ['Thanesh',60,'male','H.no 1-852/7 chandini chowk',264],
 ['Kiranmai',40,'female','H.no 1-112/5 guwahati',265]
];

const query1 = "INSERT INTO patient(patientname,age,gender,address,room_no) VALUES ?";

connection.query(query1,[patients],(err,result)=>{
    if(err){
        console.log("Patient Error",err);
    } else {
        console.log("Patient inserted",result);
    }
});


// ---------------- PHARMACY ----------------
const pharmacy = [
 ['atorvastatin',600,'statins','A33'],
 ['lisinopril',550,'ACE inhibitors','A34'],
 ['metformin',20,'Biguanides','A35'],
 ['amlodipine',126,'calcium channel blockers','A36'],
 ['omeprazole',455,'proton pump inhibitors','A37'],
 ['albuterol',356,'short acting beta agonists','A38']
];

const query2 = "INSERT INTO pharmacy(drugName,price,drugclass,rowcolumn) VALUES ?";

connection.query(query2,[pharmacy],(err,result)=>{
    if(err){
        console.log("Pharmacy Error",err);
    } else {
        console.log("Pharmacy inserted",result);
    }
});


// ---------------- STAFF ----------------
const staff = [
 ['Rajesh Kumar','Emergency Medical Technician',25000],
 ['Ganesh Chakravathi','Radiologic Technologist',30000],
 ['Upendra Naidu','Clinical Pharmacist',18000],
 ['Sitara Devi','Medical Laboratory',20000],
 ['Thanesh Kumar','Physical Therapist',22000],
 ['Rani Kiranmai','Registered Dietitian',21000]
];

const query3 = "INSERT INTO staff(EmpName,role_department,salary) VALUES ?";

connection.query(query3,[staff],(err,result)=>{
    if(err){
        console.log("Staff Error",err);
    } else {
        console.log("Staff inserted",result);
    }
});
// import route files
const doc_details = require("./doctors");
const patient_Details = require("./patient");
const staff_details = require("./staff");
const drug_details = require("./pharmacy");

// home route
Exp.get('/', (req, res) => {
    res.send("worked................");
});

// api routes for postman
Exp.use('/doctor', doc_details);
Exp.use('/patient', patient_Details);
Exp.use('/pharmacy', drug_details);
Exp.use('/staff', staff_details);

// start server
Exp.listen(8000, () => {
    console.log("Server running at http://localhost:8000");
});



module.exports = connection;

connection.end();