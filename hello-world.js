console.log("HELLO WORLD");
//task2:
const http =require('http');
/*const server =http.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/html'});
    res.end('<h1>hello Node!!! </h1>\n');
});
server.listen(3000,'localhost',()=>{
    console.log(`Server running at http://localhost:3000/`);
})*/

//task3:
const fs=require('fs');
fs.writeFile('welcome.txt','hello node',(err)=>{
    if(err) {console.log(err);return;};
    console.log('file created successfuly');
})
fs.readFile('./welcome.txt','utf8',(err,data)=>{
     if(err) {console.log(err);return;};
    console.log(data);
})
//task4
const generator=require('generate-password');
function generatePassword(){
const password=generator.generate({
    length:7,
    numbers:true

});
return password ;}
setInterval(()=>{console.log(generatePassword())},2000);


//task5
const nodemailer=require("nodemailer");

const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"haifatimoumi6@gmail.com",
        pass:"eysz hhma ehns tqwc"
    }
});
let mailOptions={
    from:"haifatimoumi6@gmail.com",
    to:"haifatimoumi6@gmail.com",
    subject:"test node js",
    text:"hello!! node js"
};
transporter.sendMail(mailOptions,function(error,info){
    if(error) console.log('erreur:', error);
    else console.log('Email sent:', info.response);
});
