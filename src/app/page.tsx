"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Initialize Theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const isDark =
      savedTheme === "dark" ||
      (!savedTheme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setIsDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    setMounted(true);
  }, []);

  // Toggle Theme
  const toggleTheme = () => {
    const newTheme = !isDarkMode;

    setIsDarkMode(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);

    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  // Toggle Mobile Menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <nav className="sticky z-[9999] mx-auto w-full max-w-screen border border-[#E9C5A2] bg-white/95 px-4 py-4 shadow-md backdrop-blur-lg transition-colors dark:border-[#426168] dark:bg-[#1E3B41]/95 lg:px-8">

      <div className="container mx-auto flex flex-wrap items-center justify-between text-[#1A4C59] dark:text-[#FFEED9]">

        {/* Logo */}
        <Link
          href="/"
          className="mr-4 block cursor-pointer py-1.5 text-2xl font-bold tracking-wide text-[#1A4C59] transition-colors hover:text-[#C18652] dark:text-[#FFEED9] dark:hover:text-[#C18652]"
        >
          TICKETLOG
        </Link>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 lg:hidden">

          {/* Mobile Theme Toggle */}
          {mounted && (
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-lg p-2 text-[#1A4C59] transition-colors hover:bg-[#E9C5A2] dark:text-[#FFEED9] dark:hover:bg-[#31545A]"
            >
              {isDarkMode ? (
                // Sun Icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#C18652]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.07-7.07-1.42 1.42M6.35 17.65l-1.42 1.42m12.14 0-1.42-1.42M6.35 6.35 4.93 4.93"
                  />
                </svg>
              ) : (
                // Moon Icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"
                  />
                </svg>
              )}
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            type="button"
            aria-label="Open menu"
            className="rounded-lg p-1 transition-colors hover:bg-[#E9C5A2] dark:hover:bg-[#31545A]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed left-0 top-0 z-50 min-h-screen w-64 transform border-r border-[#E9C5A2] bg-[#FFEED9] shadow-xl transition-transform duration-300 ease-in-out dark:border-[#426168] dark:bg-[#1E3B41] lg:hidden ${isMobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full"
            }`}
        >
          {/* Mobile Header */}
          <div className="flex items-center justify-between border-b border-[#E9C5A2] px-4 py-5 dark:border-[#426168]">

            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xl font-bold tracking-wide text-[#1A4C59] dark:text-[#FFEED9]"
            >
              TICKETLOG
            </Link>

            <button
              onClick={toggleMobileMenu}
              aria-label="Close menu"
              className="rounded-lg p-1 text-[#1A4C59] hover:bg-[#E9C5A2] dark:text-[#FFEED9] dark:hover:bg-[#31545A]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          <ul className="flex flex-col gap-4 p-4">

            <li className="mt-4">
              <button className="w-full rounded-lg bg-[#1A4C59] px-8 py-2.5 font-semibold text-white transition-all hover:bg-[#C18652] dark:bg-[#E9C5A2] dark:text-[#1A4C59] dark:hover:bg-[#C18652]">
                Login
              </button>
            </li>

          </ul>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:block">
          <ul className="flex flex-row items-center gap-6">

            {/* Desktop Theme Toggle */}
            <li>
              {mounted && (
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="flex items-center gap-2 rounded-lg border border-[#E9C5A2] px-4 py-2 text-sm font-semibold text-[#1A4C59] transition-all hover:bg-[#FFEED9] dark:border-[#426168] dark:text-[#FFEED9] dark:hover:bg-[#31545A]"
                >
                  {isDarkMode ? (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-[#C18652]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="4" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 2v2m0 16v2m10-10h-2M4 12H2"
                        />
                      </svg>
                      {/* Light Mode */}
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"
                        />
                      </svg>
                      {/* Dark Mode */}
                    </>
                  )}
                </button>
              )}
            </li>

            {/* Login Button */}
            <li>
              <button className="rounded-lg bg-[#1A4C59] px-8 py-2.5 font-semibold text-white shadow-sm transition-all hover:bg-[#C18652] dark:bg-[#E9C5A2] dark:text-[#1A4C59] dark:hover:bg-[#C18652]">
                Login
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}