import Header from "@/components/Header";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F9F4E6]">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Welcome to Keep Notes
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A beautiful and minimalist note-taking application to organize your
            thoughts.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="px-8 py-3 bg-[#A6E3A1] text-gray-800 rounded-full hover:bg-[#95d990] transition font-semibold shadow-md"
            >
              Get Started
            </Link>
            <Link
              href="/signup"
              className="px-8 py-3 bg-[#FFD8A8] text-gray-800 rounded-full hover:bg-[#ffc98f] transition font-semibold shadow-md"
            >
              Sign Up
            </Link>
          </div>
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              About Keep Notes
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Keep Notes is a simple yet powerful note-taking application built
              with modern web technologies. Create, edit, and organize your
              notes with ease. Our beautiful pastel-themed interface makes
              note-taking a delightful experience.
            </p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-[#F9F4E6] rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">
                  ✨ Beautiful UI
                </h3>
                <p className="text-sm text-gray-600">
                  Soft pastel colors and smooth animations
                </p>
              </div>
              <div className="p-4 bg-[#F9F4E6] rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">🔒 Secure</h3>
                <p className="text-sm text-gray-600">
                  JWT authentication keeps your notes safe
                </p>
              </div>
              <div className="p-4 bg-[#F9F4E6] rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">⚡ Fast</h3>
                <p className="text-sm text-gray-600">
                  Built with Next.js and FastAPI
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
