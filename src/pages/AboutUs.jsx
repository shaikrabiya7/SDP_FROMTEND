const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-300 via-pink-200 to-yellow-200 px-6 py-12 text-center">
      <div className="max-w-3xl bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-10">
        <h1 className="text-4xl font-bold text-purple-700 mb-6 drop-shadow-sm">
          About Us
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Welcome to the <strong>Elections-Voting Portal</strong> — your trusted
          digital platform for secure voter registration, Aadhaar verification,
          and eligibility confirmation.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Our mission is to make the voting process transparent, simple, and
          inclusive through technology. Every citizen deserves a reliable way
          to verify their details and participate in democracy with confidence.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          This portal is built using modern technologies like{" "}
          <strong>ReactJS</strong> and <strong>TailwindCSS</strong>, ensuring
          both performance and accessibility on all devices.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
