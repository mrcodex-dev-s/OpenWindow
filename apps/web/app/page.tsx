"use client";

import { useEffect, useState } from "react";

const features = [
  {
    title: "Share your perspective",
    description: "Publish ideas, updates, photos, and moments in a space built for expression."
  },
  {
    title: "Find your people",
    description: "Discover people and communities around the topics that matter to you."
  },
  {
    title: "Stay connected",
    description: "A thoughtful foundation for conversations, notifications, and meaningful connections."
  }
];

export default function HomePage() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("openwindow-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(saved ? saved === "dark" : prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("openwindow-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="OpenWindow home">
          <span className="brand-mark">O</span>
          <span>OpenWindow</span>
        </a>
        <button
          className="theme-button"
          type="button"
          onClick={() => setDark((value) => !value)}
          aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
        >
          {dark ? "☀ Light mode" : "☾ Dark mode"}
        </button>
      </header>

      <section className="hero">
        <div className="eyebrow">A new social experience</div>
        <h1>See beyond.<br />Connect freely.</h1>
        <p>
          OpenWindow is a space to share your perspective, discover new
          communities, and build meaningful connections — on your terms.
        </p>
        <div className="actions">
          <a className="primary" href="#features">Explore the vision</a>
          <a className="secondary" href="https://github.com/mrcodex-dev-s/OpenWindow">View project</a>
        </div>
      </section>

      <section id="features" className="grid" aria-label="Platform principles">
        {features.map((feature) => (
          <article className="feature" key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer>© {new Date().getFullYear()} OpenWindow. Built with care.</footer>
    </main>
  );
}
