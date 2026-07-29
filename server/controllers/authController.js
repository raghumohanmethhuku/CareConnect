const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
exports.registerUser= async(req,res)=>{
     const userData = req.body;
     const existingUser = await User.findOne({
    email: userData.email,
});
    if(existingUser)
    {
        return res.json({
            message:"user alreay Exists"
        })
    }


     const hashedPassword = await bcrypt.hash(userData.password, 10);
     userData.password = hashedPassword;

     const newUser = await User.create(userData);

    res.json({
        message: "User Registered Successful",
        user:newUser
    });

}
exports.loginUser= async(req,res)=>{
    const { email, password } = req.body;
    const existingUser = await User.findOne({email})
    if(existingUser===null)
    {
        return res.status(404).json({
            success:false,
            message:"User Not Found"
       })
    }
    const isMatch = await bcrypt.compare(
    password,
    existingUser.password
   );
   if(!isMatch)
   {
     return res.status(401).json({
      success: false,
       message: "Invalid Password"
      });
   }
           const token = jwt.sign(
          {
                  id: existingUser._id
           },
                 process.env.JWT_SECRET,
           {
                   expiresIn: "1d"
            }
          );
  
   return res.status(200).json({
    success: true,
    message: "Login Successful",
    token
   });
}