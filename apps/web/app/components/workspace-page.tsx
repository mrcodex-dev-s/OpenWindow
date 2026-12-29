"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Home, Compass, Users, MessageCircle, Bell, Bookmark, Settings,
  Search, Plus, Heart, MessageSquare, Share2, MoreHorizontal,
  Send, Image as ImageIcon, Smile, Menu, X, ArrowLeft,
  UserPlus, Check, Moon, Sun, Shield, Lock, Globe, Camera,
  Edit3, Hash, TrendingUp, SlidersHorizontal, ChevronRight,
  MoreVertical, Trash2, Pin, AtSign
} from "lucide-react";

type Section =
  | "search" | "explore" | "notifications" | "bookmarks"
  | "profile" | "messages" | "communities" | "settings";

const nav = [
  { label: "Home", href: "/home", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Communities", href: "/communities", icon: Users },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
];

const posts = [
  {
    id: 1, name: "Alex Morgan", handle: "@alexmorgan", initials: "AM",
    time: "12 min ago", category: "Technology",
    content: "The future of the internet should be built around people, not algorithms. A better digital world starts with better communities.",
    likes: 248, comments: 36, shares: 18, color: "bg-violet-100 text-violet-700",
  },
  {
    id: 2, name: "Sarah Chen", handle: "@sarahchen", initials: "SC",
    time: "38 min ago", category: "Community",
    content: "Small ideas can create meaningful change. Keep learning, keep building, and never underestimate the power of sharing knowledge.",
    likes: 186, comments: 24, shares: 12, color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 3, name: "Daniel Kim", handle: "@danielkim", initials: "DK",
    time: "1 hour ago", category: "Design",
    content: "Good design is not just about how something looks. It is about making complex things feel simple and human.",
    likes: 124, comments: 19, shares: 9, color: "bg-amber-100 text-amber-700",
  },
];

const people = [
  { name: "Alex Morgan", handle: "@alexmorgan", initials: "AM", detail: "Product designer", color: "bg-violet-100 text-violet-700" },
  { name: "Sarah Chen", handle: "@sarahchen", initials: "SC", detail: "Community builder", color: "bg-emerald-100 text-emerald-700" },
  { name: "Daniel Kim", handle: "@danielkim", initials: "DK", detail: "Software developer", color: "bg-amber-100 text-amber-700" },
  { name: "Maya Patel", handle: "@mayapatel", initials: "MP", detail: "Digital creator", color: "bg-pink-100 text-pink-700" },
];

const communities = [
  { name: "Tech Enthusiasts", tag: "technology", members: "12.4K", initials: "TE", color: "bg-blue-100 text-blue-700", description: "Discuss technology, innovation, and the future." },
  { name: "Creative Minds", tag: "creativity", members: "8.2K", initials: "CM", color: "bg-pink-100 text-pink-700", description: "A place for designers, artists, and creators." },
  { name: "Developers Hub", tag: "development", members: "6.7K", initials: "DH", color: "bg-emerald-100 text-emerald-700", description: "Learn, build, and share with developers." },
];

function Avatar({ initials, color = "bg-neutral-200 text-neutral-700", size = "h-11 w-11" }: { initials: string; color?: string; size?: string }) {
  return <div className={`${size} ${color} flex shrink-0 items-center justify-center rounded-full text-sm font-bold`}>{initials}</div>;
}

function PostCard({ post, saved = false }: { post: typeof posts[number]; saved?: boolean }) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(saved);
  const [menu, setMenu] = useState(false);

  return (
    <article className="border-b border-border px-4 py-5 sm:px-6">
      <div className="flex gap-3">
        <Avatar initials={post.initials} color={post.color} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{post.name} <span className="font-normal text-muted">{post.handle}</span></p>
              <p className="mt-0.5 text-xs text-muted">{post.time} · {post.category}</p>
            </div>
            <div className="relative">
              <button onClick={() => setMenu(!menu)} className="rounded-lg p-2 text-muted hover:bg-surface-hover" aria-label="Post menu"><MoreHorizontal size={19} /></button>
              {menu && <div className="absolute right-0 z-10 w-40 rounded-xl border border-border bg-background p-1 shadow-lg">
                <button onClick={() => setBookmarked(!bookmarked)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-surface-hover"><Bookmark size={15} /> {bookmarked ? "Remove bookmark" : "Save post"}</button>
                <button onClick={() => setMenu(false)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-surface-hover"><Pin size={15} /> Copy link</button>
              </div>}
            </div>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{post.content}</p>
          <div className="mt-4 flex items-center justify-between text-muted">
            <button className="flex items-center gap-2 text-xs hover:text-primary"><MessageSquare size={17} /> {post.comments}</button>
            <button className="flex items-center gap-2 text-xs hover:text-emerald-500"><Share2 size={17} /> {post.shares}</button>
            <button onClick={() => setLiked(!liked)} className={`flex items-center gap-2 text-xs ${liked ? "text-rose-500" : "hover:text-rose-500"}`}><Heart size={17} fill={liked ? "currentColor" : "none"} /> {post.likes + (liked ? 1 : 0)}</button>
            <button onClick={() => setBookmarked(!bookmarked)} className={`text-xs ${bookmarked ? "text-primary" : "hover:text-primary"}`} aria-label="Bookmark"><Bookmark size={17} fill={bookmarked ? "currentColor" : "none"} /></button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Sidebar({ active }: { active: string }) {
  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-5rem)] w-64 shrink-0 flex-col border-r border-border px-4 py-6 lg:flex">
      <Link href="/" className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground">O</div>
        <span className="text-xl font-bold tracking-tight">OpenWindow<span className="text-primary">.</span></span>
      </Link>
      <nav className="space-y-1">
        {nav.map(item => {
          const Icon = item.icon;
          const selected = active === item.label;
          return <Link key={item.href} href={item.href} className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition ${selected ? "bg-primary/10 text-primary" : "text-muted hover:bg-surface-hover hover:text-foreground"}`}>
            <Icon size={20} />{item.label}
          </Link>;
        })}
      </nav>
      <Link href="/home" className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"><Plus size={18} /> Create post</Link>
      <div className="mt-auto flex items-center gap-3 border-t border-border pt-5">
        <Avatar initials="OW" color="bg-primary/10 text-primary" />
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">OpenWindow User</p><p className="text-xs text-muted">@openwindow</p></div>
        <MoreVertical size={18} className="text-muted" />
      </div>
    </aside>
  );
}

function RightPanel() {
  return <aside className="sticky top-20 hidden w-80 shrink-0 space-y-5 py-6 xl:block">
    <div className="rounded-2xl border border-border bg-surface p-5">
      <h3 className="font-bold">Trending topics</h3>
      {["Technology", "OpenSource", "DigitalCommunity", "Innovation"].map((tag, i) => <div key={tag} className="mt-4 flex items-center justify-between"><div><p className="text-sm font-semibold">#{tag}</p><p className="mt-1 text-xs text-muted">{12 - i * 2}.8K posts</p></div><TrendingUp size={16} className="text-muted" /></div>)}
      <Link href="/explore" className="mt-5 inline-block text-xs font-semibold text-primary">Explore more</Link>
    </div>
    <div className="rounded-2xl border border-border bg-surface p-5">
      <h3 className="font-bold">Who to follow</h3>
      {people.slice(0, 3).map(p => <div key={p.handle} className="mt-4 flex items-center gap-3"><Avatar initials={p.initials} color={p.color} size="h-9 w-9" /><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{p.name}</p><p className="text-xs text-muted">{p.handle}</p></div><button className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface-hover">Follow</button></div>)}
    </div>
    <p className="px-2 text-xs leading-6 text-muted">About · Privacy · Terms · Help<br />© 2026 OpenWindow</p>
  </aside>;
}

function Heading({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) {
  return <div className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-6"><div><h1 className="text-xl font-bold">{title}</h1><p className="mt-1 text-xs text-muted">{subtitle}</p></div>{action}</div>;
}

export default function WorkspacePage({ section }: { section: Section }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("For you");
  const [following, setFollowing] = useState<string[]>([]);
  const [joined, setJoined] = useState<string[]>([]);
  const [dark, setDark] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, type: "like", name: "Alex Morgan", text: "liked your post.", time: "5 minutes ago", initials: "AM" },
    { id: 2, type: "follow", name: "Sarah Chen", text: "started following you.", time: "25 minutes ago", initials: "SC" },
    { id: 3, type: "comment", name: "Daniel Kim", text: "commented on your post.", time: "1 hour ago", initials: "DK" },
    { id: 4, type: "mention", name: "Maya Patel", text: "mentioned you in a post.", time: "3 hours ago", initials: "MP" },
  ]);
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState(["Hi! Welcome to OpenWindow.", "Thanks! Glad to be here."]);
  const [settingsTab, setSettingsTab] = useState("Account");

  const titleMap: Record<Section, string> = {
    search: "Search", explore: "Explore", notifications: "Notifications",
    bookmarks: "Bookmarks", profile: "Your profile", messages: "Messages",
    communities: "Communities", settings: "Settings",
  };

  const activeNav = section === "search" ? "Explore" : titleMap[section];
  const filteredPeople = people.filter(p => `${p.name} ${p.handle} ${p.detail}`.toLowerCase().includes(query.toLowerCase()));
  const filteredPosts = posts.filter(p => `${p.name} ${p.content} ${p.category}`.toLowerCase().includes(query.toLowerCase()));

  return <main className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur lg:hidden">
      <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-lg p-2 hover:bg-surface-hover" aria-label="Menu">{mobileMenu ? <X /> : <Menu />}</button>
      <Link href="/" className="text-lg font-bold">OpenWindow<span className="text-primary">.</span></Link>
      <Link href="/notifications" className="rounded-lg p-2 hover:bg-surface-hover"><Bell size={20} /></Link>
    </header>
    {mobileMenu && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setMobileMenu(false)}><div className="h-full w-72 bg-background p-5" onClick={e => e.stopPropagation()}><div className="mb-6 flex justify-between font-bold">OpenWindow<button onClick={() => setMobileMenu(false)}><X /></button></div>{nav.map(n => <Link onClick={() => setMobileMenu(false)} key={n.href} href={n.href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm hover:bg-surface-hover"><n.icon size={19} />{n.label}</Link>)}<Link href="/settings" className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm hover:bg-surface-hover"><Settings size={19} />Settings</Link></div></div>}
    <div className="mx-auto flex max-w-[1440px] lg:px-5">
      <Sidebar active={activeNav} />
      <section className="min-h-[calc(100vh-4rem)] min-w-0 flex-1 border-x border-border lg:max-w-3xl">
        {section === "search" && <>
          <Heading title="Search OpenWindow" subtitle="Find people, posts, and communities." />
          <div className="p-5"><div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4"><Search size={19} className="text-muted" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search anything..." className="w-full bg-transparent py-3 text-sm outline-none" /></div>
            <div className="mt-6 flex gap-5 border-b border-border text-sm">{["Top", "People", "Posts"].map(t => <button key={t} onClick={() => setTab(t)} className={`pb-3 ${tab === t ? "border-b-2 border-primary font-semibold text-primary" : "text-muted"}`}>{t}</button>)}</div>
            {(tab === "Top" || tab === "People") && <div className="space-y-4 py-5">{filteredPeople.map(p => <div key={p.handle} className="flex items-center gap-3"><Avatar initials={p.initials} color={p.color} /><div className="flex-1"><p className="text-sm font-semibold">{p.name}</p><p className="text-xs text-muted">{p.handle} · {p.detail}</p></div><button onClick={() => setFollowing(old => old.includes(p.handle) ? old.filter(x => x !== p.handle) : [...old, p.handle])} className="rounded-full border border-border px-4 py-2 text-xs font-semibold">{following.includes(p.handle) ? "Following" : "Follow"}</button></div>)}</div>}
            {(tab === "Top" || tab === "Posts") && <div className="border-t border-border">{filteredPosts.map(p => <PostCard key={p.id} post={p} />)}</div>}
            {!filteredPeople.length && !filteredPosts.length && <p className="py-12 text-center text-sm text-muted">No results found.</p>}
          </div>
        </>}
        {section === "explore" && <>
          <Heading title="Explore" subtitle="Discover what is happening around OpenWindow." action={<button className="rounded-lg border border-border p-2"><SlidersHorizontal size={18} /></button>} />
          <div className="flex gap-5 border-b border-border px-5 text-sm">{["For you", "Trending", "People", "Communities"].map(t => <button key={t} onClick={() => setTab(t)} className={`py-4 ${tab === t ? "border-b-2 border-primary font-semibold text-primary" : "text-muted"}`}>{t}</button>)}</div>
          {tab === "People" ? people.map(p => <div key={p.handle} className="flex items-center gap-3 border-b border-border px-5 py-4"><Avatar initials={p.initials} color={p.color} /><div className="flex-1"><p className="text-sm font-semibold">{p.name}</p><p className="text-xs text-muted">{p.detail}</p></div><button onClick={() => setFollowing(old => old.includes(p.handle) ? old.filter(x => x !== p.handle) : [...old, p.handle])} className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">{following.includes(p.handle) ? "Following" : "Follow"}</button></div>) : tab === "Communities" ? communities.map(c => <div key={c.tag} className="border-b border-border px-5 py-5"><p className="font-semibold">{c.name}</p><p className="mt-1 text-xs text-muted">{c.members} members</p><p className="mt-2 text-sm">{c.description}</p><Link href="/communities" className="mt-3 inline-block text-xs font-semibold text-primary">View community</Link></div>) : <><div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3">{["Technology", "Photography", "Design", "Education", "Science", "Lifestyle"].map((t, i) => <button key={t} onClick={() => setQuery(t)} className={`rounded-2xl p-5 text-left ${["bg-blue-100 text-blue-900", "bg-pink-100 text-pink-900", "bg-amber-100 text-amber-900"][i % 3]}`}><Hash size={18} /><p className="mt-5 font-bold">{t}</p><p className="mt-1 text-xs opacity-70">Explore topic</p></button>)}</div>{posts.map(p => <PostCard key={p.id} post={p} />)}</>}
        </>}
        {section === "notifications" && <>
          <Heading title="Notifications" subtitle="Stay updated with your activity." action={<button onClick={() => setNotifications([])} className="text-xs font-semibold text-primary">Clear all</button>} />
          <div className="flex gap-5 border-b border-border px-5 text-sm">{["All", "Mentions", "Follows"].map(t => <button key={t} onClick={() => setTab(t)} className={`py-4 ${tab === t ? "border-b-2 border-primary font-semibold text-primary" : "text-muted"}`}>{t}</button>)}</div>
          {notifications.filter(n => tab === "All" || (tab === "Follows" ? n.type === "follow" : n.type === "mention")).map(n => <div key={n.id} className="flex gap-3 border-b border-border px-5 py-5"><Avatar initials={n.initials} /><div className="flex-1"><p className="text-sm"><b>{n.name}</b> {n.text}</p><p className="mt-1 text-xs text-muted">{n.time}</p></div><span className="h-2 w-2 rounded-full bg-primary" /></div>)}
          {!notifications.length && <p className="py-16 text-center text-sm text-muted">You are all caught up.</p>}
        </>}
        {section === "bookmarks" && <>
          <Heading title="Bookmarks" subtitle="Posts you have saved for later." />
          {posts.slice(0, 2).map(p => <PostCard key={p.id} post={p} saved />)}
        </>}
        {section === "profile" && <>
          <Heading title="Your profile" subtitle="Manage how people see you." action={<button className="rounded-xl border border-border px-3 py-2 text-xs font-semibold"><Edit3 size={14} className="mr-1 inline" /> Edit profile</button>} />
          <div className="h-36 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 sm:h-48" />
          <div className="px-5 pb-5"><div className="-mt-12 flex items-end justify-between"><Avatar initials="OW" color="bg-primary/10 text-primary ring-4 ring-background" size="h-24 w-24 text-2xl" /><button className="mt-14 rounded-xl border border-border px-4 py-2 text-xs font-semibold">Edit profile</button></div><h2 className="mt-4 text-xl font-bold">OpenWindow User</h2><p className="text-sm text-muted">@openwindow</p><p className="mt-3 text-sm leading-6">Welcome to my OpenWindow profile. Connecting, learning, and sharing ideas.</p><div className="mt-4 flex gap-5 text-sm"><span><b>24</b> <span className="text-muted">Following</span></span><span><b>128</b> <span className="text-muted">Followers</span></span></div><div className="mt-6 flex gap-6 border-b border-border text-sm"><button className="border-b-2 border-primary pb-3 font-semibold text-primary">Posts</button><button className="pb-3 text-muted">Replies</button><button className="pb-3 text-muted">Media</button><button className="pb-3 text-muted">Likes</button></div></div>
          {posts.map(p => <PostCard key={p.id} post={p} />)}
        </>}
        {section === "messages" && <>
          <Heading title="Messages" subtitle="Your private conversations." action={<button className="rounded-lg border border-border p-2"><Edit3 size={17} /></button>} />
          <div className="grid min-h-[650px] md:grid-cols-[230px_1fr]">
            <div className="border-r border-border"><div className="border-b border-border p-3"><div className="flex items-center gap-2 rounded-lg bg-surface px-3"><Search size={15} className="text-muted" /><input placeholder="Search messages" className="w-full bg-transparent py-2 text-xs outline-none" /></div></div>{people.slice(0, 3).map((p, i) => <button key={p.handle} className={`flex w-full items-center gap-3 border-b border-border px-3 py-4 text-left ${i === 0 ? "bg-surface" : ""}`}><Avatar initials={p.initials} color={p.color} size="h-9 w-9" /><div className="min-w-0"><p className="text-xs font-semibold">{p.name}</p><p className="truncate text-[11px] text-muted">{i === 0 ? "Thanks! Glad to be here." : "Tap to open conversation"}</p></div></button>)}</div>
            <div className="flex min-h-[600px] flex-col"><div className="flex items-center gap-3 border-b border-border p-4"><Avatar initials="AM" color="bg-violet-100 text-violet-700" size="h-9 w-9" /><div><p className="text-sm font-semibold">Alex Morgan</p><p className="text-xs text-muted">Active recently</p></div></div><div className="flex-1 space-y-3 p-4">{messages.map((m, i) => <div key={i} className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${i % 2 ? "ml-auto bg-primary text-primary-foreground" : "bg-surface"}`}>{m}</div>)}</div><form onSubmit={e => { e.preventDefault(); if (messageText.trim()) { setMessages(old => [...old, messageText.trim()]); setMessageText(""); } }} className="flex gap-2 border-t border-border p-3"><input value={messageText} onChange={e => setMessageText(e.target.value)} placeholder="Write a message..." className="min-w-0 flex-1 rounded-xl bg-surface px-4 py-3 text-sm outline-none" /><button className="rounded-xl bg-primary px-4 text-primary-foreground"><Send size={18} /></button></form></div>
          </div>
        </>}
        {section === "communities" && <>
          <Heading title="Communities" subtitle="Find your people. Share what matters." action={<button className="rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"><Plus size={14} className="mr-1 inline" /> Create</button>} />
          <div className="p-5"><div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4"><Search size={17} className="text-muted" /><input placeholder="Find communities..." className="w-full bg-transparent py-3 text-sm outline-none" /></div><h2 className="mb-4 mt-7 font-bold">Discover communities</h2>{communities.map(c => <div key={c.tag} className="mb-4 rounded-2xl border border-border p-4"><div className="flex items-center gap-3"><Avatar initials={c.initials} color={c.color} size="h-12 w-12" /><div className="flex-1"><h3 className="text-sm font-bold">{c.name}</h3><p className="mt-1 text-xs text-muted">{c.members} members · #{c.tag}</p></div><button onClick={() => setJoined(old => old.includes(c.tag) ? old.filter(x => x !== c.tag) : [...old, c.tag])} className={`rounded-full px-4 py-2 text-xs font-semibold ${joined.includes(c.tag) ? "border border-border" : "bg-primary text-primary-foreground"}`}>{joined.includes(c.tag) ? <><Check size={13} className="mr-1 inline" /> Joined</> : "Join"}</button></div><p className="mt-3 text-sm text-muted">{c.description}</p></div>)}</div>
        </>}
        {section === "settings" && <>
          <Heading title="Settings" subtitle="Control your OpenWindow experience." />
          <div className="grid min-h-[600px] sm:grid-cols-[180px_1fr]"><nav className="border-b border-border p-3 sm:border-b-0 sm:border-r">{["Account", "Privacy", "Security", "Appearance", "Notifications"].map(t => <button key={t} onClick={() => setSettingsTab(t)} className={`block w-full rounded-lg px-3 py-3 text-left text-sm ${settingsTab === t ? "bg-primary/10 font-semibold text-primary" : "text-muted hover:bg-surface-hover"}`}>{t}</button>)}</nav><div className="p-5"><h2 className="text-lg font-bold">{settingsTab}</h2><p className="mt-1 text-sm text-muted">Manage your {settingsTab.toLowerCase()} preferences.</p>
            {settingsTab === "Account" && <div className="mt-6 space-y-4">{[["Full name", "OpenWindow User"], ["Username", "openwindow"], ["Email address", "user@example.com"]].map(([l, v]) => <label key={l} className="block"><span className="mb-2 block text-xs font-semibold">{l}</span><input defaultValue={v} className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" /></label>)}<button className="rounded-xl bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Save changes</button></div>}
            {settingsTab === "Privacy" && <div className="mt-6 space-y-5">{[["Private account", "Only approved followers can see your posts."], ["Activity status", "Show when you are active."], ["Discoverability", "Allow people to find you by email."]].map(([l, d]) => <label key={l} className="flex items-center justify-between gap-4"><div><p className="text-sm font-semibold">{l}</p><p className="mt-1 text-xs text-muted">{d}</p></div><input type="checkbox" className="h-5 w-5 accent-blue-600" /></label>)}</div>}
            {settingsTab === "Security" && <div className="mt-6 space-y-4"><label className="block text-xs font-semibold">Current password<input type="password" className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3" /></label><label className="block text-xs font-semibold">New password<input type="password" className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3" /></label><button className="rounded-xl bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Update password</button><p className="text-xs text-muted">Two-factor authentication will be available after backend integration.</p></div>}
            {settingsTab === "Appearance" && <div className="mt-6"><p className="mb-4 text-sm">Choose your preferred appearance.</p><div className="flex gap-3"><button onClick={() => { setDark(false); document.documentElement.classList.remove("dark"); }} className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm"><Sun size={17} /> Light</button><button onClick={() => { setDark(true); document.documentElement.classList.add("dark"); }} className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm"><Moon size={17} /> Dark</button></div></div>}
            {settingsTab === "Notifications" && <div className="mt-6 space-y-5">{["Likes and reactions", "Comments", "New followers", "Messages", "Community updates"].map(t => <label key={t} className="flex items-center justify-between text-sm">{t}<input type="checkbox" defaultChecked className="h-5 w-5 accent-blue-600" /></label>)}</div>}
          </div></div>
        </>}
      </section>
      <RightPanel />
    </div>
    <nav className="fixed bottom-0 z-20 flex w-full justify-around border-t border-border bg-background/95 px-2 py-2 backdrop-blur lg:hidden">{nav.map(n => <Link key={n.href} href={n.href} className={`rounded-xl p-2 ${activeNav === n.label ? "text-primary" : "text-muted"}`}><n.icon size={21} /></Link>)}</nav>
  </main>;
}
