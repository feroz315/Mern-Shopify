const User = require("../Modals/User.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");


 
const UserSignup = async (req, res) => {
    try {
        const { email, password, name } = req.body;
        if (!email || !password || !name) {
            res.status(400).json({
                message: " Invaild User & Password ! ",
                data: null,
                status: false,
            })
            return;
        }

        const emailExit = await User.findOne({ email })
        if (emailExit !== null) {
            res.status(400).json({
                message: "email is already exit",
            })
            return;
        }

        const hashPass = await bcrypt.hash(password, 10)
        const obj = {
            ...req.body,
            password: hashPass,
            
        }

        const respone = await User.create(obj)
        console.log("user data", respone);
        res.status(200).json({
            message: "User is Successfully Signup!",
            status: true
        });

    } catch (error) {
        res.json({
            message: error.message
        });
    }
}

const UserSignin = async(req,res) => { 
  try {
      const { email, password } = req.body;
      if (!email || !password) {
          res.json({
              message: "required fields are missing!",
              data: null,
              status: false,

          });
          return;
      }

      const checkemail = await User.findOne({ email });
      if (!checkemail) {
          res.status(400).json({
              message: "invaild email & password"
          });
          return;
      }

      const comparepass = await bcrypt.compare(password, checkemail.password);
      if (!comparepass) {
          res.status(400).json({
              message: "invaild email & password"
          });
          return;
      }
      const obj = {
          email: checkemail.email,
          _id: checkemail._id,
          name: checkemail.name,
         
      }      

 //TOKEN JWT
    const token = jwt.sign(obj, "PAK", { expiresIn: "2h" });
  
      // undeinfed password
      checkemail.password = undefined;

      res.status(200).json({
        success: true,
        message: "login successfully",
        token,
        checkemail,
      });

  } catch (error) {
      res.status(400).json({
          message: error.message,
          success: false,
      })
  }
}

const UserLogOut = async(req,res) => {
    try {
            res.clearCookie("auth_token");
            console.log("Cookie cleared");
            res.json({
                message: " Logged out successfully !",
                error: false,
                success: true,
                data: []
  })
    } catch (err) {
        res.json({
            message : err.message || err,
            error: true,
            success: false,
        })
    }
} 
    
// Middleware function to check authentication
const check_auth_middleware = async (req, res) => {
  try {
    const auth_token = req.cookies.jwt;

    // Verifying the authenticity of the token using the JWT_SECRET_KEY stored in environment variables
    const verify_token = jwt.verify(auth_token, "PAK");
    console.log(verify_token);

    // Checking if the token verification failed
    if (!verify_token) {
        return res
        .status(400)
        .json({ success: false, message: "Unauthorized user !" });
    }

    // Extracting the user ID from the verified token payload
    const user_id = verify_token._id;

    // Retrieving the user details from the database based on the user ID
    const find_user = await User.findById(user_id);

    return res.status(200).json({ data: find_user, success: true })

  } catch (error) {
    // Handling any errors that occur during the authentication process
   return res.status(400).json({ success: false, message: "Internal server error!" });
  }
};




module.exports = {
    UserSignup, 
    UserSignin,
    UserLogOut,
    check_auth_middleware
    
}


