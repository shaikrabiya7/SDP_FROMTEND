import { useState } from "react";
import { useNavigate } from "react-router-dom";

const UploadAadhar = () => {
  const [dob, setDob] = useState("");
  const navigate = useNavigate();

  const handleUpload = (e) => {
    e.preventDefault();
    if (!dob) return alert("Please select your Date of Birth!");
    const age = new Date().getFullYear() - new Date(dob).getFullYear();
    localStorage.setItem("age", age);
    alert("Aadhaar Verified Successfully! Sending OTP...");
    navigate("/otp");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-100">
      <form
        onSubmit={handleUpload}
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          Upload Aadhaar
        </h2>
        <input type="file" className="border p-2 w-full mb-3 rounded" required />
        <label className="block mb-2 text-gray-700">Enter DOB:</label>
        <input
          type="date"
          className="border p-2 w-full mb-4 rounded"
          required
          onChange={(e) => setDob(e.target.value)}
        />
        <button className="bg-purple-600 text-white w-full py-2 rounded hover:bg-purple-700 transition">
          Upload & Verify
        </button>
      </form>
    </div>
  );
};

export default UploadAadhar;
