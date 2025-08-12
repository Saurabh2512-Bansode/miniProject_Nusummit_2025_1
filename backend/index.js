const express=require('express');
const mysql=require('mysql2');
const cors=require('cors');
const app=express();
app.use(express.json());
app.use(cors());
const Connection =mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'miniProject',
    password:'Nanded@2025'
})
Connection.connect(err=>{
    if(err){
        console.log("data base connection error");
    }
    else{
       console.log("Connected to database sucessfully");
    }
});
app.get('/user',(req,res)=>{
    const Statement =`select * from users`;
    Connection.query(Statement,(err,result)=>{
        if(err){
            console.log("Data base error "+err.message);
            return res.status.json({message:'Database error'})
        }
         res.status(200).json({message:'show user',ans:result
    })
})
})
app.post('/',(req,res)=>{
    const{name}=req.body;
    const Statment=`insert into users(name) values(?)`;
    Connection.query(Statment,[name],(err,result)=>{
         if(err){
            console.log("Data base error "+err.message);
            return res.status(500).json({message:'Database error'})
         }
         res.status(200).json({message:'User added',id:result.insertId})
    })
})
app.put('/:id',(req,res)=>{
    const {id}=req.params;
    const{name}=req.body;
    const Statement=`Update Users set name=? where id=?`;

    Connection.query(Statement,[name,id],(err,result)=>{
          if(err){
            console.log("DataBase error"+err.message)
            return res.status(500).json({message:"DataBase error"})
          }
          if(result.affectedRows===0){
            return res.status(404).json({message:"user not found"})
          }
          res.status(200).json({message:"Updated suceefully",id});
    })
})
app.delete('/:id',(req,res)=>{
    const{id}=req.params;
    const Statement=`Delete from Users where id=?`
    Connection.query(Statement,[id],(err,result)=>{
        if(err){
            return res.status(500).json({message:"Database error"})
        }
        if(result.affectedRows===0){
            return res.status(404).json({message:"Users  not found"})
        }
        res.json({message:"Deleted Sucessfully",id:result})

    })
})
app.listen(9000,()=>{          
    console.log(`Server running on http://localhost:9000`);
})       
 

