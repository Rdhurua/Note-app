import mongoose from "mongoose";

const connectDB=async(req,res)=>{
     try{
        await mongoose.connect(process.env,MONGO_URI);
        console.log("connected to database");
         
     }
     catch(err:any){
          console.log("error during databse connection",err.message);
     }
}