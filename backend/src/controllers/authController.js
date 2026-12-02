const bcrypt=require("bcrypt");

const jwt=require("jsonwebtoken");

const {
createUser,
findUserByEmail
}=require("../models/userModel");


// REGISTER

exports.register=async(req,res)=>{


try{


const {
name,
email,
password,
role
}=req.body;



const existingUser =
await findUserByEmail(email);



if(existingUser){

return res.status(400).json({
message:"User already exists"
});

}



const hashedPassword =
await bcrypt.hash(password,10);



const user =
await createUser(
name,
email,
hashedPassword,
role
);



res.status(201).json({

message:"Registration successful",

user:{
id:user.id,
name:user.name,
email:user.email,
role:user.role
}

});



}
catch(error){

res.status(500).json({
error:error.message
});


}


}






// LOGIN

exports.login=async(req,res)=>{


try{


const {
email,
password
}=req.body;



const user =
await findUserByEmail(email);



if(!user){

return res.status(404).json({
message:"User not found"
});

}




const validPassword =
await bcrypt.compare(
password,
user.password
);



if(!validPassword){

return res.status(401).json({
message:"Invalid password"
});

}



const token =
jwt.sign(

{
id:user.id,
role:user.role
},

process.env.JWT_SECRET,

{
expiresIn:"1d"
}

);



res.json({

message:"Login successful",

token,

user:{
id:user.id,
name:user.name,
role:user.role
}

});



}
catch(error){

res.status(500).json({
error:error.message
});


}


}
