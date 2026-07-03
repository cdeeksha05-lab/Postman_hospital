const patients = [
 ['Rajesh',60,'male','11-11/13, tej towers',200],
 ['Ganesh',45,'male','12-14/4, hitech city',201],
 ['Upendra',52,'male','10-1/79, navi mumbai',202],
 ['Sita',48,'female','5-45/3, new delhi',203],
 ['Thanesh',63,'male','16-5/7, chandni chowk',204],
 ['J.Kiranmai',40,'female','3/12/5, guwahati tower',205]
];

const query1 = 'INSERT INTO patients(patientname,age,gender,address,room_no) VALUES ?';

connection.query(query1,[patients],(err,result)=>{
    if(err){
        console.log("Error",err);
    } else {
        console.log("Rows inserted",result);
    }
});