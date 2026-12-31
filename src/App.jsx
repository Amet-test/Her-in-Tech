import React, { useState, useMemo } from 'react';
import brandLogo from './assets/her-in-tech-logo.png';

/**
 * HER IN TECH — Interactive React/JSX Demo
 * Features:
 * - Unified background & Navy/Gold branding across all pages (Hub, Creator Studio, Admin)
 * - Consistent posting style (cards, gradients, metadata, engagement bar)
 * - Reactive state for live views, likes, comments, post creation, approval & moderation
 * - Fully responsive layout (mobile, tablet, desktop)
 */

const BRAND_BG = 'bg-[#F1F3F7] text-[#17264B]';

const CATEGORIES = [
  'All',
  'Infrastructure',
  'Coding',
  'Social',
  'Research',
  'AI & ML',
  'Leadership',
  'Spotlights',
];

const COVER_STYLES = {
  Infrastructure: 'from-[#101F49] via-[#1B376A] to-[#526C91]',
  Coding: 'from-[#101F49] via-[#263F70] to-[#657B9D]',
  Social: 'from-[#14264F] via-[#344A70] to-[#A88749]',
  Research: 'from-[#17243F] via-[#263B5B] to-[#687D98]',
  'AI & ML': 'from-[#101F49] via-[#254B78] to-[#687F9D]',
  Leadership: 'from-[#17243F] via-[#34445D] to-[#A88749]',
  Spotlights: 'from-[#17243F] via-[#80663A] to-[#A88749]',
};

const INITIAL_EVENTS = [
  {
    id: 201,
    title: 'Women in Infrastructure: Cloud, Servers & Zero-Trust Lab',
    date: 'Jan 18, 2027',
    time: '2:00 PM – 5:00 PM EAT',
    location: 'Addis Ababa Tech Hub & Online',
    category: 'Infrastructure',
    rsvps: 64,
    joined: false,
    description:
      'Hands-on networking, server hardening, and database reliability workshop led by senior engineers.',
  },
  {
    id: 202,
    title: 'HER IN TECH Coding & Open-Source Build Night',
    date: 'Jan 25, 2027',
    time: '5:30 PM – 8:00 PM EAT',
    location: 'Virtual (Live Demo Room)',
    category: 'Coding',
    rsvps: 92,
    joined: false,
    description:
      'Pair-program with fellow members, ship portfolio features, and get live code reviews.',
  },
  {
    id: 203,
    title: 'Research Showcase: Making Women in Tech Visible & Heard',
    date: 'Feb 06, 2027',
    time: '10:00 AM – 1:00 PM EAT',
    location: 'Hybrid — Innovation Center',
    category: 'Research',
    rsvps: 48,
    joined: false,
    description:
      'Lightning talks sharing local tech research, AI ethics, and social impact initiatives.',
  },
];

