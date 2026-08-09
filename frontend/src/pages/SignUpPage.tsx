import { Link } from "react-router-dom";

export function SignUp() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Logo */}
        <h1 className="text-4xl font-bold text-blue-700 text-center">
          LinkedIn
        </h1>

        {/* Heading */}
        <h2 className="text-3xl font-semibold mt-8">
          Join LinkedIn
        </h2>

        <p className="text-gray-500 mt-2">
          Make the most of your professional life.
        </p>

        {/* Form */}
        <form className="mt-8 flex flex-col gap-5">

          <input
            type="text"
            placeholder="Full Name"
            className="border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-600"
          />

          <input
            type="email"
            placeholder="Email"
            className="border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-600"
          />

          <input
            type="password"
            placeholder="Password"
            className="border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-600"
          />

          

          <p className="text-xs text-gray-500 leading-5">
            By clicking <strong>Agree & Join</strong>, you agree to the
            LinkedIn Clone Terms of Service, Privacy Policy, and Cookie Policy.
          </p>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Agree & Join
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center my-8">
          <hr className="flex-1" />
          <span className="mx-3 text-gray-500">or</span>
          <hr className="flex-1" />
        </div>

        {/* Google Sign Up */}
        <button className="w-full border border-gray-400 py-3 rounded-full font-medium hover:bg-gray-100">
          Continue with Google
        </button>

        {/* Sign In Link */}
        <p className="text-center mt-8 text-gray-600">
          Already on LinkedIn?{" "}
          <Link
            to="/signin"
            className="text-blue-600 font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}