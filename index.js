const { faker } = require('@faker-js/faker');
const mysql=require('mysql2');
const express=require("express");
const app=express();
const path=require("path");
const methodOverride=require("method-override");
const { v4: uuidv4 } = require('uuid');

app.use(methodOverride("_method")); 
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"/views"));



const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'ONERUPEE_APP',
  password: "Manojsvm@3110",
});

let getRandomUser= ()=> {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}

app.get("/",(req,res)=>{
  let q=`SELECT count(*) FROM user`;
  try{
        connection.query(q,(err,result)=>{
        if(err) throw(err);
        let count= result[0]["count(*)"]
        res.render("home.ejs",{count});
      });
  }
  catch(err){
      console.log(err);
      res.send("Some error occured");
  }
});

app.get("/user/new",(req,res)=>{
  res.render("new.ejs");
});

//ADD NEW USER
app.post("/user",(req,res)=>{
  let {username : username, email : email, password: password}=req.body;
  let id=uuidv4();
  // console.log(id,username,password,email);
  let q=`INSERT INTO user(id,username,email,password) VALUES ('${id}','${username}','${email}','${password}')`;
  try{
        connection.query(q,(err,result)=>{
        if(err) throw(err);
        if(result){
          let q1=`SELECT * FROM USER`;
          connection.query(q1,(err,users)=>{
          if(err) throw(err);
          // console.log(result);
          res.render("show.ejs",{users});
          });
        }
      });
  }
  catch(err){
      console.log(err);
      res.send("Some error occured");
  }
});

app.get("/user",(req,res)=>{
  let q=`SELECT * FROM USER`;
  try{
        connection.query(q,(err,users)=>{
        if(err) throw(err);
        // console.log(result);
        res.render("show.ejs",{users});
      });
  }
  catch(err){
      console.log(err);
      res.send("Some error occured");
  }
});

app.get("/user/:id/edit",(req,res)=>{
  let {id}=req.params;
  let q=`SELECT * FROM user WHERE id='${id}'`;
  try{
        connection.query(q,(err,result)=>{
        if(err) throw(err);
        // console.log(result);
        let user=result[0];
        res.render("edit.ejs",{user});
      });
  }
  catch(err){
      console.log(err);
      res.send("Some error occured");
  }
  
});
 

//UPDATE {DB}  ROUTE
app.patch("/user/:id",(req,res)=>{
  let {id}=req.params;
  let {password : formPass, username: newUsername}=req.body;
  // console.log(formPass,newUsername);
  let q=`SELECT * FROM user WHERE id='${id}'`;
  try{
        connection.query(q,(err,result)=>{
        if(err) throw(err);
        let user=result[0]; 
        if(formPass!=user.password){
          res.send("You entered Wrong password");
        }else{
          let q2=`UPDATE user SET username='${newUsername}' where id='${id}'`
          connection.query(q2,(err,result)=>{
            if(err) throw(err);
            res.redirect("/user");
          });
        }
       
      });
  }
  catch(err){
      console.log(err);
      res.send("Some error occured");
  }
});

app.get("/user/:id/delete",(req,res)=>{
  let {id}=req.params;
  let q=`SELECT * FROM user WHERE id='${id}'`;
  try{
        connection.query(q,(err,result)=>{
        if(err) throw(err);
        // console.log(result);
        let user=result[0];
        res.render("delete.ejs",{user});
      });
  }
  catch(err){
      console.log(err);
      res.send("Some error occured");
  }
});

app.delete("/user/:id",(req,res)=>{
  let {id}=req.params;
  let {password : formPass, email: formemail}=req.body;
  let q=`SELECT * FROM user WHERE id='${id}'`;
  try{
        connection.query(q,(err,result)=>{
        if(err) throw(err);
        let user=result[0]; 
        if(formemail!=user.email && formPass!=user.password){
          res.send("Invalid email or password");
        }else{
          let q2=`DELETE FROM user where id='${id}'`;
          connection.query(q2,(err,result)=>{
            if(err) throw(err);
            res.redirect("/user");
          });
        }
       
      });
  }
  catch(err){
      console.log(err);
      res.send("Some error occured");
  }
});

app.listen("8080",()=>{
  console.log("Server is listening to port 8080");
});


// try{
//         connection.query(q,[data],(err,result)=>{
//         if(err) throw(err);
//         console.log(result);
//         // console.log(result.length);
//         // console.log(result[0]);
//     });
// }
// catch(err){
//     console.log(err);
// }

// connection.end();