
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Menu,
  X,
  Sun,
  Moon,
  Globe2,
  Users,
  MessageCircle,
  Compass,
  ShieldCheck,
  Sparkles,
  Heart,
  Layers3,
  Zap,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Meaningful Communities",
    description:
      "Find your people, join communities, and build meaningful connections around shared interests.",
  },
  {
    icon: MessageCircle,
    title: "Real Conversations",
    description:
      "Share your thoughts, exchange ideas, and have conversations that actually matter.",
  },
  {
    icon: Compass,
    title: "Discover New Worlds",
    description:
      "Explore fresh perspectives, discover creators, and find something new every day.",
  },
  {
    icon: ShieldCheck,
    title: "A Safer Experience",
    description:
      "A community-focused platform designed with privacy, trust, and user safety in mind.",
  },
  {
    icon: Globe2,
    title: "One Connected World",
    description:
      "Connect with people and communities beyond geographical boundaries.",
  },
  {
    icon: Sparkles,
    title: "Your Space to Create",
    description:
      "Express yourself, share your creativity, and let your ideas reach the world.",
  },
];

export default function LandingPage() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ow-theme");
    const initial = saved === "dark";
    setDark(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("ow-theme", next ? "dark" : "light");
  }

  const theme = dark
    ? "bg-[#0b0d12] text-white"
    : "bg-white text-[#171717]";

  const muted = dark ? "text-neutral-400" : "text-neutral-500";
  const surface = dark
    ? "border-[#272d39] bg-[#141821]"
    : "border-neutral-200 bg-white";

  return (
    <main className={`min-h-screen overflow-hidden ${theme}`}>
      {/* Navigation */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
          dark
            ? "border-[#272d39] bg-[#0b0d12]/90"
            : "border-neutral-200 bg-white/90"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171717] text-xl font-bold text-white">
              O
            </div>
            <span className="text-xl font-bold tracking-tight">
              OpenWindow<span className="text-blue-500">.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-medium md:flex">
            <a href="#features" className={`${muted} transition hover:text-blue-500`}>
              Features
            </a>
            <a href="#communities" className={`${muted} transition hover:text-blue-500`}>
              Communities
            </a>
            <a href="#about" className={`${muted} transition hover:text-blue-500`}>
              About
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`rounded-xl border p-2.5 ${surface}`}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              href="/login"
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                dark ? "hover:bg-white/10" : "hover:bg-neutral-100"
              }`}
            >
              Log in
            </Link>

            <Link
              href="/register"
              className="rounded-xl bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Get Started <ArrowRight className="ml-1 inline" size={15} />
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`rounded-xl border p-2.5 ${surface}`}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className={`rounded-xl border p-2.5 ${surface}`}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className={`border-t px-6 py-5 md:hidden ${
            dark ? "border-[#272d39]" : "border-neutral-200"
          }`}>
            <div className="flex flex-col gap-5 text-sm">
              <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
              <a href="#communities" onClick={() => setMenuOpen(false)}>Communities</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <Link href="/login">Log in</Link>
              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative px-5 pb-24 pt-24 sm:px-8 sm:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className={`mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium ${surface}`}>
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            A new way to connect with the world
            <ChevronRight size={14} />
          </div>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-7xl lg:text-8xl">
            Your world.
            <br />
            <span className="text-blue-600">Your window.</span>
          </h1>

          <p className={`mx-auto mt-8 max-w-2xl text-base leading-8 sm:text-lg ${muted}`}>
            Discover new perspectives, connect with people who inspire you,
            and become part of communities that matter.
            Your next connection starts here.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
            >
              Join OpenWindow <ArrowRight size={17} />
            </Link>

            <Link
              href="/home"
              className={`flex w-full items-center justify-center gap-2 rounded-xl border px-7 py-4 text-sm font-semibold transition hover:border-blue-500 sm:w-auto ${surface}`}
            >
              Explore the Platform <Compass size={17} />
            </Link>
          </div>

          <div className={`mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs ${muted}`}>
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} /> Community focused
            </span>
            <span className="flex items-center gap-2">
              <Globe2 size={15} /> Built for everyone
            </span>
            <span className="flex items-center gap-2">
              <Heart size={15} /> Connection first
            </span>
          </div>
        </div>
      </section>

      {/* Platform Preview */}
      <section className="px-5 pb-28 sm:px-8">
        <div className={`mx-auto max-w-6xl overflow-hidden rounded-3xl border p-3 shadow-2xl sm:p-6 ${surface}`}>
          <div className={`rounded-2xl p-5 sm:p-9 ${dark ? "bg-[#0b0d12]" : "bg-[#f5f6f8]"}`}>
            <div className="mb-7 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-900 font-bold text-white">
                  O
                </div>
                <div>
                  <p className="text-sm font-bold">OpenWindow</p>
                  <p className={`text-xs ${muted}`}>Your social space</p>
                </div>
              </div>
              <div className={`rounded-full border px-3 py-1.5 text-xs ${surface}`}>
                Community Feed
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-[1fr_0.7fr]">
              <div className={`rounded-2xl border p-5 sm:p-7 ${surface}`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    AM
                  </div>
                  <div>
                    <p className="text-sm font-bold">Alex Morgan</p>
                    <p className={`text-xs ${muted}`}>Technology · Community</p>
                  </div>
                </div>
                <h3 className="mt-7 text-xl font-bold leading-8 sm:text-2xl">
                  Great things happen when people connect and share ideas.
                </h3>
                <p className={`mt-3 text-sm leading-7 ${muted}`}>
                  A better digital world starts with meaningful conversations,
                  creativity, and communities that bring people together.
                </p>
                <div className={`mt-7 flex items-center gap-5 border-t pt-5 text-xs ${dark ? "border-[#272d39]" : "border-neutral-200"}`}>
                  <span className="flex items-center gap-2"><Heart size={16} /> 248</span>
                  <span className="flex items-center gap-2"><MessageCircle size={16} /> 36</span>
                  <span className="flex items-center gap-2"><Globe2 size={16} /> Share</span>
                </div>
              </div>

              <div className="space-y-5">
                <div className={`rounded-2xl border p-5 ${surface}`}>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${muted}`}>
                    Discover
                  </p>
                  <h3 className="mt-3 text-lg font-bold">Explore your interests.</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Technology", "Design", "Science", "Creativity"].map((tag) => (
                      <span key={tag} className={`rounded-full border px-3 py-2 text-xs ${surface}`}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-blue-600 p-6 text-white">
                  <Sparkles size={22} />
                  <h3 className="mt-4 text-xl font-bold">Find your community.</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Connect with people who share your interests.
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-xs font-semibold">
                    Explore communities <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className={`mt-4 text-center text-xs ${muted}`}>
            A preview of the OpenWindow experience
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={`border-y px-5 py-24 sm:px-8 ${
        dark ? "border-[#272d39] bg-[#10131a]" : "border-neutral-100 bg-[#f8f9fb]"
      }`}>
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              What makes us different
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              More than a social platform.
            </h2>
            <p className={`mt-5 text-sm leading-7 sm:text-base ${muted}`}>
              Everything begins with people. OpenWindow brings discovery,
              creativity, and community into one connected experience.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className={`rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500 ${surface}`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    dark ? "bg-blue-500/15 text-blue-400" : "bg-blue-50 text-blue-600"
                  }`}>
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>
                  <p className={`mt-3 text-sm leading-7 ${muted}`}>
                    {feature.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-blue-600">
                    Discover more <ArrowRight size={14} />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Communities */}
      <section id="communities" className="px-5 py-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Built around people
            </span>
            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Find your people.
              <br />
              Build your world.
            </h2>
            <p className={`mt-6 max-w-lg text-sm leading-8 ${muted}`}>
              Whether you love technology, creativity, learning, or simply
              sharing ideas, there is room for your voice and your community.
            </p>
            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Become a Member <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { name: "Technology", icon: Zap, label: "Ideas & innovation" },
              { name: "Creativity", icon: Sparkles, label: "Create & inspire" },
              { name: "Community", icon: Users, label: "People & belonging" },
              { name: "Discovery", icon: Compass, label: "Explore & learn" },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className={`rounded-2xl border p-5 sm:p-7 ${
                    index % 2 === 0 ? "mt-5" : "mb-5"
                  } ${surface}`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 font-bold">{item.name}</h3>
                  <p className={`mt-2 text-xs leading-6 ${muted}`}>
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#111827] px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <Layers3 size={27} />
          </div>
          <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
            The world is better when we connect.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-300">
            Your ideas deserve a place. Your voice deserves to be heard.
            Open your world with OpenWindow.
          </p>
          <Link
            href="/register"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-neutral-950 transition hover:bg-blue-100"
          >
            Get Started <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t px-5 py-12 sm:px-8 ${
        dark ? "border-[#272d39]" : "border-neutral-200"
      }`}>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-900 font-bold text-white">
                  O
                </div>
                <span className="text-lg font-bold">OpenWindow.</span>
              </Link>
              <p className={`mt-5 max-w-xs text-sm leading-7 ${muted}`}>
                A space for ideas, meaningful connections, and communities.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold">Platform</h3>
              <div className={`mt-5 flex flex-col gap-4 text-sm ${muted}`}>
                <a href="#features">Features</a>
                <a href="#communities">Communities</a>
                <Link href="/home">Explore Feed</Link>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold">Account</h3>
              <div className={`mt-5 flex flex-col gap-4 text-sm ${muted}`}>
                <Link href="/login">Log in</Link>
                <Link href="/register">Register</Link>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold">Company</h3>
              <div className={`mt-5 flex flex-col gap-4 text-sm ${muted}`}>
                <a href="#about">About</a>
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
                <span>Contact</span>
              </div>
            </div>
          </div>

          <div className={`mt-12 flex flex-col justify-between gap-4 border-t pt-7 text-xs sm:flex-row ${
            dark ? "border-[#272d39]" : "border-neutral-200"
          } ${muted}`}>
            <p>© 2026 OpenWindow. All rights reserved.</p>
            <p>Connect. Share. Discover. Belong.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
