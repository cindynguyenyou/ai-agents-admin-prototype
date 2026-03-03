import { useState, useRef, useEffect } from "react";

// ─── Design tokens (from Figma) ──────────────────────────────────────────────
const T = {
  bg: "#f5f5f8",
  surface: "#ffffff",
  surfaceHover: "#f9f9fb",
  border: "#e7e8ec",
  borderStrong: "#d1d1d9",
  textPrimary: "#101012",
  textSecondary: "#5c5d6e",
  textTertiary: "#81828c",
  textDisabled: "#b0b1bc",
  accent: "#5b5bd6",
  accentHover: "#4a4ab8",
  accentLight: "#ededfb",
  green: "#16a34a",
  greenLight: "#dcfce7",
  red: "#dc2626",
  redLight: "#fee2e2",
  amber: "#d97706",
  amberLight: "#fef3c7",
  blue: "#2563eb",
  blueLight: "#dbeafe",
};

// ─── Icons (inline SVG) ──────────────────────────────────────────────────────
const Icon = {
  Search: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M9.5 9.5L12.5 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  ChevronDown: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3.5 5.5L7 9L10.5 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ChevronUp: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3.5 9L7 5.5L10.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ArrowUpDown: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M4.5 9L7 11.5L9.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4.5 5L7 2.5L9.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ArrowUp: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 11V3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M3.5 6.5L7 3L10.5 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ArrowDown: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 3v8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M3.5 7.5L7 11L10.5 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  CheckCircleFilled: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="8" fill="#22c55e"/>
      <path d="M4.5 8L7 10.5L11.5 5.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Minus: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7.5" stroke={T.borderStrong}/>
      <path d="M5 8H11" stroke={T.textTertiary} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  DotsHorizontal: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="3" cy="8" r="1.5" fill="currentColor"/>
      <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
      <circle cx="13" cy="8" r="1.5" fill="currentColor"/>
    </svg>
  ),
  Building: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M5.5 7H5.51M8 7H8.01M10.5 7H10.51M5.5 10H5.51M8 10H8.01M10.5 10H10.51" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M2 6H14" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Globe: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/>
      <ellipse cx="8" cy="8" rx="2.5" ry="6" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M2 8H14" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Lock: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="3" y="7.5" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M5 7.5V5a3 3 0 016 0v2.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Bot: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="5" width="12" height="9" rx="2" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="5.5" cy="9" r="1" fill="currentColor"/>
      <circle cx="10.5" cy="9" r="1" fill="currentColor"/>
      <path d="M8 2v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M6 13h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Edit: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M9.5 2.5L11.5 4.5L4.5 11.5H2.5V9.5L9.5 2.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Copy: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="4.5" y="4.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M4.5 9.5H3a1.5 1.5 0 01-1.5-1.5V3A1.5 1.5 0 013 1.5h5A1.5 1.5 0 019.5 3v1.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Pause: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M5 3v8M9 3v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Trash: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3 4l.8 7.5h6.4L11 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Plus: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 2.5v9M2.5 7h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Filter: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 3.5h10M4 7h6M6 10.5h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Close: () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Star: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1.5l1.545 3.13 3.455.5-2.5 2.437.59 3.433L7 9.25l-3.09 1.75.59-3.433L2 5.13l3.455-.5L7 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  Eye: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1 7s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <circle cx="7" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Share: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="11" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="3" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="11" cy="11" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M4.5 6.25L9.5 3.75M4.5 7.75L9.5 10.25" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  BadgeCheck: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1.5l1.2 1-1.5.7.8 1.4-1.6-.1.1 1.6-1.4-.8-.7 1.5-1-1.2-1.2 1-.7-1.5-1.4.8.1-1.6-1.6.1.8-1.4-1.5-.7 1.2-1-1.2-1 1.5-.7-.8-1.4 1.6.1-.1-1.6 1.4.8.7-1.5 1 1.2 1.2-1 .7 1.5 1.4-.8-.1 1.6 1.6-.1-.8 1.4 1.5.7-1.2 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M4.5 7L6.5 9L9.5 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Users: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M1.5 13.5c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M10.5 5c1.105 0 2 .895 2 2s-.895 2-2 2M14 13.5c0-1.86-1.01-3.482-2.5-4.344" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Activity: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <polyline points="1,8 4,5 6.5,9 9,3 12,7 13,6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Agents: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="6" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="6.5" cy="10.5" r="1.2" fill="currentColor"/>
      <circle cx="11.5" cy="10.5" r="1.2" fill="currentColor"/>
      <path d="M9 2v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M6.5 15.5h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.44 3.44l1.42 1.42M13.14 13.14l1.42 1.42M14.56 3.44l-1.42 1.42M4.86 13.14l-1.42 1.42" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Members: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M2 16c0-2.761 2.239-5 5-5s5 2.239 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M12 6c1.104 0 2 .896 2 2s-.896 2-2 2M16 16c0-2.072-1.126-3.88-2.8-4.838" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Billing: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="4" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M2 8h14" stroke="currentColor" strokeWidth="1.4"/>
      <rect x="4.5" y="10.5" width="3" height="1.5" rx="0.5" fill="currentColor"/>
    </svg>
  ),
  Security: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 2L3 5v5c0 3.314 2.686 6 6 6s6-2.686 6-6V5L9 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M6.5 9l2 2 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Integrations: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="5" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="13" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="9" cy="13" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M7.5 5H10.5M7 7l-1.5 4.5M11 7l1.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
};

