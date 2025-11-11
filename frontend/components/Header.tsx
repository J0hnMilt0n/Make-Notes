"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { RootState } from "@/store/store";

export default function Header() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <header className="bg-[#A9D6D2] shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href={isAuthenticated ? "/notes" : "/"}>
            <h1 className="text-2xl font-bold text-gray-800">Keep Notes</h1>
          </Link>
          <nav className="flex gap-6 items-center">
            <Link
              href="/"
              className="text-gray-700 hover:text-gray-900 transition"
            >
              About
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  href="/notes"
                  className="text-gray-700 hover:text-gray-900 transition"
                >
                  Notes
                </Link>
                <span className="text-gray-700">{user?.user_name}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-gray-900 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="text-gray-700 hover:text-gray-900 transition"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