const INITIAL_POSTS = [
  {
    id: 1,
    title: 'Breaking Into AI Engineering Without a PhD',
    category: 'AI & ML',
    author: 'Hana Mekonnen',
    date: 'Dec 26, 2026',
    readTime: '5 min read',
    status: 'published',
    excerpt:
      'A practical roadmap covering Python fundamentals, open-source LLM APIs, and portfolio projects that actually get noticed.',
    content: `You do not need a research degree to build impactful AI products today. Most engineering teams are looking for builders who can combine solid software fundamentals with modern model APIs, evaluation workflows, and thoughtful UX.\n\nStart by shipping one small, end-to-end project every two weeks: a document Q&A helper, an automated study planner, or a workflow summarizer. Document your tradeoffs clearly in a short README.\n\nFinally, share what you learn publicly in communities like HER IN TECH. Teaching reinforces your understanding and opens doors to collaborations and mentorship.`,
    views: 1248,
    likes: 94,
    likedByMe: false,
    comments: [
      {
        id: 101,
        author: 'Bethlehem A.',
        text: 'This roadmap took so much pressure off my learning plan. Thank you Hana!',
        date: '2 days ago',
      },
      {
        id: 102,
        author: 'Saron T.',
        text: 'Shipping small end-to-end projects really is the best advice.',
        date: '1 day ago',
      },
    ],
  },
  {
    id: 2,
    title: 'Zero-Trust Networking, Servers & Database Basics',
    category: 'Infrastructure',
    author: 'Lidia Kebede',
    date: 'Dec 24, 2026',
    readTime: '4 min read',
    status: 'published',
    excerpt:
      'Core infrastructure principles covering networking, cybersecurity, server hardening, and database access for modern teams.',
    content: `Distributed teams work across home Wi-Fi, cafes, and cloud regions. Assuming everything inside a VPN is safe creates unnecessary blast radius.\n\nStart with strong MFA, short-lived credentials, least-privilege database roles, and automated server patching. Clear observability makes troubleshooting faster while protecting critical services.`,
    views: 876,
    likes: 67,
    likedByMe: false,
    comments: [
      {
        id: 103,
        author: 'Marta G.',
        text: 'Short-lived credentials changed how our team handles staging access.',
        date: '1 day ago',
      },
    ],
  },
  {
    id: 3,
    title: 'From Junior Dev to Tech Lead: Lessons From Year Three',
    category: 'Leadership',
    author: 'Eden Girma',
    date: 'Dec 21, 2026',
    readTime: '6 min read',
    status: 'published',
    excerpt:
      'Communication, mentorship, and knowing when to say no are just as important as writing clean code.',
    content: `Transitioning into technical leadership surprised me because the hardest challenges were rarely syntax or architecture—they were clarity, alignment, and helping teammates unblock themselves.\n\nKeep a weekly brag document of your impact, ask for feedback early, and never underestimate the power of writing clear documentation before starting a big sprint.`,
    views: 1540,
    likes: 128,
    likedByMe: false,
    comments: [
      {
        id: 104,
        author: 'Rahel K.',
        text: 'Starting my brag doc today! Great read.',
        date: '3 days ago',
      },
    ],
  },
  {
    id: 4,
    title: 'Community Spotlight: How Our Weekend Hackathon Sparked 5 Startups',
    category: 'Spotlights',
    author: 'Nardos Fekadu',
    date: 'Dec 27, 2026',
    readTime: '3 min read',
    status: 'pending',
    excerpt:
      'A recap of the energy, late-night debugging, and incredible demos from our latest HER IN TECH build weekend.',
    content: `Over 80 women in tech came together to build solutions for education, local commerce, and personal productivity. This post is currently pending admin approval before going live on the public feed.`,
    views: 12,
    likes: 3,
    likedByMe: false,
    comments: [],
  },
];

