import { Router } from "express";
import jwt from 'jsonwebtoken'
import bcrypt from "bcryptjs";
import { otpGenerate } from "../utils/otpGenerate.js";
import { sendEmail } from "../utils/email.js";

const router=Router();

interface OTPStore{
     [email:string]:{otpHash:string;expires:number};
}

const otpStore:OTPStore={};

router.post("/request-otp",async(req,res)=>{
     const {email}=req.body;
     if(!email) return res.status(400).json({message:"email is required"});

     const otp=otpGenerate();
     const otpHash=await bcrypt.hash(otp,10);

 otpStore[email]={
     otpHash,
     expires:Date.now()+5*60*1000,
 };

 try{
   await sendEmail(email,otp);
   res.json({message:"OTP sent successully"});
 }
 catch(err:any){
  console.log(err);
     res.status(500).json({message:"Failed to send OTP.Double check your Email "});
 }


});


router.post("/verify-otp",async(req,res)=>{
     const{email,otp,name,dob}=req.body;

     if(!email ||!otp) return res.status(400).json({message:"Missing Fields"});

     const record=otpStore[email];
     if(!record)return res.status(400).json({message:"OTP not requested"});

     if(Date.now()>record.expires)
        return res.status(400).json({message:"OTP expired"});

    const isMatch = await bcrypt.compare(otp, record.otpHash);
  if (!isMatch) return res.status(400).json({ message: "Invalid OTP" });

  // OTP correct → issue JWT
  const token = jwt.sign({ email }, process.env.JWT_SECRET!, { expiresIn: "1h" });

  // TODO: Save user in DB later
  delete otpStore[email]; // clear OTP after use
  res.json({ message: "OTP verified", token });
});

export default router;