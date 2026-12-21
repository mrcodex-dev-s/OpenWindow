
"use client";

import { useState } from "react";
import {
  Home,
  Compass,
  Users,
  MessageCircle,
  Bell,
  Bookmark,
  Settings,
  Search,
  Plus,
  Image,
  Smile,
  MoreHorizontal,
  Heart,
  MessageSquare,
  Share2,
  TrendingUp,
  Globe2,
  Hash,
  Menu,
  X,
  Send,
  Sparkles,
} from "lucide-react";

const posts = [
  {
    id: 1,
    name: "Alex Morgan",
    username: "@alexmorgan",
    initials: "AM",
    time: "12 min ago",
    category: "Technology",
    content:
      "The future of the internet should be built around people, not algorithms. A better digital world starts with better communities.",
    likes: 248,
    comments: 36,
    shares: 18,
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    name: "Sarah Chen",
    username: "@sarahchen",
    initials: "SC",
    time: "38 min ago",
    category: "Community",
    content:
      "Small ideas can create meaningful change. Keep learning, keep building, and never underestimate the power of sharing knowledge.",
    likes: 186,
    comments: 24,
    shares: 12,
    color: "bg-emerald-100 text-emerald-700",
  },
];

const trends = [
  { tag: "Technology", posts: "12.8K posts" },
  { tag: "OpenSource", posts: "8.4K posts" },
  { tag: "DigitalCommunity", posts: "5.2K posts" },
  { tag: "Innovation", posts: "3.9K posts" },
];

