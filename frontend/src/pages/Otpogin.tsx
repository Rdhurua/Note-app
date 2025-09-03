import { useState } from "react";
import axios from "axios";

export default function OtpLogin() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState("");

  const sendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/request-otp", { email });
      setOtpSent(true);
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Error sending OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", { email, otp });
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Invalid OTP");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white rounded-lg shadow-md">
      {!otpSent ? (
        <>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 w-full mb-2"
          />
          <button onClick={sendOtp} className="bg-blue-500 text-white px-4 py-2 rounded">
            Send OTP
          </button>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="border p-2 w-full mb-2"
          />
          <button onClick={verifyOtp} className="bg-green-500 text-white px-4 py-2 rounded">
            Verify OTP
          </button>
        </>
      )}
      <p className="mt-2 text-sm">{message}</p>
    </div>
  );
}
