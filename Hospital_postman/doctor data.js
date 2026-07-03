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