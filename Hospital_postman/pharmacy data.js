const pharmacy = [
 ['atorvastatin',600,'statins','A43'],
 ['Ganesh',450,'ACE inhibitors','A44'],
 ['Metformin',700,'biguanides','A45'],
 ['amlodipine',250,'calcium channel blockers','A46'],
 ['Omeprazole',455,'proton pump inhibitors','A47'],
 ['Albuterol',356,'short-acting beta agonists(SABA)','A48']
];

const query2 = 'INSERT INTO pharmacy(drugName,price,drugClass,rowColumn) VALUES ?';

connection.query(query2,[pharmacy],(err,result)=>{
    if(err){
        console.log("Error",err);
    } else {
        console.log("Rows inserted",result);
    }
});