const staff = [
 ['M.Rajesh kumar','Emergency medical technician',25000],
 ['S.Ganesh chakravarthi','Radiologic technologist',30000],
 ['M.Upendra naidu','Clinical pharmacist',18000],
 ['Lalitha devi','Medical laboratory',20000],
 ['K.Thanesh kumar','Physical therapist',22000],
 ['J.Rani kiranmai','Registered dietitian',21000]
];

const query3 = 'INSERT INTO staff(empName,role,department,salary) VALUES ?';

connection.query(query3,[staff],(err,result)=>{
    if(err){
        console.log("Error",err);
    } else {
        console.log("Rows inserted",result);
    }
});