// Unified Post Card component used consistently across views
function PostCard({ post, onOpen, onToggleLike, showStatus = false }) {
  const gradient = COVER_STYLES[post.category] || COVER_STYLES['AI & ML'];

  return (
    <article
      onClick={() => onOpen(post.id)}
      className="group rounded-3xl bg-white border border-[#D8DEE9] hover:border-[#A88749]/70 shadow-md hover:shadow-lg transition-all cursor-pointer overflow-hidden flex flex-col"
    >
      <div
        className={`h-36 bg-gradient-to-br ${gradient} p-5 flex flex-col justify-between relative border-b border-amber-400/20`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur text-amber-200 border border-amber-300/30 text-[11px] font-semibold">
            {post.category}
          </span>
          {showStatus && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                post.status === 'published'
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                  : post.status === 'hidden'
                  ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                  : 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
              }`}
            >
              {post.status}
            </span>
          )}
        </div>
        <span className="text-blue-100/85 text-xs font-medium">{post.readTime}</span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <h3 className="font-bold text-lg text-[#17264B] group-hover:text-[#98763D] transition-colors leading-snug">
            {post.title}
          </h3>
          <p className="text-sm text-[#53627B] line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        <div className="pt-4 border-t border-[#E3E7EE] flex items-center justify-between gap-2 text-xs text-[#65728A]">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 font-bold flex items-center justify-center text-[11px] shrink-0">
              {post.author.charAt(0).toUpperCase()}
            </div>
            <span className="font-medium text-[#17264B] truncate">{post.author}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span title="Views">👁️ {post.views.toLocaleString()}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleLike(post.id);
              }}
              className={`px-2 py-0.5 rounded-lg border transition ${
                post.likedByMe
                  ? 'bg-amber-400/20 border-amber-300/50 text-amber-200'
                  : 'bg-white/5 border-white/10 text-blue-100 hover:border-amber-300/40'
              }`}
              title="Like post"
            >
              {post.likedByMe ? '💛' : '🤍'} {post.likes}
            </button>
            <span title="Comments">💬 {post.comments.length}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' | 'events' | 'create' | 'admin'
  // User access state: 'guest' (viewer) | 'member' (can write posts) | 'admin' (sees Admin Dashboard)
  const [userType, setUserType] = useState('guest');
  const [memberName, setMemberName] = useState('');
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [activePostId, setActivePostId] = useState(null);
  const [adminFilter, setAdminFilter] = useState('all');
  const [toast, setToast] = useState(null);
  const [rulesAccepted, setRulesAccepted] = useState(false);

  // Creator form state (shared unified posting format)
  const [formState, setFormState] = useState({
    title: '',
    category: 'Infrastructure',
    author: 'Selam Tesfaye',
    readTime: '4 min read',
    excerpt: '',
    content: '',
  });

  // Comment form state
  const [commentAuthor, setCommentAuthor] = useState('Guest Viewer');
  const [commentText, setCommentText] = useState('');

  const notify = (message, tone = 'gold') => {
    setToast({ message, tone });
    window.clearTimeout(window.__hitToastTimer);
    window.__hitToastTimer = window.setTimeout(() => setToast(null), 2800);
  };

  const pendingCount = useMemo(
    () => posts.filter((p) => p.status === 'pending').length,
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      if (p.status !== 'published') return false;
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, activeCategory, searchQuery]);

  const activePost = useMemo(
    () => posts.find((p) => p.id === activePostId) || null,
    [posts, activePostId]
  );

  const analytics = useMemo(() => {
    const totalViews = posts.reduce((acc, p) => acc + p.views, 0);
    const totalLikes = posts.reduce((acc, p) => acc + p.likes, 0);
    const totalComments = posts.reduce((acc, p) => acc + p.comments.length, 0);
    return { totalViews, totalLikes, totalComments };
  }, [posts]);

  const allComments = useMemo(
    () =>
      posts.flatMap((p) =>
        p.comments.map((c) => ({ ...c, postId: p.id, postTitle: p.title }))
      ),
    [posts]
  );

  const openPost = (id) => {
    setActivePostId(id);
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, views: p.views + 1 } : p))
    );
  };

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextLiked = !p.likedByMe;
        return {
          ...p,
          likedByMe: nextLiked,
          likes: Math.max(0, p.likes + (nextLiked ? 1 : -1)),
        };
      })
    );
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (userType === 'guest') {
      setShowMemberModal(true);
      notify('Please become a member to write and publish posts.', 'warn');
      return;
    }
    if (!rulesAccepted) {
      notify('Please agree to the community rules & regulations first.', 'warn');
      return;
    }
    if (!formState.title.trim() || !formState.excerpt.trim() || !formState.content.trim()) {
      notify('Please complete all required post fields.', 'warn');
      return;
    }

    const newPost = {
      id: Date.now(),
      title: formState.title.trim(),
      category: formState.category,
      author: formState.author.trim() || memberName || 'Community Member',
      date: 'Just now',
      readTime: formState.readTime.trim() || '4 min read',
      status: userType === 'admin' ? 'published' : 'pending',
      excerpt: formState.excerpt.trim(),
      content: formState.content.trim(),
      views: 1,
      likes: 0,
      likedByMe: false,
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);
    setFormState((prev) => ({
      ...prev,
      title: '',
      excerpt: '',
      content: '',
    }));
    setRulesAccepted(false);

    if (newPost.status === 'published') {
      notify('Post published live with unified HER IN TECH styling.');
      setActiveTab('feed');
    } else {
      notify('Post submitted for Admin review. Thank you for following our guidelines!', 'warn');
      setActiveTab('feed');
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!activePost || !commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: commentAuthor.trim() || 'Guest Viewer',
      text: commentText.trim(),
      date: 'Just now',
    };

    setPosts((prev) =>
      prev.map((p) =>
        p.id === activePost.id ? { ...p, comments: [newComment, ...p.comments] } : p
      )
    );
    setCommentText('');
    notify('Comment added.');
  };

  const approvePost = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'published' } : p))
    );
    notify('Post approved and live.');
  };

  const toggleHidePost = (id) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextStatus = p.status === 'hidden' ? 'published' : 'hidden';
        return { ...p, status: nextStatus };
      })
    );
    notify('Post visibility updated by Admin.', 'warn');
  };

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    if (activePostId === id) setActivePostId(null);
    notify('Post removed.', 'warn');
  };

  const toggleEventRsvp = (id) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        const nextJoined = !ev.joined;
        return { ...ev, joined: nextJoined, rsvps: ev.rsvps + (nextJoined ? 1 : -1) };
      })
    );
    notify('Event RSVP updated.');
  };

  const handleBecomeMember = (e) => {
    e.preventDefault();
    const cleaned = memberName.trim() || 'Community Member';
    setMemberName(cleaned);
    setFormState((prev) => ({ ...prev, author: cleaned }));
    setUserType('member');
    setShowMemberModal(false);
    setLoginEmail('');
    notify(`Welcome, ${cleaned}! You are now logged in to HER IN TECH.`);
  };

  const deleteComment = (postId, commentId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, comments: p.comments.filter((c) => c.id !== commentId) }
          : p
      )
    );
    notify('Comment removed.', 'warn');
  };

  const copyShare = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
      notify('Share link copied.');
    } catch {
      notify('Link ready to share.');
    }
  };

  return (
    <div className={`app-shell min-h-screen flex flex-col ${BRAND_BG}`}>
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-2xl bg-[#060F2F] border border-amber-400/60 text-amber-200 text-xs font-semibold shadow-2xl">
          {toast.message}
        </div>
      )}

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#060F2F]/90 backdrop-blur-md border-b border-amber-400/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('feed')}
            className="flex items-center gap-3 text-left group"
          >
            <img src={brandLogo} alt="HER IN TECH logo" className="w-11 h-11 rounded-full object-cover border border-[#A88749] shadow-sm group-hover:scale-105 transition-transform" />
            <div>
              <div className="font-extrabold text-base sm:text-lg tracking-tight text-white leading-none">
                HER <span className="text-xs text-amber-200/80 uppercase">in</span>{' '}
                <span className="text-amber-400">TECH</span>
              </div>
              <div className="hidden sm:block text-[10px] font-semibold tracking-wider uppercase text-amber-300/80 mt-0.5">
                Dream • Build • Lead
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-amber-400/20">
            {[
              { id: 'feed', label: 'Home' },
              { id: 'events', label: 'Events' },
              { id: 'create', label: '+ Write Post' },
              ...(userType === 'admin'
                ? [{ id: 'admin', label: 'Admin Dashboard', badge: pendingCount }]
                : []),
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition flex items-center gap-1.5 ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-amber-500 to-amber-300 text-[#060F2F] shadow'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Login / Authenticated User Status */}
          <div className="flex items-center gap-2">
            {userType === 'guest' && (
              <button
                type="button"
                onClick={() => setShowMemberModal(true)}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-300 text-[#060F2F] text-xs font-bold shadow hover:opacity-95 transition"
              >
                Login
              </button>
            )}
            {userType === 'member' && (
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-xs font-semibold">
                  {memberName || 'Member'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUserType('guest');
                    notify('Logged out.');
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] text-blue-100 font-semibold transition"
                >
                  Logout
                </button>
              </div>
            )}
            {userType === 'admin' && (
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/50 text-amber-200 text-xs font-bold">
                  Admin: {memberName || 'Active'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUserType('guest');
                    if (activeTab === 'admin') setActiveTab('feed');
                    notify('Logged out of Admin view.');
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] text-blue-100 font-semibold transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex border-t border-white/10 px-2 py-1.5 gap-1 bg-[#060F2F]">
          {[
            { id: 'feed', label: 'Home' },
            { id: 'events', label: 'Events' },
            { id: 'create', label: '+ Write' },
            ...(userType === 'admin'
              ? [{ id: 'admin', label: `Admin${pendingCount ? ` (${pendingCount})` : ''}` }]
              : []),
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === item.id
                  ? 'bg-amber-400 text-[#060F2F]'
                  : 'text-blue-100 hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Shared Hero Banner Across Pages */}
        <section className="hero-tech relative overflow-hidden rounded-3xl bg-[#F7F8FA] border border-[#D7DDE7] p-6 sm:p-8 shadow-md">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#80663A] via-[#B79A62] to-[#80663A]" />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-amber-300/35 text-amber-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Accept Her. Challenge Her. Expect Her.
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10234F]">
                {activeTab === 'feed' && 'HER IN TECH Knowledge Hub'}
                {activeTab === 'events' && 'HER IN TECH Community Events'}
                {activeTab === 'create' && 'HER IN TECH Creator Studio'}
                {activeTab === 'admin' && 'HER IN TECH Admin Console'}
              </h1>
              <p className="text-sm sm:text-base text-[#334665]">
                Connecting our tech hub to make women visible and heard across Infrastructure, Coding, Social impact, and Research.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTab('create')}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-300 text-[#060F2F] font-bold text-sm shadow hover:opacity-95 transition"
              >
                + Create Post
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('events')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-amber-300/35 text-white font-semibold text-sm transition"
              >
                Explore Events
              </button>
            </div>
          </div>
        </section>

        {/* VIEW 1: KNOWLEDGE HUB */}
        {activeTab === 'feed' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                      activeCategory === cat
                        ? 'bg-amber-400 text-[#060F2F] shadow'
                        : 'bg-white/5 text-blue-100 border border-white/15 hover:border-amber-300/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts or authors..."
                className="w-full sm:w-72 px-4 py-2 rounded-xl bg-[#0B1B52]/90 border border-amber-400/30 text-sm text-white placeholder:text-blue-200/50 focus:outline-none focus:border-amber-300"
              />
            </div>

            {filteredPosts.length === 0 ? (
              <div className="rounded-3xl bg-[#0B1B52]/80 border border-amber-400/25 p-12 text-center space-y-2">
                <p className="text-lg font-bold text-white">No matching posts found</p>
                <p className="text-sm text-blue-200/75">
                  Try clearing your filter or publish a new post in Creator Studio.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onOpen={openPost}
                    onToggleLike={toggleLike}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* VIEW 1B: EVENTS */}
        {activeTab === 'events' && (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((ev) => (
              <article
                key={ev.id}
                className="rounded-3xl bg-[#0B1B52]/90 border border-amber-400/25 p-6 flex flex-col justify-between gap-5 shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-semibold">
                      {ev.category}
                    </span>
                    <span className="text-xs text-blue-200/80">{ev.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white leading-snug">{ev.title}</h3>
                  <p className="text-sm text-blue-100/80 leading-relaxed">{ev.description}</p>
                  <div className="text-xs text-blue-200/75 space-y-1 pt-2 border-t border-white/10">
                    <div>🕒 {ev.time}</div>
                    <div>📍 {ev.location}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2">
                  <span className="text-xs text-amber-200 font-semibold">
                    {ev.rsvps} attending
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleEventRsvp(ev.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                      ev.joined
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                        : 'bg-gradient-to-r from-amber-500 to-amber-300 text-[#060F2F]'
                    }`}
                  >
                    {ev.joined ? 'RSVP Confirmed' : 'Join Event'}
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* VIEW 2: CREATOR STUDIO */}
        {activeTab === 'create' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleCreatePost}
              className="lg:col-span-7 rounded-3xl bg-[#0B1B52]/90 border border-amber-400/30 p-6 sm:p-8 space-y-5 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Compose New Post</h2>
                  <p className="text-xs text-blue-200/75">
                    Uses the exact same card & reader format across the platform.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/15 text-amber-300 border border-amber-300/35">
                  {userType === 'admin'
                    ? 'Admin (Auto-Approved)'
                    : userType === 'member'
                    ? 'Member Submission'
                    : 'Members Only'}
                </span>
              </div>

              {userType === 'guest' && (
                <div className="rounded-2xl bg-amber-500/10 border border-amber-300/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-amber-100">
                    Become a <strong>HER IN TECH</strong> member to write posts and share your voice.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowMemberModal(true)}
                    className="px-4 py-2 rounded-xl bg-amber-400 text-[#060F2F] text-xs font-bold shrink-0"
                  >
                    Become Member
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200/90 mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  placeholder="e.g., Securing Cloud APIs for Community Apps"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200/90 mb-1.5">
                    Category
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200/90 mb-1.5">
                    Author *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.author}
                    onChange={(e) => setFormState({ ...formState, author: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200/90 mb-1.5">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={formState.readTime}
                    onChange={(e) => setFormState({ ...formState, readTime: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200/90 mb-1.5">
                  Excerpt *
                </label>
                <input
                  type="text"
                  required
                  value={formState.excerpt}
                  onChange={(e) => setFormState({ ...formState, excerpt: e.target.value })}
                  placeholder="Short summary displayed on the feed card..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200/90 mb-1.5">
                  Content *
                </label>
                <textarea
                  rows={7}
                  required
                  value={formState.content}
                  onChange={(e) => setFormState({ ...formState, content: e.target.value })}
                  placeholder="Write your article paragraphs (separate paragraphs with a blank line)..."
                  className="w-full px-4 py-3 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white leading-relaxed focus:outline-none focus:border-amber-300"
                />
              </div>

              <label className="flex items-start gap-2.5 rounded-2xl bg-[#060F2F]/80 border border-white/10 p-3.5 text-xs text-blue-100/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesAccepted}
                  onChange={(e) => setRulesAccepted(e.target.checked)}
                  className="mt-0.5 accent-amber-400"
                />
                <span>
                  I agree to follow <strong>HER IN TECH</strong> rules & regulations: respect others, share constructive content, and no harassment. I understand Admins may <strong>hide or remove</strong> posts that violate these rules.
                </span>
              </label>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('feed')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 text-blue-100 text-sm font-semibold hover:bg-white/15 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-300 text-[#060F2F] text-sm font-bold shadow hover:opacity-95 transition"
                >
                  {userType === 'admin' ? 'Publish Live' : 'Submit for Review'}
                </button>
              </div>
            </form>

            {/* Live Card Preview using identical PostCard style */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Live Post Preview
              </div>
              <PostCard
                post={{
                  id: 'preview',
                  title: formState.title || 'Your Post Title Appears Here',
                  category: formState.category,
                  author: formState.author || 'Author Name',
                  readTime: formState.readTime || '4 min read',
                  status: userType === 'admin' ? 'published' : 'pending',
                  excerpt:
                    formState.excerpt ||
                    'A concise summary of your insights, tutorial, or community highlight.',
                  views: 1,
                  likes: 0,
                  likedByMe: false,
                  comments: [],
                }}
                onOpen={() => {}}
                onToggleLike={() => {}}
                showStatus
              />
            </div>
          </section>
        )}

        {/* VIEW 3: ADMIN DASHBOARD (Visible to Admin Only) */}
        {activeTab === 'admin' && userType === 'admin' && (
          <section className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Views', value: analytics.totalViews.toLocaleString(), sub: 'Live tracking' },
                { label: 'Total Likes', value: analytics.totalLikes.toLocaleString(), sub: `${posts.length} total posts` },
                { label: 'Comments', value: analytics.totalComments, sub: 'Community replies' },
                { label: 'Pending Review', value: pendingCount, sub: pendingCount ? 'Action needed' : 'Queue clear' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-3xl bg-[#0B1B52]/90 border border-amber-400/30 p-5 shadow-lg"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                    {kpi.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {kpi.value}
                  </p>
                  <p className="text-xs text-blue-200/70 mt-1">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* Posts Table */}
            <div className="rounded-3xl bg-[#0B1B52]/90 border border-amber-400/30 overflow-hidden shadow-xl">
              <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">Post Management</h2>
                  <p className="text-xs text-blue-200/75">
                    Approve submissions, inspect engagement, or remove posts.
                  </p>
                </div>
                <select
                  value={adminFilter}
                  onChange={(e) => setAdminFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-[#060F2F] border border-amber-400/30 text-xs font-semibold text-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="published">Published</option>
                  <option value="pending">Pending</option>
                  <option value="hidden">Hidden</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#060F2F]/80 text-[11px] uppercase tracking-wider text-amber-200/80 border-b border-white/10">
                      <th className="px-5 py-3">Post</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Views</th>
                      <th className="px-4 py-3">Likes</th>
                      <th className="px-4 py-3">Comments</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {posts
                      .filter((p) => adminFilter === 'all' || p.status === adminFilter)
                      .map((p) => (
                        <tr key={p.id} className="hover:bg-white/5 transition">
                          <td className="px-5 py-3.5">
                            <div className="font-semibold text-white">{p.title}</div>
                            <div className="text-xs text-blue-200/70">
                              {p.author} • {p.category}
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                p.status === 'published'
                                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                                  : p.status === 'hidden'
                                  ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                                  : 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                              }`}
                            >
                              {p.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-blue-100">{p.views.toLocaleString()}</td>
                          <td className="px-4 py-3.5 text-blue-100">{p.likes}</td>
                          <td className="px-4 py-3.5 text-blue-100">{p.comments.length}</td>
                          <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                            {p.status === 'pending' ? (
                              <button
                                type="button"
                                onClick={() => approvePost(p.id)}
                                className="px-2.5 py-1 rounded-lg bg-amber-400 text-[#060F2F] text-xs font-bold hover:bg-amber-300"
                              >
                                Approve
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => openPost(p.id)}
                                className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20"
                              >
                                Open
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleHidePost(p.id)}
                              className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-200 border border-amber-400/30 text-xs font-semibold hover:bg-amber-500/30"
                            >
                              {p.status === 'hidden' ? 'Unhide' : 'Hide'}
                            </button>
                            <button
                              type="button"
                              onClick={() => deletePost(p.id)}
                              className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-200 border border-rose-400/30 text-xs font-semibold hover:bg-rose-500/30"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Comment Moderation */}
            <div className="rounded-3xl bg-[#0B1B52]/90 border border-amber-400/30 overflow-hidden shadow-xl">
              <div className="p-5 sm:p-6 border-b border-white/10">
                <h2 className="text-lg font-bold text-white">Comment Moderation</h2>
                <p className="text-xs text-blue-200/75">
                  Review and remove viewer comments across all posts.
                </p>
              </div>
              <div className="divide-y divide-white/10">
                {allComments.length === 0 ? (
                  <p className="p-6 text-sm text-blue-200/70 italic">No comments to moderate.</p>
                ) : (
                  allComments.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm text-white">
                          <span className="font-bold text-amber-300">{c.author}:</span> &ldquo;{c.text}&rdquo;
                        </p>
                        <p className="text-xs text-blue-200/70">
                          on {c.postTitle} • {c.date}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteComment(c.postId, c.id)}
                        className="self-start sm:self-auto px-3 py-1 rounded-lg bg-rose-500/20 text-rose-200 border border-rose-400/30 text-xs font-semibold hover:bg-rose-500/30"
                      >
                        Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          onClick={() => setActivePostId(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] rounded-3xl bg-[#0A194E] border border-amber-400/40 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="px-6 py-4 bg-[#060F2F] border-b border-white/10 flex items-center justify-between gap-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/15 text-amber-300 border border-amber-300/35">
                {activePost.category}
              </span>
              <button
                type="button"
                onClick={() => setActivePostId(null)}
                className="px-3 py-1 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20"
              >
                Close
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {activePost.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-blue-200/80">
                  <span className="font-semibold text-amber-200">{activePost.author}</span>
                  <span>•</span>
                  <span>{activePost.date}</span>
                  <span>•</span>
                  <span>{activePost.readTime}</span>
                  <span>•</span>
                  <span>👁️ {activePost.views.toLocaleString()} views</span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-blue-100/90 leading-relaxed border-b border-white/10 pb-6">
                {activePost.content.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleLike(activePost.id)}
                    className={`px-4 py-2 rounded-xl border text-sm font-semibold transition ${
                      activePost.likedByMe
                        ? 'bg-amber-400/20 border-amber-300 text-amber-200'
                        : 'bg-white/5 border-white/15 text-white hover:border-amber-300/50'
                    }`}
                  >
                    {activePost.likedByMe ? '💛' : '🤍'} {activePost.likes} Likes
                  </button>
                  <span className="px-3 py-2 rounded-xl bg-white/5 text-blue-100 text-sm font-medium">
                    💬 {activePost.comments.length} Comments
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyShare}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-amber-200 text-xs font-semibold"
                >
                  Copy Link
                </button>
              </div>

              {/* Comments */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <h3 className="text-lg font-bold text-white">Community Discussion</h3>
                <form
                  onSubmit={handleAddComment}
                  className="bg-[#060F2F]/80 border border-white/10 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={commentAuthor}
                      onChange={(e) => setCommentAuthor(e.target.value)}
                      placeholder="Your name"
                      className="sm:w-1/3 px-3.5 py-2 rounded-xl bg-[#0A194E] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
                    />
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write a respectful comment..."
                      className="flex-1 px-3.5 py-2 rounded-xl bg-[#0A194E] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-xl bg-amber-400 text-[#060F2F] text-xs font-bold hover:bg-amber-300 transition"
                    >
                      Post Comment
                    </button>
                  </div>
                </form>

                <div className="space-y-3">
                  {activePost.comments.length === 0 ? (
                    <p className="text-sm text-blue-200/70 italic">
                      No comments yet. Be the first to share your thoughts!
                    </p>
                  ) : (
                    activePost.comments.map((c) => (
                      <div
                        key={c.id}
                        className="p-3.5 rounded-2xl bg-[#060F2F]/70 border border-white/10 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-amber-300">{c.author}</span>
                            <span className="text-blue-200/60">{c.date}</span>
                          </div>
                          <p className="text-sm text-blue-100/90">{c.text}</p>
                        </div>
                        {userType === 'admin' && (
                          <button
                            type="button"
                            onClick={() => deleteComment(activePost.id, c.id)}
                            className="text-xs text-rose-300 hover:underline shrink-0"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showMemberModal && (
        <div
          onClick={() => setShowMemberModal(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleBecomeMember}
            className="w-full max-w-md rounded-3xl bg-[#0A194E] border border-amber-400/40 p-6 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-white">Login to HER IN TECH</h3>
              <p className="text-xs text-blue-100/80">
                Sign in to write posts, share ideas, and help make women in tech visible and heard.
              </p>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="e.g., Selam Tesfaye"
                className="w-full px-4 py-2.5 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#060F2F] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-300"
              />
            </div>
            <div className="rounded-2xl bg-[#060F2F]/80 border border-white/10 p-3 text-xs text-blue-100/80 leading-relaxed">
              Members agree to respect others and follow community guidelines. Admins can hide or remove posts that violate rules.
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowMemberModal(false)}
                className="px-4 py-2 rounded-xl bg-white/10 text-blue-100 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-300 text-[#060F2F] text-xs font-bold"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Shared Footer */}
      <footer className="border-t border-amber-400/20 bg-[#060F2F]/90 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-200/75">
          <p>
            © 2026 <span className="font-bold text-amber-300">HER IN TECH</span> • React/JSX Demo
          </p>
          <p>Unified Navy & Gold Theme • Responsive Community Platform</p>
        </div>
      </footer>
    </div>
  );
}