// ─── Sample data ─────────────────────────────────────────────────────────────
const AGENTS = [
  {
    id: 1, name: "Breaking News Briefing Agent", type: "official", official: true,
    owner: { name: "Christina Krietzman", avatar: "#7c3aed" },
    access: { type: "org", label: "Acme Inc." },
    status: "active", lastEdited: "2 hours ago", model: "Claude 3.5 Sonnet",
    category: "Media & Publishing",
  },
  {
    id: 2, name: "Customer Support Triage", type: "official", official: true,
    owner: { name: "Marcus Webb", avatar: "#0891b2" },
    access: { type: "org", label: "Acme Inc." },
    status: "active", lastEdited: "Yesterday",  model: "Claude 3.5 Haiku",
    category: "Customer Service",
  },
  {
    id: 3, name: "Legal Document Reviewer", type: "custom", official: false,
    owner: { name: "Priya Sharma", avatar: "#16a34a" },
    access: { type: "restricted", label: "Restricted" },
    status: "active", lastEdited: "3 days ago", model: "Claude 3 Opus",
    category: "Legal",
  },
  {
    id: 4, name: "Sales Pipeline Optimizer", type: "official", official: true,
    owner: { name: "Tom Harrington", avatar: "#dc2626" },
    access: { type: "org", label: "Acme Inc." },
    status: "disabled", lastEdited: "1 week ago", model: "Claude 3.5 Sonnet",
    category: "Sales",
  },
  {
    id: 5, name: "Code Review Assistant", type: "custom", official: false,
    owner: { name: "Yuki Tanaka", avatar: "#ea580c" },
    access: { type: "private", label: "Private" },
    status: "active", lastEdited: "4 hours ago", model: "Claude 3.5 Sonnet",
    category: "Engineering",
  },
  {
    id: 6, name: "HR Policy Navigator", type: "official", official: true,
    owner: { name: "Sarah Mitchell", avatar: "#7c3aed" },
    access: { type: "restricted", label: "Restricted" },
    status: "active", lastEdited: "2 days ago", model: "Claude 3 Opus",
    category: "Human Resources",
  },
  {
    id: 7, name: "Financial Report Analyst", type: "custom", official: false,
    owner: { name: "Diego Alvarez", avatar: "#0891b2" },
    access: { type: "restricted", label: "Restricted" },
    status: "active", lastEdited: "5 hours ago", model: "Claude 3.5 Sonnet",
    category: "Finance",
  },
  {
    id: 8, name: "Marketing Copy Generator", type: "official", official: true,
    owner: { name: "Emily Chen", avatar: "#16a34a" },
    access: { type: "org", label: "Acme Inc." },
    status: "active", lastEdited: "30 min ago", model: "Claude 3.5 Haiku",
    category: "Marketing",
  },
  {
    id: 9, name: "IT Helpdesk Responder", type: "custom", official: false,
    owner: { name: "James Okafor", avatar: "#dc2626" },
    access: { type: "org", label: "Acme Inc." },
    status: "draft", lastEdited: "3 hours ago", model: "Claude 3.5 Haiku",
    category: "IT & Operations",
  },
  {
    id: 10, name: "Product Feedback Synthesizer", type: "official", official: true,
    owner: { name: "Nadia Kowalski", avatar: "#ea580c" },
    access: { type: "org", label: "Acme Inc." },
    status: "active", lastEdited: "1 day ago", model: "Claude 3.5 Sonnet",
    category: "Product",
  },
  {
    id: 11, name: "Compliance Audit Checker", type: "custom", official: false,
    owner: { name: "Robert Kim", avatar: "#7c3aed" },
    access: { type: "private", label: "Private" },
    status: "disabled", lastEdited: "2 weeks ago", model: "Claude 3 Opus",
    category: "Legal",
  },
  {
    id: 12, name: "Executive Briefing Composer", type: "official", official: true,
    owner: { name: "Amara Johnson", avatar: "#0891b2" },
    access: { type: "restricted", label: "Restricted" },
    status: "active", lastEdited: "6 hours ago", model: "Claude 3.5 Sonnet",
    category: "Executive",
  },
];


// ─── Utility components ───────────────────────────────────────────────────────
function Avatar({ name, color, size = 28 }) {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: color,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.36, fontWeight: 600, color: "#fff", flexShrink: 0,
      letterSpacing: 0.3,
    }}>
      {initials}
    </div>
  );
}

