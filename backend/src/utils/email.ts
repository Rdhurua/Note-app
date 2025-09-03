import nodemailer from 'nodemailer'


export const sendEmail=async(to:string,otp:string)=>{
     const transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
         user:process.env.email_user,
         pass:process.env.email_pass,
        },
     });
     await transporter.sendMail({
        from:process.env.email_user,
        to,
        subject:"your OTP Code",
        text:`Your OTP code is ${otp}.it expires in 5 minutes.`,
     });
}