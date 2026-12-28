
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Menu,
  X,
  Globe2,
  Users,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Compass,
  Moon,
  Sun,
  Zap,
  Heart,
  Search,
} from "lucide-react";

const features = [
  {
    icon: Globe2,
    title: "Discover Your World",
    description:
      "Explore ideas, interests, and conversations from around the world.",
  },
  {
    icon: Users,
    title: "Build Communities",
    description:
      "Find your people, share knowledge, and grow meaningful communities.",
  },
  {
    icon: MessageCircle,
    title: "Meaningful Conversations",
    description:
      "Connect with people and exchange ideas in a welcoming environment.",
  },
  {
    icon: ShieldCheck,
    title: "Your Space, Your Control",
    description:
      "A platform designed with privacy, safety, and user control in mind.",
  },
];

export default function HomePage() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);

  return (
    <main
      className={
        dark
          ? "dark min-h-screen bg-[#090d18] text-white"
          : "min-h-screen bg-white text-slate-900"
      }
    >
      <div className="min-h-screen bg-inherit text-inherit">

        {/* NAVBAR */}
        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-[#090d18]/90">
          <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-black text-white shadow-lg shadow-blue-600/20">
                O
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                OpenWindow<span className="text-blue-600">.</span>
              </span>
            </Link>

            <div className="hidden items-center gap-9 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
              <a href="#home" className="transition hover:text-blue-600">Home</a>
              <a href="#features" className="transition hover:text-blue-600">Features</a>
              <a href="#communities" className="transition hover:text-blue-600">Communities</a>
              <a href="#about" className="transition hover:text-blue-600">About</a>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <button
                onClick={() => setDark(!dark)}
                className="rounded-xl border border-slate-200 p-2.5 transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={19} /> : <Moon size={19} />}
              </button>

              <Link
                href="/login"
                className="rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Log in
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Get Started <ArrowRight className="ml-1 inline" size={16} />
              </Link>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setDark(!dark)}
                className="rounded-xl border border-slate-200 p-2 dark:border-slate-700"
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={19} /> : <Moon size={19} />}
              </button>

              <button
                onClick={() => setMenu(!menu)}
                className="rounded-xl border border-slate-200 p-2 dark:border-slate-700"
                aria-label="Toggle menu"
              >
                {menu ? <X /> : <Menu />}
              </button>
            </div>
          </nav>

          {menu && (
            <div className="border-t border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#090d18] md:hidden">
              <div className="flex flex-col gap-4 text-sm font-medium">
                <a href="#home" onClick={() => setMenu(false)}>Home</a>
                <a href="#features" onClick={() => setMenu(false)}>Features</a>
                <a href="#communities" onClick={() => setMenu(false)}>Communities</a>
                <a href="#about" onClick={() => setMenu(false)}>About</a>
                <Link href="/login">Log in</Link>
                <Link href="/register" className="rounded-xl bg-blue-600 p-3 text-center text-white">
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </header>

        {/* HERO */}
        <section id="home" className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-500/10 blur-[100px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-36">

            <div>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
                <Sparkles size={15} />
                A new way to connect
              </div>

              <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                Your world.
                <br />
                Your voice.
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-violet-500 bg-clip-text text-transparent">
                  OpenWindow.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
                Discover new perspectives, connect with communities,
                share your ideas, and make meaningful connections.
                Your digital world starts here.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/register"
                  className="rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  Join OpenWindow <ArrowRight className="ml-2 inline" size={17} />
                </Link>

                <a
                  href="#features"
                  className="rounded-xl border border-slate-300 px-7 py-4 text-sm font-bold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  Explore Features
                </a>
              </div>

              <div className="mt-12 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                <ShieldCheck size={19} className="text-blue-600" />
                Built for connection, creativity and community.
              </div>
            </div>

            {/* VISUAL */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-2xl" />

              <div className="relative rounded-[32px] border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-[#111827] sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">O</div>
                    <div>
                      <p className="font-bold">OpenWindow</p>
                      <p className="text-xs text-slate-400">Your community space</p>
                    </div>
                  </div>
                  <Search size={20} className="text-slate-400" />
                </div>

                <div className="py-6">
                  <p className="text-sm font-bold">Discover something new.</p>
                  <p className="mt-1 text-xs text-slate-400">Ideas worth sharing.</p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">AM</div>
                      <div>
                        <p className="text-sm font-bold">Alex Morgan</p>
                        <p className="text-xs text-slate-400">Technology · 12 min ago</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      Great ideas grow when people come together.
                      Let's build something meaningful.
                    </p>
                    <div className="mt-4 flex gap-5 text-xs text-slate-400">
                      <span><Heart size={14} className="mr-1 inline" /> 248</span>
                      <span><MessageCircle size={14} className="mr-1 inline" /> 36</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 p-4 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">SC</div>
                      <div>
                        <p className="text-sm font-bold">Sarah Chen</p>
                        <p className="text-xs text-slate-400">Community · 38 min ago</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      Keep learning. Keep sharing. Keep creating.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-blue-50 p-4 dark:bg-blue-950/30">
                  <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                    Your world. Your voice.
                  </span>
                  <Sparkles size={17} className="text-blue-600" />
                </div>
              </div>

              <div className="absolute -right-4 -top-5 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:block">
                <Zap className="text-blue-600" size={23} />
                <p className="mt-2 text-xs font-bold">Connect freely</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="border-t border-slate-100 bg-slate-50 py-24 dark:border-slate-800 dark:bg-[#0d1220]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">Why OpenWindow</p>
              <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
                Everything starts with connection.
              </h2>
              <p className="mt-5 leading-7 text-slate-500 dark:text-slate-400">
                A space where people, ideas, and communities come together.
              </p>
            </div>

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-[#111827]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/50">
                      <Icon size={23} />
                    </div>
                    <h3 className="mt-7 text-lg font-bold">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* COMMUNITIES */}
        <section id="communities" className="py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="rounded-[32px] bg-gradient-to-br from-blue-700 to-indigo-900 px-7 py-16 text-center text-white sm:px-16">
              <Compass className="mx-auto mb-6" size={36} />
              <h2 className="text-3xl font-black sm:text-5xl">
                Find your community.
              </h2>
              <p className="mx-auto mt-6 max-w-xl leading-8 text-blue-100">
                Discover people who share your interests, explore new
                perspectives, and become part of something meaningful.
              </p>
              <Link
                href="/register"
                className="mt-9 inline-flex items-center rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Get Started <ArrowRight className="ml-2" size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="border-t border-slate-100 py-20 dark:border-slate-800">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-black text-white">O</div>
            <h2 className="mt-6 text-3xl font-black">A window to a bigger world.</h2>
            <p className="mt-5 leading-8 text-slate-500 dark:text-slate-400">
              OpenWindow is being built to bring people closer through
              creativity, discovery, communication, and community.
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-[#0d1220]">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8">
            <div>
              <Link href="/" className="text-xl font-extrabold">
                OpenWindow<span className="text-blue-600">.</span>
              </Link>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Connect. Share. Discover. Belong.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-400">
              <a href="#about" className="hover:text-blue-600">About</a>
              <a href="#features" className="hover:text-blue-600">Features</a>
              <Link href="/login" className="hover:text-blue-600">Log in</Link>
              <Link href="/register" className="hover:text-blue-600">Register</Link>
            </div>

            <p className="text-xs text-slate-400">
              © 2026 OpenWindow. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
