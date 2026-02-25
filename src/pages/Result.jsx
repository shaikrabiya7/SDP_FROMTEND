const Result = () => {
  const age = localStorage.getItem("age");
  const eligible = age >= 18;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-100 to-pink-100">
      <div className="bg-white p-10 rounded-2xl shadow-2xl text-center w-96">
        {eligible ? (
          <>
            <h2 className="text-3xl font-bold text-green-600 mb-3">
              ✅ Aadhaar Verified
            </h2>
            <p className="text-purple-700 mb-3">OTP Verified Successfully!</p>
            <p className="text-blue-600 font-bold text-lg">
              You are eligible to vote! 🗳️
            </p>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-red-600 mb-3">
              ❌ Not Eligible
            </h2>
            <p className="text-gray-600">
              You must be at least 18 years old to vote.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Result;
