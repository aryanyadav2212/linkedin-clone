import { Camera } from "lucide-react";

export function CreateProfile() {
  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        {/* Banner */}

        <div className="relative">

          <div className="h-52 bg-blue-600"></div>

          <button className="absolute right-4 top-4 bg-white p-2 rounded-full shadow">
            <Camera size={20} />
          </button>

          {/* Profile Image */}

          <div className="absolute left-8 -bottom-16">

            <div className="relative">

              <img
                src="https://via.placeholder.com/150"
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white object-cover"
              />

              <button className="absolute bottom-1 right-1 bg-blue-600 text-white p-2 rounded-full">
                <Camera size={18} />
              </button>

            </div>

          </div>

        </div>

        {/* Form */}

        <div className="pt-24 px-8 pb-8">

          <h1 className="text-3xl font-bold mb-6">
            Complete Your Profile
          </h1>

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-lg p-3 focus:outline-blue-600"
            />

            <input
              type="text"
              placeholder="Headline (Example: AI Engineer | Web Developer)"
              className="w-full border rounded-lg p-3 focus:outline-blue-600"
            />

            <input
              type="text"
              placeholder="Location"
              className="w-full border rounded-lg p-3 focus:outline-blue-600"
            />

            <input
              type="text"
              placeholder="College / University"
              className="w-full border rounded-lg p-3 focus:outline-blue-600"
            />

            <input
              type="text"
              placeholder="Current Company (Optional)"
              className="w-full border rounded-lg p-3 focus:outline-blue-600"
            />

            <textarea
              rows={5}
              placeholder="Tell people about yourself..."
              className="w-full border rounded-lg p-3 resize-none focus:outline-blue-600"
            ></textarea>

            <input
              type="text"
              placeholder="Skills (Example: React, Node.js, AI, TypeScript)"
              className="w-full border rounded-lg p-3 focus:outline-blue-600"
            />

            <button
              className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition"
            >
              Save Profile
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}