const AGENT_TYPE_MAP = [
  { prefix: "Breaking News",  color: "#f59e0b", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke={c} strokeWidth="1.3"/><path d="M4 6h6M4 8.5h4" stroke={c} strokeWidth="1.2" strokeLinecap="round"/></svg> },
  { prefix: "Customer",       color: "#0891b2", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 4.5C2 3.4 2.9 2.5 4 2.5h6c1.1 0 2 .9 2 2v3c0 1.1-.9 2-2 2H8l-3 2v-2H4c-1.1 0-2-.9-2-2v-3z" stroke={c} strokeWidth="1.3" strokeLinejoin="round"/></svg> },
  { prefix: "Legal",          color: "#7c3aed", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5v11M3.5 4.5l-2 4h4l-2-4zM10.5 4.5l-2 4h4l-2-4z" stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 12.5h8" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg> },
  { prefix: "Sales",          color: "#dc2626", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><polyline points="1.5,10 4.5,6.5 7,8.5 12.5,3" stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 3h2.5v2.5" stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { prefix: "Code",           color: "#16a34a", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4.5 5L2 7l2.5 2M9.5 5L12 7l-2.5 2M8 4l-2 6" stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { prefix: "HR",             color: "#db2777", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="4.5" r="2" stroke={c} strokeWidth="1.3"/><path d="M2.5 12c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg> },
  { prefix: "Financial",      color: "#2563eb", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5v1M7 11.5v1M4.5 9.5C4.5 10.6 5.6 11.5 7 11.5s2.5-.9 2.5-2c0-1.2-1-1.7-2.5-2s-2.5-.8-2.5-2c0-1.1 1.1-2 2.5-2s2.5.9 2.5 2" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg> },
  { prefix: "Marketing",      color: "#ea580c", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 5h1.5L9.5 2.5v9L3.5 9H2a1 1 0 01-1-1V6a1 1 0 011-1z" stroke={c} strokeWidth="1.3" strokeLinejoin="round"/><path d="M3.5 9l1 3.5" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg> },
  { prefix: "IT",             color: "#475569", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="2.5" width="11" height="7.5" rx="1.5" stroke={c} strokeWidth="1.3"/><path d="M4.5 12.5h5M7 10v2.5" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg> },
  { prefix: "Product",        color: "#0d9488", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5L12.5 4.5v5L7 12.5 1.5 9.5v-5L7 1.5z" stroke={c} strokeWidth="1.3" strokeLinejoin="round"/><path d="M7 1.5v5M1.5 4.5L7 7l5.5-2.5" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg> },
  { prefix: "Compliance",     color: "#7c3aed", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5L2 4v4.5c0 2.2 2.2 4 5 4s5-1.8 5-4V4L7 1.5z" stroke={c} strokeWidth="1.3" strokeLinejoin="round"/><path d="M4.5 7l2 2 3-3" stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { prefix: "Executive",      color: "#1d4ed8", icon: (c) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="5" width="11" height="7.5" rx="1.5" stroke={c} strokeWidth="1.3"/><path d="M4.5 5V3.5a2.5 2.5 0 015 0V5" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg> },
];

function AgentIcon({ name }) {
  const match = AGENT_TYPE_MAP.find(t => name.startsWith(t.prefix)) || AGENT_TYPE_MAP[0];
  const { color, icon } = match;
  return (
    <div style={{
      width: 32, height: 32, borderRadius: 8, background: color + "18",
      border: `1.5px solid ${color}35`, display: "flex", alignItems: "center",
      justifyContent: "center", flexShrink: 0,
    }}>
      {icon(color)}
    </div>
  );
}

function StatusBadge({ status }) {
  const cfg = {
    active: { label: "Active", bg: "#dcfce7", color: "#16a34a", dot: "#22c55e" },
    disabled: { label: "Disabled", bg: "#f3f4f6", color: "#6b7280", dot: "#9ca3af" },
    draft: { label: "Draft", bg: "#fef3c7", color: "#d97706", dot: "#f59e0b" },
  };
  const c = cfg[status] || cfg.active;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "2px 8px", borderRadius: 20, background: c.bg,
      fontSize: 12, fontWeight: 500, color: c.color, whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, flexShrink: 0 }} />
      {c.label}
    </span>
  );
}

function Checkbox({ checked, onChange }) {
  return (
    <div onClick={onChange} style={{
      width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${checked ? T.accent : T.borderStrong}`,
      background: checked ? T.accent : "white", display: "flex", alignItems: "center",
      justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all 0.15s",
    }}>
      {checked && <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>}
    </div>
  );
}

function Popover({ children, anchor, onClose }) {
  const ref = useRef();
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target) && !anchor?.contains(e.target)) onClose(); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [anchor, onClose]);
  return (
    <div ref={ref} style={{
      position: "absolute", zIndex: 100, background: "white",
      border: `1px solid ${T.border}`, borderRadius: 12,
      boxShadow: "0 8px 24px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.06)",
      minWidth: 220, overflow: "hidden",
    }}>
      {children}
    </div>
  );
}

// ─── Popovers ─────────────────────────────────────────────────────────────────
function SearchPopover({ query, onClose }) {
  const recent = ["Marketing Copy Generator", "Legal Document Reviewer", "Christina Krietzman"];
  const suggestions = AGENTS.filter(a =>
    query.length > 0 && a.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  return (
    <div style={{ width: 400 }}>
      {query.length === 0 ? (
        <>
          <div style={{ padding: "10px 12px 6px", fontSize: 11, fontWeight: 600, color: T.textTertiary, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Recent searches
          </div>
          {recent.map((r, i) => (
            <div key={i} style={{ padding: "8px 14px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 13, color: T.textSecondary }}
              onMouseEnter={e => e.currentTarget.style.background = T.surfaceHover}
              onMouseLeave={e => e.currentTarget.style.background = "white"}>
              <span style={{ color: T.textTertiary, display: "flex" }}><Icon.Search /></span>
              {r}
            </div>
          ))}
        </>
      ) : (
        <>
          <div style={{ padding: "10px 12px 6px", fontSize: 11, fontWeight: 600, color: T.textTertiary, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Results for "{query}"
          </div>
          {suggestions.length === 0 ? (
            <div style={{ padding: "20px 14px", textAlign: "center", color: T.textTertiary, fontSize: 13 }}>No agents found</div>
          ) : suggestions.map(a => (
            <div key={a.id} style={{ padding: "8px 14px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.background = T.surfaceHover}
              onMouseLeave={e => e.currentTarget.style.background = "white"}>
              <AgentIcon name={a.name} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: T.textPrimary }}>{a.name}</div>
                <div style={{ fontSize: 11, color: T.textTertiary }}>{a.category}</div>
              </div>
              {a.official && <span style={{ marginLeft: "auto", display: "flex" }}><Icon.CheckCircleFilled /></span>}
            </div>
          ))}
        </>
      )}
      <div style={{ borderTop: `1px solid ${T.border}`, padding: "8px 14px", fontSize: 12, color: T.textTertiary }}>
        Press <kbd style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 4, padding: "0 5px", fontSize: 11 }}>Enter</kbd> to search all results
      </div>
    </div>
  );
}

function OwnerFilterPopover({ selected, onChange }) {
  const owners = [...new Set(AGENTS.map(a => a.owner.name))];
  return (
    <div style={{ width: 240 }}>
      <div style={{ padding: "10px 12px 4px", fontSize: 11, fontWeight: 600, color: T.textTertiary, textTransform: "uppercase", letterSpacing: 0.5 }}>
        Filter by owner
      </div>
      <div style={{ padding: "6px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", background: T.bg, borderRadius: 8, border: `1px solid ${T.border}` }}>
          <span style={{ color: T.textTertiary, display: "flex" }}><Icon.Search /></span>
          <input placeholder="Search owners..." style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, color: T.textPrimary, width: "100%" }} />
        </div>
      </div>
      <div style={{ maxHeight: 240, overflowY: "auto" }}>
        <div style={{ padding: "4px 8px 8px" }}>
          {[{ name: "All owners", id: null }, ...owners.map(o => ({ name: o, id: o }))].map((item, i) => (
            <div key={i} onClick={() => onChange(item.id)}
              style={{ padding: "7px 8px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer", borderRadius: 8, background: selected === item.id ? T.accentLight : "white" }}
              onMouseEnter={e => e.currentTarget.style.background = selected === item.id ? T.accentLight : T.surfaceHover}
              onMouseLeave={e => e.currentTarget.style.background = selected === item.id ? T.accentLight : "white"}>
              {item.id ? (
                <Avatar name={item.name} color={AGENTS.find(a => a.owner.name === item.name)?.owner.avatar || "#888"} size={24} />
              ) : (
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: T.border, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon.Users />
                </div>
              )}
              <span style={{ fontSize: 13, color: T.textPrimary, fontWeight: selected === item.id ? 500 : 400 }}>{item.name}</span>
              {selected === item.id && <span style={{ marginLeft: "auto", color: T.accent, display: "flex" }}><Icon.Check /></span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusFilterPopover({ selected, onChange }) {
  const statuses = [
    { id: null, label: "All statuses", icon: null },
    { id: "official", label: "Official", icon: "check" },
    { id: "non-official", label: "Non-official", icon: "minus" },
  ];
  return (
    <div style={{ width: 200 }}>
      <div style={{ padding: "10px 12px 4px", fontSize: 11, fontWeight: 600, color: T.textTertiary, textTransform: "uppercase", letterSpacing: 0.5 }}>
        Filter by status
      </div>
      <div style={{ padding: "4px 8px 8px" }}>
        {statuses.map((s, i) => (
          <div key={i} onClick={() => onChange(s.id)}
            style={{ padding: "8px 8px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer", borderRadius: 8, background: selected === s.id ? T.accentLight : "white" }}
            onMouseEnter={e => e.currentTarget.style.background = selected === s.id ? T.accentLight : T.surfaceHover}
            onMouseLeave={e => e.currentTarget.style.background = selected === s.id ? T.accentLight : "white"}>
            {s.icon === "check" ? (
              <Icon.CheckCircleFilled />
            ) : s.icon === "minus" ? (
              <Icon.Minus />
            ) : (
              <span style={{ width: 16, height: 16, borderRadius: "50%", border: `1.5px solid ${T.borderStrong}`, flexShrink: 0, display: "inline-block" }} />
            )}
            <span style={{ fontSize: 13, color: T.textPrimary, fontWeight: selected === s.id ? 500 : 400, flex: 1 }}>{s.label}</span>
            {selected === s.id && <span style={{ color: T.accent, display: "flex" }}><Icon.Check /></span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function AccessFilterPopover({ selected, onChange }) {
  const accesses = [
    { id: null,         label: "All access", icon: <Icon.Globe /> },
    { id: "org",        label: "Acme Inc.",  icon: <Icon.Building /> },
    { id: "restricted", label: "Restricted", icon: <Icon.Lock /> },
    { id: "private",    label: "Private",    icon: <Icon.Lock /> },
  ];
  return (
    <div style={{ width: 210 }}>
      <div style={{ padding: "10px 12px 4px", fontSize: 11, fontWeight: 600, color: T.textTertiary, textTransform: "uppercase", letterSpacing: 0.5 }}>
        Filter by access
      </div>
      <div style={{ padding: "4px 8px 8px" }}>
        {accesses.map((a, i) => (
          <div key={i} onClick={() => onChange(a.id)}
            style={{ padding: "8px 8px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer", borderRadius: 8, background: selected === a.id ? T.accentLight : "white" }}
            onMouseEnter={e => e.currentTarget.style.background = selected === a.id ? T.accentLight : T.surfaceHover}
            onMouseLeave={e => e.currentTarget.style.background = selected === a.id ? T.accentLight : "white"}>
            <span style={{ color: selected === a.id ? T.accent : T.textTertiary, display: "flex" }}>{a.icon}</span>
            <span style={{ fontSize: 13, color: T.textPrimary, fontWeight: selected === a.id ? 500 : 400, flex: 1 }}>{a.label}</span>
            {selected === a.id && <span style={{ color: T.accent, display: "flex" }}><Icon.Check /></span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function SortPopover({ sortKey, sortDir, onChange }) {
  const cols = [
    { key: "name", label: "Name" },
    { key: "official", label: "Official" },
    { key: "owner", label: "Owner" },
    { key: "access", label: "Access" },
    { key: "lastEdited", label: "Last edited" },
  ];
  return (
    <div style={{ width: 240 }}>
      <div style={{ padding: "10px 12px 4px", fontSize: 11, fontWeight: 600, color: T.textTertiary, textTransform: "uppercase", letterSpacing: 0.5 }}>
        Sort by
      </div>
      <div style={{ padding: "4px 8px" }}>
        {cols.map((c, i) => (
          <div key={i} onClick={() => onChange(c.key, sortKey === c.key && sortDir === "asc" ? "desc" : "asc")}
            style={{ padding: "8px 8px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", borderRadius: 8, background: sortKey === c.key ? T.accentLight : "white" }}
            onMouseEnter={e => e.currentTarget.style.background = sortKey === c.key ? T.accentLight : T.surfaceHover}
            onMouseLeave={e => e.currentTarget.style.background = sortKey === c.key ? T.accentLight : "white"}>
            <span style={{ flex: 1, fontSize: 13, color: T.textPrimary, fontWeight: sortKey === c.key ? 500 : 400 }}>{c.label}</span>
            {sortKey === c.key ? (
              <span style={{ color: T.accent, display: "flex", fontSize: 11, gap: 3, alignItems: "center" }}>
                {sortDir === "asc" ? <Icon.ArrowUp /> : <Icon.ArrowDown />}
                <span style={{ fontSize: 10, fontWeight: 600 }}>{sortDir === "asc" ? "A→Z" : "Z→A"}</span>
              </span>
            ) : (
              <span style={{ color: T.textDisabled, display: "flex" }}><Icon.ArrowUpDown /></span>
            )}
          </div>
        ))}
      </div>
      <div style={{ borderTop: `1px solid ${T.border}`, padding: "8px 16px" }}>
        <button onClick={() => onChange("official", "desc")} style={{
          background: "none", border: "none", cursor: "pointer", fontSize: 12,
          color: T.textTertiary, padding: 0, textDecoration: "underline",
        }}>Reset to default</button>
      </div>
    </div>
  );
}

function RowMenuPopover({ agent, onClose, onAction }) {
  const items = [
    { label: "View details", action: "view" },
    { label: "Manage share", action: "share" },
    { label: agent.official ? "Remove official status" : "Mark as official", action: "official" },
    { divider: true },
    { label: "Delete agent", action: "delete", danger: true },
  ];
  return (
    <div style={{ width: 216 }}>
      <div style={{ padding: "4px 4px" }}>
        {items.map((item, i) => item.divider ? (
          <div key={i} style={{ borderTop: `1px solid ${T.border}`, margin: "4px 0" }} />
        ) : (
          <div key={i} onClick={() => onAction ? onAction(item.action) : onClose()}
            style={{
              padding: "8px 10px", display: "flex", alignItems: "center",
              cursor: "pointer", borderRadius: 8, color: item.danger ? T.red : T.textPrimary,
            }}
            onMouseEnter={e => e.currentTarget.style.background = item.danger ? "#fee2e220" : T.surfaceHover}
            onMouseLeave={e => e.currentTarget.style.background = "white"}>
            <span style={{ fontSize: 13, flex: 1 }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Confirm modal ────────────────────────────────────────────────────────────
function ConfirmModal({ type, onCancel, onConfirm, loading, success }) {
  const isMark = type === "mark";
  const title = isMark ? "Mark agent as official" : "Remove official status";
  const description = isMark
    ? "Official agents are visible to everyone in the organization and represent approved agents. You can remove official status at any time."
    : "This agent will no longer appear as an official agent for your organization. Existing access settings will not change.";
  const confirmLabel = isMark ? "Mark as official" : "Remove official";
  const confirmBg = isMark ? T.accent : T.red;
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(16,16,18,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <style>{`@keyframes mspin { to { transform: rotate(360deg); } }`}</style>
      <div style={{
        background: "white", borderRadius: 16, padding: "28px 28px 24px", width: 440,
        boxShadow: "0 24px 64px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.08)",
      }}>
        <h2 style={{ margin: "0 0 10px", fontSize: 17, fontWeight: 650, color: T.textPrimary, letterSpacing: -0.2 }}>{title}</h2>
        <p style={{ margin: "0 0 26px", fontSize: 14, color: T.textSecondary, lineHeight: 1.65 }}>{description}</p>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button onClick={onCancel} style={{
            padding: "8px 18px", borderRadius: 8, border: `1.5px solid ${T.border}`,
            background: "white", color: T.textPrimary, fontSize: 13, fontWeight: 500, cursor: "pointer",
          }}>
            Cancel
          </button>
          <button onClick={!loading && !success ? onConfirm : undefined} style={{
            padding: "8px 18px", borderRadius: 8, border: "none",
            background: success ? T.green : confirmBg, color: "white", fontSize: 13, fontWeight: 500,
            cursor: loading || success ? "default" : "pointer",
            display: "flex", alignItems: "center", gap: 7, minWidth: 136, justifyContent: "center",
            transition: "background 0.2s",
          }}>
            {loading ? (
              <>
                <div style={{ width: 13, height: 13, border: "2px solid rgba(255,255,255,0.35)", borderTopColor: "white", borderRadius: "50%", animation: "mspin 0.65s linear infinite", flexShrink: 0 }} />
                {isMark ? "Marking…" : "Removing…"}
              </>
            ) : success ? (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                {isMark ? "Marked!" : "Removed!"}
              </>
            ) : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Column header ────────────────────────────────────────────────────────────
function ColHeader({ label, sortKey: col, currentSortKey, sortDir, onSort, flex, width, style }) {
  const active = currentSortKey === col;
  return (
    <div onClick={() => col && onSort(col)} style={{
      display: "flex", alignItems: "center", gap: 4, cursor: col ? "pointer" : "default",
      flex, width, userSelect: "none", ...style,
    }}
      onMouseEnter={e => col && (e.currentTarget.querySelector(".sort-icon").style.opacity = "1")}
      onMouseLeave={e => col && !active && (e.currentTarget.querySelector(".sort-icon").style.opacity = "0")}>
      <span style={{ fontSize: 13, fontWeight: 600, color: active ? T.accent : T.textSecondary }}>
        {label}
      </span>
      <span className="sort-icon" style={{ display: "flex", color: active ? T.accent : T.textTertiary, opacity: active ? 1 : 0, transition: "opacity 0.15s" }}>
        {active ? (
          col === "official"
            ? (sortDir === "desc" ? <Icon.ArrowUp /> : <Icon.ArrowDown />)
            : (sortDir === "asc" ? <Icon.ArrowUp /> : <Icon.ArrowDown />)
        ) : <Icon.ArrowUpDown />}
      </span>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
function AgentsAdminPageInner({ initialModal = null }) {
  const [agents, setAgents] = useState(AGENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [ownerFilter, setOwnerFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [accessFilter, setAccessFilter] = useState(null);
  const [sortKey, setSortKey] = useState("official");
  const [sortDir, setSortDir] = useState("desc");
  const [selectedRows, setSelectedRows] = useState([]);
  const [activePopover, setActivePopover] = useState(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [officialModal, setOfficialModal] = useState(initialModal); // { agentId, type: "mark"|"unmark" }
  const [modalLoading, setModalLoading] = useState(false);
  const [modalSuccess, setModalSuccess] = useState(false);

  const closeModal = () => { setOfficialModal(null); setModalLoading(false); setModalSuccess(false); };

  const handleModalConfirm = () => {
    setModalLoading(true);
    setTimeout(() => {
      setAgents(prev => prev.map(a =>
        a.id === officialModal.agentId ? { ...a, official: officialModal.type === "mark" } : a
      ));
      setModalLoading(false);
      setModalSuccess(true);
      setTimeout(closeModal, 900);
    }, 1200);
  };

  const searchRef = useRef(); const ownerRef = useRef();
  const statusRef = useRef(); const accessRef = useRef(); const sortRef = useRef();
  const rowMenuRefs = useRef({});

  const handleSort = (key, dir) => { setSortKey(key); setSortDir(dir || (sortKey === key && sortDir === "asc" ? "desc" : "asc")); setActivePopover(null); };

  const filtered = agents.filter(a => {
    const q = searchQuery.toLowerCase();
    if (q && !a.name.toLowerCase().includes(q) && !a.owner.name.toLowerCase().includes(q)) return false;
    if (ownerFilter && a.owner.name !== ownerFilter) return false;
    if (statusFilter === "official" && !a.official) return false;
    if (statusFilter === "non-official" && a.official) return false;
    if (accessFilter && a.access.type !== accessFilter) return false;
    return true;
  }).sort((a, b) => {
    let av, bv;
    if (sortKey === "name") { av = a.name; bv = b.name; }
    else if (sortKey === "owner") { av = a.owner.name; bv = b.owner.name; }
    else if (sortKey === "official") { av = a.official ? 1 : 0; bv = b.official ? 1 : 0; }
    else if (sortKey === "status") { av = a.status; bv = b.status; }
    else if (sortKey === "access") { av = a.access.label; bv = b.access.label; }
    else { av = a.id; bv = b.id; } // lastEdited proxy
    if (av < bv) return sortDir === "asc" ? -1 : 1;
    if (av > bv) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const toggleRow = (id) => setSelectedRows(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll = () => setSelectedRows(s => s.length === filtered.length ? [] : filtered.map(a => a.id));
  const allSelected = selectedRows.length === filtered.length && filtered.length > 0;
  const someSelected = selectedRows.length > 0 && !allSelected;

  const activeFilters = [ownerFilter, statusFilter, accessFilter].filter(Boolean);

  const closePopover = () => setActivePopover(null);

  return (
    <div style={{ display: "flex", height: "100vh", background: T.bg, fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro', 'Inter', sans-serif", overflow: "hidden", position: "relative" }}>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Top bar */}
        <div style={{ background: "white", borderBottom: `1px solid ${T.border}`, padding: "0 32px", height: 56, display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
          <span style={{ color: T.textTertiary, fontSize: 13 }}>Admin</span>
          <span style={{ color: T.borderStrong, fontSize: 13 }}>/</span>
          <span style={{ color: T.textPrimary, fontSize: 13, fontWeight: 500 }}>Agents</span>
        </div>

        {/* Page header */}
        <div style={{ padding: "28px 32px 20px", flexShrink: 0 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: T.textPrimary }}>Agents</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: T.textTertiary }}>
            View and manage agents across your organization, including ownership, access, and official status.
          </p>
        </div>

        {/* Toolbar */}
        <div style={{ padding: "0 32px 16px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0, flexWrap: "wrap" }}>

          {/* Search */}
          <div style={{ position: "relative" }} ref={searchRef}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 14px",
              height: 38, borderRadius: 10, background: "white",
              border: `1.5px solid ${activePopover === "search" ? T.accent : T.border}`,
              width: 340, cursor: "text", transition: "border-color 0.15s",
            }} onClick={() => setActivePopover("search")}>
              <span style={{ color: T.textTertiary, display: "flex", flexShrink: 0 }}><Icon.Search /></span>
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setActivePopover("search")}
                placeholder="Search agents or owners"
                style={{
                  border: "none", outline: "none", background: "transparent",
                  fontSize: 14, color: T.textPrimary, flex: 1,
                  "::placeholder": { color: T.textTertiary },
                }}
              />
              {searchQuery && (
                <span onClick={(e) => { e.stopPropagation(); setSearchQuery(""); }} style={{ cursor: "pointer", color: T.textTertiary, display: "flex" }}>
                  <Icon.Close />
                </span>
              )}
            </div>
            {activePopover === "search" && (
              <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 100, background: "white", border: `1px solid ${T.border}`, borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.12)", width: 400 }}>
                <SearchPopover query={searchQuery} onClose={closePopover} />
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={{ width: 1, height: 24, background: T.border }} />

          {/* Filters */}
          {[
            { key: "owner", label: ownerFilter || "All owners", ref: ownerRef, Comp: OwnerFilterPopover, val: ownerFilter, onChange: (v) => { setOwnerFilter(v); closePopover(); } },
            { key: "status", label: statusFilter ? { "official": "Official", "non-official": "Non-official" }[statusFilter] : "All statuses", ref: statusRef, Comp: StatusFilterPopover, val: statusFilter, onChange: (v) => { setStatusFilter(v); closePopover(); } },
            { key: "access", label: accessFilter ? { org: "Acme Inc.", restricted: "Restricted", private: "Private" }[accessFilter] ?? "All access" : "All access", ref: accessRef, Comp: AccessFilterPopover, val: accessFilter, onChange: (v) => { setAccessFilter(v); closePopover(); } },
          ].map(filter => (
            <div key={filter.key} style={{ position: "relative" }} ref={filter.ref}>
              <button onClick={() => setActivePopover(activePopover === filter.key ? null : filter.key)} style={{
                display: "flex", alignItems: "center", gap: 7, padding: "0 12px",
                height: 38, borderRadius: 10, background: filter.val ? T.accentLight : "white",
                border: `1.5px solid ${activePopover === filter.key ? T.accent : filter.val ? T.accent + "60" : T.border}`,
                cursor: "pointer", fontSize: 13, color: filter.val ? T.accent : T.textPrimary,
                fontWeight: filter.val ? 500 : 400, transition: "all 0.15s",
              }}>
                <span style={{ display: "flex", color: "inherit", opacity: 0.7 }}><Icon.Filter /></span>
                {filter.label}
                <span style={{ display: "flex", opacity: 0.6 }}>
                  {activePopover === filter.key ? <Icon.ChevronUp /> : <Icon.ChevronDown />}
                </span>
              </button>
              {activePopover === filter.key && (
                <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 100, background: "white", border: `1px solid ${T.border}`, borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
                  <filter.Comp selected={filter.val} onChange={filter.onChange} />
                </div>
              )}
            </div>
          ))}

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <button onClick={() => { setOwnerFilter(null); setStatusFilter(null); setAccessFilter(null); }} style={{
              display: "flex", alignItems: "center", gap: 5, padding: "0 10px",
              height: 30, borderRadius: 20, background: "#fee2e2", border: `1px solid #fca5a5`,
              cursor: "pointer", fontSize: 12, color: T.red, fontWeight: 500,
            }}>
              <Icon.Close /> Clear {activeFilters.length} filter{activeFilters.length > 1 ? "s" : ""}
            </button>
          )}

          <div style={{ flex: 1 }} />

          {/* Sort */}
          <div style={{ position: "relative" }} ref={sortRef}>
            <button onClick={() => setActivePopover(activePopover === "sort" ? null : "sort")} style={{
              display: "flex", alignItems: "center", gap: 7, padding: "0 12px",
              height: 38, borderRadius: 10, background: "white",
              border: `1.5px solid ${activePopover === "sort" ? T.accent : T.border}`,
              cursor: "pointer", fontSize: 13, color: T.textPrimary, fontWeight: 400,
            }}>
              <span style={{ color: T.textSecondary }}>Sort by:</span>
              <span style={{ fontWeight: 500 }}>{({ name: "Name", official: "Official", owner: "Owner", access: "Access", lastEdited: "Last edited" })[sortKey] ?? "Official"}</span>
              <span style={{ display: "flex", opacity: 0.6 }}>
                {activePopover === "sort" ? <Icon.ChevronUp /> : <Icon.ChevronDown />}
              </span>
            </button>
            {activePopover === "sort" && (
              <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, zIndex: 100, background: "white", border: `1px solid ${T.border}`, borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
                <SortPopover sortKey={sortKey} sortDir={sortDir} onChange={handleSort} />
              </div>
            )}
          </div>

        </div>

        {/* Bulk action bar */}
        {selectedRows.length > 0 && (
          <div style={{
            margin: "0 32px 12px", padding: "10px 16px", background: T.accentLight,
            border: `1px solid ${T.accent}30`, borderRadius: 10,
            display: "flex", alignItems: "center", gap: 12, flexShrink: 0,
          }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: T.accent }}>
              {selectedRows.length} agent{selectedRows.length > 1 ? "s" : ""} selected
            </span>
            <div style={{ flex: 1 }} />
            {[
              { label: "Disable", icon: <Icon.Pause /> },
              { label: "Delete", icon: <Icon.Trash />, danger: true },
            ].map((btn, i) => (
              <button key={i} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
                borderRadius: 8, border: `1.5px solid ${btn.danger ? T.red + "40" : T.accent + "40"}`,
                background: btn.danger ? "#fee2e2" : "white",
                color: btn.danger ? T.red : T.accent, cursor: "pointer", fontSize: 13, fontWeight: 500,
              }}>
                {btn.icon} {btn.label}
              </button>
            ))}
            <button onClick={() => setSelectedRows([])} style={{ background: "none", border: "none", cursor: "pointer", color: T.textTertiary, display: "flex", padding: 4 }}>
              <Icon.Close />
            </button>
          </div>
        )}

        {/* Table */}
        <div style={{ flex: 1, overflow: "auto", padding: "0 32px 24px" }} onClick={(e) => { if (e.target === e.currentTarget) closePopover(); }}>
          <div style={{ background: "white", borderRadius: 14, border: `1px solid ${T.border}`, overflow: "hidden", minWidth: 900 }}>

            {/* Table header */}
            <div style={{
              display: "flex", alignItems: "center", padding: "0 16px",
              height: 44, borderBottom: `1px solid ${T.border}`, background: T.surfaceHover,
            }}>
              <div style={{ width: 40, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Checkbox checked={allSelected} onChange={toggleAll} />
              </div>
              <ColHeader label="Name" sortKey="name" currentSortKey={sortKey} sortDir={sortDir} onSort={handleSort} style={{ flex: "0 0 280px" }} />
              <ColHeader label="Official" sortKey="official" currentSortKey={sortKey} sortDir={sortDir} onSort={handleSort} style={{ flex: "0 0 140px", paddingLeft: 4 }} />
              <ColHeader label="Owner" sortKey="owner" currentSortKey={sortKey} sortDir={sortDir} onSort={handleSort} style={{ flex: 1, minWidth: 140 }} />
              <ColHeader label="Access" sortKey="access" currentSortKey={sortKey} sortDir={sortDir} onSort={handleSort} style={{ flex: 1, minWidth: 140 }} />
              <ColHeader label="Last edited" sortKey="lastEdited" currentSortKey={sortKey} sortDir={sortDir} onSort={handleSort} style={{ flex: "0 0 130px" }} />
              <div style={{ width: 44, flexShrink: 0 }} />
            </div>

            {/* Rows */}
            {filtered.length === 0 ? (
              <div style={{ padding: "60px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>🤖</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: T.textPrimary, marginBottom: 4 }}>No agents found</div>
                <div style={{ fontSize: 13, color: T.textTertiary }}>Try adjusting your search or filter criteria.</div>
              </div>
            ) : filtered.map((agent, idx) => {
              const isSelected = selectedRows.includes(agent.id);
              const isHovered = hoveredRow === agent.id;
              const menuOpen = activePopover === `row-${agent.id}`;
              return (
                <div key={agent.id} style={{ position: "relative" }}>
                  <div
                    onMouseEnter={() => setHoveredRow(agent.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      display: "flex", alignItems: "center", padding: "0 16px",
                      height: 56, borderBottom: idx < filtered.length - 1 ? `1px solid ${T.border}` : "none",
                      background: isSelected ? `${T.accent}08` : isHovered ? T.surfaceHover : "white",
                      transition: "background 0.1s", cursor: "default",
                    }}>
                    {/* Checkbox */}
                    <div style={{ width: 40, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Checkbox checked={isSelected} onChange={() => toggleRow(agent.id)} />
                    </div>

                    {/* Name */}
                    <div style={{ flex: "0 0 280px", display: "flex", alignItems: "center", gap: 10, overflow: "hidden" }}>
                      <AgentIcon name={agent.name} status={agent.status} />
                      <div style={{ overflow: "hidden" }}>
                        <div style={{ fontSize: 13, fontWeight: 500, color: T.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {agent.name}
                        </div>
                      </div>
                    </div>

                    {/* Official */}
                    <div style={{ flex: "0 0 140px", display: "flex", alignItems: "center" }}>
                      {agent.official ? <Icon.CheckCircleFilled /> : <Icon.Minus />}
                    </div>

                    {/* Owner */}
                    <div style={{ flex: 1, minWidth: 140, display: "flex", alignItems: "center", gap: 8 }}>
                      <Avatar name={agent.owner.name} color={agent.owner.avatar} size={24} />
                      <span style={{ fontSize: 13, color: T.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {agent.owner.name}
                      </span>
                    </div>

                    {/* Access */}
                    <div style={{ flex: 1, minWidth: 140, display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: T.textTertiary, display: "flex" }}>
                        {agent.access.type === "org" ? <Icon.Building /> : <Icon.Lock />}
                      </span>
                      <span style={{ fontSize: 13, color: T.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {agent.access.label}
                      </span>
                    </div>

                    {/* Last edited */}
                    <div style={{ flex: "0 0 130px" }}>
                      <span style={{ fontSize: 13, color: T.textTertiary }}>{agent.lastEdited}</span>
                    </div>

                    {/* Row menu */}
                    <div ref={el => rowMenuRefs.current[agent.id] = el} style={{ width: 44, display: "flex", justifyContent: "center", flexShrink: 0, position: "relative" }}>
                      <button onClick={(e) => { e.stopPropagation(); setActivePopover(menuOpen ? null : `row-${agent.id}`); }} style={{
                        width: 32, height: 32, borderRadius: 8, border: `1px solid ${menuOpen ? T.border : "transparent"}`,
                        background: menuOpen ? T.surfaceHover : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        cursor: "pointer", color: T.textSecondary,
                        opacity: isHovered || menuOpen ? 1 : 0, transition: "opacity 0.15s",
                      }}>
                        <Icon.DotsHorizontal />
                      </button>
                      {menuOpen && (
                        <div style={{ position: "absolute", top: "calc(100% + 4px)", right: 0, zIndex: 200, background: "white", border: `1px solid ${T.border}`, borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.14)" }}>
                          <RowMenuPopover agent={agent} onClose={closePopover} onAction={(action) => {
                            if (action === "official") {
                              setActivePopover(null);
                              setModalSuccess(false);
                              setModalLoading(false);
                              setOfficialModal({ agentId: agent.id, type: agent.official ? "unmark" : "mark" });
                            } else {
                              closePopover();
                            }
                          }} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Footer */}
            <div style={{
              display: "flex", alignItems: "center", padding: "12px 16px",
              borderTop: `1px solid ${T.border}`, background: T.surfaceHover,
            }}>
              <span style={{ fontSize: 13, color: T.textTertiary, flex: 1 }}>
                Showing {filtered.length} of {agents.length} agents
              </span>
              <div style={{ display: "flex", gap: 4 }}>
                {[
                  { label: "← Previous", disabled: true },
                  { label: "1", active: true },
                  { label: "Next →", disabled: true },
                ].map((p, i) => (
                  <button key={i} style={{
                    padding: "4px 10px", borderRadius: 6, border: `1px solid ${p.active ? T.accent : T.border}`,
                    background: p.active ? T.accent : "white", color: p.active ? "white" : p.disabled ? T.textDisabled : T.textPrimary,
                    cursor: p.disabled ? "not-allowed" : "pointer", fontSize: 13, fontWeight: p.active ? 500 : 400,
                  }}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Click-outside overlay */}
      {activePopover && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50 }} onClick={closePopover} />
      )}

      {/* Official status confirmation modal */}
      {officialModal && (
        <ConfirmModal
          type={officialModal.type}
          onCancel={closeModal}
          onConfirm={handleModalConfirm}
          loading={modalLoading}
          success={modalSuccess}
        />
      )}
    </div>
  );
}

export default function AgentsAdminPage() {
  return <AgentsAdminPageInner />;
}