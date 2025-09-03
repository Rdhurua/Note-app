import { useState } from "react";
import { useForm } from "react-hook-form";
import useNavigate from 'react-dom'
import axios from "axios";

interface FormData {
  name: string;
  dob: string;
  email: string;
  otp?: string;
}

export default function SignUpWithOtp() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  
  const navigate=useNavigate();

  const onSubmit = async (data: FormData) => {
    setMessage("");
    setLoading(true);

    try {
      if (!otpSent) {
        // Step 1: Request OTP
        const res = await axios.post("http://localhost:5000/api/auth/request-otp", {
          email: data.email,
        });
        setOtpSent(true);
        setMessage(res.data.message || "OTP sent to your email.");
      } else {
        // Step 2: Verify OTP and complete signup
        const res = await axios.post("http://localhost:5000/api/auth/verify-otp", data);
        setMessage("Signup successful! 🎉");
        alert("Signup successful: " + res.data.token);
      }
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen ">
      <div
       className="p-6 rounded-lg w-96  border-2 border-gray-50 ">
        <h2 className="text-2xl font-bold text-center mb-2 text-gray-100">Sign up</h2>
        <p className="text-gray-400 text-center mb-4">Sign up to enjoy the features of HD</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
          {!otpSent && (
            <>
              <input
                {...register("name", { required: "Name is required" })}
                placeholder="Your Name"
                className="w-full p-3 border rounded border-white text-white"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

              <input
                type="date"
                {...register("dob", { required: "Date of Birth is required" })}
                className="w-full p-3 border border-white text-white rounded custom-date-input"
                
              />
              {errors.dob && <p className="text-red-500 text-sm">{errors.dob.message}</p>}

              <input
                type="email"
                {...register("email", { required: "Email is required" })}
                placeholder="example@gmail.com"
                className="w-full p-3 border rounded border-white text-white bg-inherit"
              onChange={()=>setMessage("")}/>
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </>
          )}

          {otpSent && (
            <input
              {...register("otp", { required: "OTP is required" })}
              placeholder="Enter OTP"
              className="w-full p-3 border border-white text-white rounded"
            />
          )}

          {message && <p className="text-sm text-center text-red-500">{message}</p>}

          <button
            type="submit"
            className="w-full bg-zinc-300 hover:bg-zinc-400 text-black  font-medium p-2 rounded-lg"
            disabled={loading}
          >
            {loading ? "Please wait..." : otpSent ? "Verify & Sign Up" : "Get OTP"}
          </button>
        </form>
      </div>
    </div>
  );
}
