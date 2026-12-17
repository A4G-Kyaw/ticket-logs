"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme
      ? savedTheme === "dark"
      : true;

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;

    setDarkMode(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">

      {/* NAVBAR */}
      <header className="w-full border-b border-border">
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 lg:px-12">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="h-6 w-6"
              >
                <path d="M12 3L3 20h18L12 3Z" />
                <path d="M12 11l5 9" />
              </svg>
            </div>

            <span className="text-xl font-bold tracking-tight">
              TICKETLOG
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-9 md:flex">
            <Link href="#" className="nav-link">
              Services
            </Link>

            <Link href="#" className="nav-link active">
              Customers
            </Link>

            <Link href="#pricing" className="nav-link">
              Pricing
            </Link>

            <Link href="#company" className="nav-link">
              Company
            </Link>
          </div>

          {/* Right Navigation */}
          <div className="hidden items-center gap-5 md:flex">

            <Link href="/login" className="nav-link">
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
            >
              Start Free Trial
            </Link>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition hover:opacity-70"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.54 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.07-1.15 3.07-1.15.62 1.55.23 2.69.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.3-2.64 5.25-5.15 5.53.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"
                />
              </svg>
            </a>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={`relative h-8 w-14 rounded-full transition-colors duration-300 ${darkMode ? "bg-blue-600" : "bg-[#C18652]"
                  }`}
              >
                <span
                  className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-300 ${darkMode ? "translate-x-7" : "translate-x-1"
                    }`}
                />
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg border border-border p-2 md:hidden"
            aria-label="Toggle navigation"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenu && (
          <div className="border-t border-border px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              <Link href="#features" onClick={() => setMobileMenu(false)}>Features</Link>
              <Link href="#customers" onClick={() => setMobileMenu(false)}>Customers</Link>
              <Link href="#pricing" onClick={() => setMobileMenu(false)}>Pricing</Link>
              <Link href="#company" onClick={() => setMobileMenu(false)}>Company</Link>

              <Link href="/login" className="font-semibold">
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-primary px-5 py-3 text-center font-semibold text-white"
              >
                Start Free Trial
              </Link>

              <button
                onClick={toggleTheme}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                <span>{darkMode ? "☀" : "☾"}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="mx-auto grid min-h-[680px] max-w-[1500px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-24">

        {/* Left Content */}
        <div className="max-w-[600px]">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            <span className="text-muted-foreground">
              Smart Ticket Management Platform
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
            The modern ticket management platform for{" "}
            <span className="text-secondary">
              smarter teams.
            </span>
          </h1>

          <p className="mt-7 max-w-[480px] text-lg leading-8 text-muted-foreground">
            Manage support requests, track issues, and collaborate
            with your team in one centralized platform. Save time
            and focus on what matters most.
          </p>

          {/* Email Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "/register";
            }}
            className="mt-8 flex max-w-[490px] flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-xl border border-border bg-card px-4 py-4 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-secondary"
            />

            <button
              type="submit"
              className="rounded-xl bg-primary px-7 py-4 font-semibold text-white transition hover:bg-secondary"
            >
              Start Free Trial
            </button>
          </form>

          {/* Benefits */}
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">

            <span className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              Easy to manage
            </span>

            <span className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              Team collaboration
            </span>

            <span className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              Track everything
            </span>

          </div>
        </div>

        {/* Right Preview */}
        <div className="relative w-full">

          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">

            {/* Browser Header */}
            <div className="flex h-12 items-center justify-between border-b border-border bg-muted/30 px-5">

              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <div className="rounded-md bg-background px-12 py-1 text-xs text-muted-foreground">
                ticketlog.com
              </div>

              <div className="w-12" />
            </div>

            {/* Dashboard Preview */}
            <div className="min-h-[390px] p-5 sm:p-8">

              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    Dashboard
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Welcome back! Here's your overview.
                  </p>
                </div>

                <span className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white">
                  + New Ticket
                </span>
              </div>

              {/* Statistics */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">

                {[
                  { title: "Total Tickets", value: "1,248", color: "text-primary" },
                  { title: "Open Tickets", value: "186", color: "text-secondary" },
                  { title: "Resolved", value: "1,062", color: "text-green-500" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <p className="text-xs text-muted-foreground">
                      {item.title}
                    </p>

                    <h3 className={`mt-3 text-2xl font-bold ${item.color}`}>
                      {item.value}
                    </h3>
                  </div>
                ))}
              </div>

              {/* Recent Tickets */}
              <div className="mt-8">
                <h3 className="font-semibold">
                  Recent Tickets
                </h3>

                <div className="mt-4 space-y-3">

                  {[
                    { id: "#TK-1024", title: "Login authentication issue", status: "Open" },
                    { id: "#TK-1023", title: "Unable to access dashboard", status: "Pending" },
                    { id: "#TK-1022", title: "Payment integration issue", status: "Resolved" },
                  ].map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3"
                    >
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {ticket.id}
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {ticket.title}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${ticket.status === "Open"
                          ? "bg-blue-500/10 text-blue-500"
                          : ticket.status === "Pending"
                            ? "bg-secondary/20 text-secondary"
                            : "bg-green-500/10 text-green-500"
                          }`}
                      >
                        {ticket.status}
                      </span>
                    </div>
                  ))}

                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BOTTOM DIVIDER */}
      <div className="w-full border-t border-border" />

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-[1500px] flex-col justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row lg:px-12">
        <p>© 2026 TICKETLOG. All rights reserved.</p>
        <p>Built for smarter teamwork.</p>
      </footer>

    </main>
  );
}