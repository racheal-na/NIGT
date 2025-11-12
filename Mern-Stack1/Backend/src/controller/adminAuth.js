import Admin from "../model/Admin.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const authenticateToken = async (req,res,next)=>{
    try{
        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({status: false, message:"Access denied. No token provieded."})
        }

        const decoded = jwt.verify(token,process.env.KEY);
        
        
        const admin = await Admin.findOne({
            email: decoded.email,
        }).select('-password');

        if(!admin){
            return res.status(401).json({status: false,message: 'Invalid token.No token provided'})
        }

        req.user = admin;
        next();

    } catch (error){
        console.error("Token verification error:",error);
        return res.status(403).json({message: "Invalid or expired token."});
    }
};

export async function handleSignup(req,res){
    try{
        const {firstName,middleName,lastName,email,password,barNumber} = req.body;

        const exsistingAdmin = await Admin.findOne({email});

        if (exsistingAdmin){
            return res.status(409).json({message:"User already exists"});
        }
      
      const hashPassword = await bcrypt.hash(password, 10);
      
      const newAdmin = new Admin({
        firstName,
        middleName,
        lastName,
        email,
        barNumber,
        password: hashPassword
      })

      await newAdmin.save()
      console.log("Signedup")

      return res.json({status: true, message: 'record registered'})

    }catch (error) {
        console.log(error)
    }
}

export async function handleLogin(req,res){

const {email,password} = req.body;

const admin = await Admin.findOne({email});

if(!admin){
return res.status(404).json({message: "User not found!"});

}

const verifyPassword = await bcrypt.compare(password,admin.password)
res.cookies('token',token,{
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path:'/',
    maxAge:3600000
})
return res.status(200).json({message:"login sucessful"})
}

export async function handleLogout(req,res) {
    res.clearCookie('token');
    return res.json({status: true})
}

export async function verifyAdmin(req,res){
    console.log('Authentications');
    return res.json({status: true});
}