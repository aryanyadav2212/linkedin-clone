export function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-10 w-[400px]">

        <h1 className="text-4xl font-bold text-blue-700 text-center">
          LinkedIn
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Welcome to your professional community
        </p>

        <div className="flex flex-col gap-4 mt-10">

          <button
            className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition"
          >
            Sign In
          </button>

          <button
            className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-full hover:bg-blue-50 transition"
          >
            Sign Up
          </button>

        </div>

      </div>
    </div>
  );
}