const suggestions = [
  { name: "Tech Enthusiasts", members: "12.4K members", initials: "TE" },
  { name: "Creative Minds", members: "8.2K members", initials: "CM" },
  { name: "Developers Hub", members: "6.7K members", initials: "DH" },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("Home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [postText, setPostText] = useState("");
  const [liked, setLiked] = useState<number[]>([]);
  const [following, setFollowing] = useState<string[]>([]);

  const [feed, setFeed] = useState(posts);

  function createPost() {
    if (!postText.trim()) return;

    setFeed([
      {
        id: Date.now(),
        name: "You",
        username: "@you",
        initials: "YO",
        time: "Just now",
        category: "General",
        content: postText.trim(),
        likes: 0,
        comments: 0,
        shares: 0,
        color: "bg-neutral-200 text-neutral-700",
      },
      ...feed,
    ]);

    setPostText("");
  }

  function toggleLike(id: number) {
    setLiked((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  const navigation = [
    { label: "Home", icon: Home },
    { label: "Explore", icon: Compass },
    { label: "Communities", icon: Users },
    { label: "Messages", icon: MessageCircle },
    { label: "Notifications", icon: Bell },
    { label: "Bookmarks", icon: Bookmark },
  ];

  return (
    <main className="min-h-screen bg-[#fafafa] text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4 sm:px-6">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg p-2 hover:bg-neutral-100 lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-lg font-bold text-white">
              O
            </div>
            <span className="text-xl font-bold tracking-tight">
              OpenWindow
            </span>
          </a>

          <div className="relative mx-auto hidden w-full max-w-md md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              placeholder="Search OpenWindow..."
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button
              className="relative rounded-xl p-2.5 hover:bg-neutral-100"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">
              YO
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_300px]">

        {/* Sidebar */}
        <aside
          className={`fixed bottom-0 left-0 top-16 z-30 w-72 border-r border-neutral-200 bg-white p-4 transition-transform lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-64px)] lg:w-auto lg:translate-x-0 ${
            mobileMenu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.label;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setActiveTab(item.label);
                    setMobileMenu(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="my-6 border-t border-neutral-100" />

          <p className="px-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Personal
          </p>

          <button className="mt-3 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-600 hover:bg-neutral-100">
            <Settings size={19} />
            Settings
          </button>

          <div className="absolute bottom-5 left-4 right-4 hidden rounded-2xl bg-neutral-950 p-4 text-white lg:block">
            <Sparkles size={20} className="mb-3 text-neutral-300" />
            <p className="text-sm font-semibold">Your world. Your voice.</p>
            <p className="mt-2 text-xs leading-5 text-neutral-400">
              Discover ideas and connect with people.
            </p>
          </div>
        </aside>

        {/* Main feed */}
        <section className="min-w-0 border-x border-neutral-200 px-4 py-6 sm:px-6 lg:px-8">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                {activeTab === "Home" ? "Your Feed" : activeTab}
              </h1>
              <p className="mt-1 text-sm text-neutral-500">
                Discover what's happening around you.
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-medium hover:bg-neutral-50">
              <TrendingUp size={15} />
              Latest
            </button>
          </div>

          {/* Composer */}
          <div className="mb-6 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-bold text-white">
                YO
              </div>

              <div className="min-w-0 flex-1">
                <textarea
                  value={postText}
                  onChange={(event) => setPostText(event.target.value)}
                  placeholder="What's happening in your world?"
                  rows={3}
                  className="w-full resize-none bg-transparent py-2 text-sm outline-none placeholder:text-neutral-400"
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3">
                  <div className="flex items-center gap-1 text-neutral-400">
                    <button
                      className="rounded-lg p-2 hover:bg-neutral-100"
                      aria-label="Add image"
                    >
                      <Image size={19} />
                    </button>
                    <button
                      className="rounded-lg p-2 hover:bg-neutral-100"
                      aria-label="Add emoji"
                    >
                      <Smile size={19} />
                    </button>
                    <span className="ml-2 text-xs">Share something meaningful</span>
                  </div>

                  <button
                    onClick={createPost}
                    disabled={!postText.trim()}
                    className="flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send size={14} />
                    Publish
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Feed */}
          <div className="space-y-4">
            {feed.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:border-neutral-300 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold ${post.color}`}
                  >
                    {post.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2">
                      <span className="text-sm font-semibold">
                        {post.name}
                      </span>
                      <span className="text-xs text-neutral-400">
                        {post.username}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      {post.time}
                    </p>
                  </div>

                  <button
                    className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-100"
                    aria-label="More options"
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                <div className="mt-4">
                  <span className="mb-3 inline-flex rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-medium text-neutral-600">
                    {post.category}
                  </span>
                  <p className="text-sm leading-7 text-neutral-700">
                    {post.content}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-neutral-100 pt-4">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-2 text-xs transition ${
                      liked.includes(post.id)
                        ? "font-semibold text-red-500"
                        : "text-neutral-500 hover:text-red-500"
                    }`}
                  >
                    <Heart
                      size={17}
                      fill={liked.includes(post.id) ? "currentColor" : "none"}
                    />
                    {post.likes + (liked.includes(post.id) ? 1 : 0)}
                  </button>

                  <button className="flex items-center gap-2 text-xs text-neutral-500 hover:text-black">
                    <MessageSquare size={17} />
                    {post.comments}
                  </button>

                  <button className="flex items-center gap-2 text-xs text-neutral-500 hover:text-black">
                    <Share2 size={17} />
                    {post.shares}
                  </button>

                  <button
                    className="ml-auto text-neutral-400 hover:text-black"
                    aria-label="Bookmark post"
                  >
                    <Bookmark size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="py-10 text-center">
            <Globe2 className="mx-auto mb-3 text-neutral-300" size={24} />
            <p className="text-xs text-neutral-400">
              You're all caught up.
            </p>
          </div>
        </section>

        {/* Right sidebar */}
        <aside className="hidden space-y-5 p-5 lg:block">

          {/* Welcome */}
          <div className="rounded-2xl bg-neutral-950 p-5 text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={17} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Welcome to OpenWindow
              </span>
            </div>
            <h2 className="mt-4 text-xl font-bold leading-7">
              Open your world to new possibilities.
            </h2>
            <p className="mt-3 text-xs leading-6 text-neutral-400">
              A space for ideas, meaningful connections and communities.
            </p>
          </div>

          {/* Trending */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold">Trending Topics</h2>
              <TrendingUp size={17} className="text-neutral-400" />
            </div>

            <div className="space-y-4">
              {trends.map((trend, index) => (
                <button
                  key={trend.tag}
                  className="flex w-full items-center gap-3 text-left"
                >
                  <span className="text-xs font-semibold text-neutral-300">
                    0{index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1 text-xs font-semibold">
                      <Hash size={12} />
                      {trend.tag}
                    </p>
                    <p className="mt-1 text-[11px] text-neutral-400">
                      {trend.posts}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Communities */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <h2 className="mb-4 text-sm font-bold">
              Communities to Explore
            </h2>

            <div className="space-y-4">
              {suggestions.map((group) => (
                <div key={group.name} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-xs font-bold">
                    {group.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">
                      {group.name}
                    </p>
                    <p className="mt-1 text-[10px] text-neutral-400">
                      {group.members}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      setFollowing((current) =>
                        current.includes(group.name)
                          ? current.filter((name) => name !== group.name)
                          : [...current, group.name]
                      )
                    }
                    className="rounded-lg border border-neutral-200 px-2 py-1.5 text-[10px] font-semibold hover:bg-neutral-100"
                  >
                    {following.includes(group.name) ? "Joined" : "Join"}
                  </button>
                </div>
              ))}
            </div>

            <button className="mt-5 w-full border-t border-neutral-100 pt-4 text-xs font-semibold text-neutral-500 hover:text-black">
              Explore all communities
            </button>
          </div>

          {/* Footer */}
          <div className="px-2 text-[11px] leading-6 text-neutral-400">
            <div className="flex flex-wrap gap-x-3">
              <a href="#" className="hover:text-black">About</a>
              <a href="#" className="hover:text-black">Privacy</a>
              <a href="#" className="hover:text-black">Terms</a>
              <a href="#" className="hover:text-black">Help</a>
            </div>
            <p className="mt-2">© 2026 OpenWindow. All rights reserved.</p>
            <p>Connect. Share. Discover. Belong.</p>
          </div>
        </aside>
      </div>

      {/* Mobile navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-around border-t border-neutral-200 bg-white px-2 py-3 lg:hidden">
        {navigation.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.label;

          return (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`flex flex-col items-center gap-1 px-3 ${
                active ? "text-black" : "text-neutral-400"
              }`}
            >
              <Icon size={19} />
              <span className="text-[9px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="h-16 lg:hidden" />
    </main>
  );
}
