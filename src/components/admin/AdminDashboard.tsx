"use client";

/**
 * =============================================================================
 * ADMIN DASHBOARD — single file
 * =============================================================================
 * One client component renders the entire admin experience:
 *
 *   /admin/login                      → login screen
 *   /admin                            → overview (stats, recent, quick actions)
 *   /admin/projects                   → project management (list + toggles)
 *   /admin/projects/new               → add project (+ GitHub import)
 *   /admin/projects/[id]/edit         → edit project
 *   /admin/settings                   → portfolio settings
 *
 * All data flows through Firebase (Auth + Firestore + Storage). Reads/writes
 * are additionally protected server-side by firestore.rules — the UI explicitly
 * checks the admin allowlist (NEXT_PUBLIC_ADMIN_EMAILS) so unauthorized
 * accounts see a dead end instead of half-working forms.
 *
 * Modes are driven by the pathname; Next.js page files under src/app/admin
 * just mount <AdminDashboard mode="..." />.
 * =============================================================================
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  browserLocalPersistence,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy as fsOrderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  type Timestamp,
} from "firebase/firestore";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import {
  getDb,
  getFirebaseAuth,
  getFirebaseStorage,
  isAdminEmail,
  isFirebaseConfigured,
  projectImagePath,
} from "@/lib/firebase";
import type {
  ProjectDoc,
  ProjectVisualVariant,
  SiteSettingsDoc,
} from "@/lib/types";

/* ============================================================================
 * Constants & helpers
 * ========================================================================== */

const COLLECTION = "projects";
const SETTINGS_DOC = "settings/site";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

const VISUALS: ProjectVisualVariant[] = ["dashboard", "calculator", "time", "quiz"];

const DEFAULT_ACCENTS = ["#2563EB", "#F5B942", "#1E293B", "#64748B"];

const emptySettings: Omit<SiteSettingsDoc, "updatedAt"> = {
  siteName: "Asif Web Developer",
  ownerName: "Muhammad Asif",
  role: "Web Developer",
  heroTitle: "ASIF WEB DEVELOPER",
  heroDescription:
    "I design and develop modern websites and web applications that turn ideas into digital experiences.",
  email: "",
  github: "",
  linkedin: "",
  location: "",
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(ms: number): string {
  if (!ms) return "—";
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function isErr(error: unknown): error is Error {
  return error instanceof Error;
}

function isManagedProjectImage(imageUrl: string, slug: string): boolean {
  const folder = projectImagePath(slug, "");
  return imageUrl.includes(folder) ||
    imageUrl.toLowerCase().includes(encodeURIComponent(folder).toLowerCase());
}

/** Human-facing wording for the Firebase error codes the admin will hit. */
function authErrorText(code: string): string {
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) {
    return "Incorrect email or password.";
  }
  if (code.includes("too-many-requests")) return "Too many attempts. Try again shortly.";
  if (code.includes("network")) return "Network error. Check your connection.";
  return "Sign in failed. Please try again.";
}

/* ============================================================================
 * Project form model
 * ========================================================================== */

type ProjectForm = {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  overview: string;
  category: string;
  tagline: string;
  technologies: string;
  goals: string;
  features: string;
  highlights: string;
  visual: ProjectVisualVariant;
  accent: string;
  liveUrl: string;
  githubUrl: string;
  imageUrl: string;
  logoUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
};

const emptyForm: ProjectForm = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  overview: "",
  category: "",
  tagline: "",
  technologies: "",
  goals: "",
  features: "",
  highlights: "",
  visual: "dashboard",
  accent: DEFAULT_ACCENTS[0],
  liveUrl: "",
  githubUrl: "",
  imageUrl: "",
  logoUrl: "",
  featured: false,
  published: false, // imports & new projects start as drafts — never auto-publish
  order: 99,
};

function formFromDoc(doc_: ProjectDoc): ProjectForm {
  return {
    title: doc_.title,
    slug: doc_.slug,
    shortDescription: doc_.shortDescription ?? "",
    description: doc_.description ?? "",
    overview: doc_.overview ?? "",
    category: doc_.category ?? "",
    tagline: doc_.tagline ?? "",
    technologies: (doc_.technologies ?? []).join(", "),
    goals: (doc_.goals ?? []).join("\n"),
    features: (doc_.features ?? []).join("\n"),
    highlights: (doc_.highlights ?? []).join("\n"),
    visual: doc_.visual ?? "dashboard",
    accent: doc_.accent ?? DEFAULT_ACCENTS[0],
    liveUrl: doc_.liveUrl ?? "",
    githubUrl: doc_.githubUrl ?? "",
    imageUrl: doc_.imageUrl ?? "",
    logoUrl: doc_.logoUrl ?? "",
    featured: Boolean(doc_.featured),
    published: Boolean(doc_.published),
    order: doc_.order ?? 99,
  };
}

function formToDoc(form: ProjectForm) {
  const list = (value: string) =>
    value.split("\n").map((line) => line.trim()).filter(Boolean);
  return {
    title: form.title.trim(),
    slug: form.slug.trim(),
    shortDescription: form.shortDescription.trim(),
    description: form.description.trim(),
    overview: form.overview.trim(),
    category: form.category.trim(),
    tagline: form.tagline.trim() || form.shortDescription.trim().slice(0, 140),
    technologies: form.technologies.split(",").map((t) => t.trim()).filter(Boolean),
    goals: list(form.goals),
    features: list(form.features),
    highlights: list(form.highlights),
    visual: form.visual,
    accent: form.accent,
    liveUrl: form.liveUrl.trim(),
    githubUrl: form.githubUrl.trim(),
    imageUrl: form.imageUrl.trim(),
    logoUrl: form.logoUrl.trim(),
    featured: form.featured,
    published: form.published,
    order: Number.isFinite(form.order) ? form.order : 99,
    updatedAt: serverTimestamp(),
  };
}

/* ============================================================================
 * Tiny UI primitives (kept local so this file stays self-contained)
 * ========================================================================== */

type Toast = { id: number; kind: "success" | "error" | "info"; text: string };

function Badge({ tone, children }: { tone: "green" | "amber" | "blue" | "gold"; children: ReactNode }) {
  const map = {
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    blue: "border-accent/30 bg-accent-soft text-accent-strong",
    gold: "border-gold/40 bg-gold-soft text-amber-700",
  } as const;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.18em] ${map[tone]}`}
    >
      {children}
    </span>
  );
}

function Spinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-muted">{label}</span>
      <div className="mt-1.5">{children}</div>
      {hint && !error && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && <span className="mt-1 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 disabled:opacity-50";

function AdminButton({
  children,
  onClick,
  variant = "primary",
  type = "button",
  disabled,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}) {
  const map = {
    primary: "bg-ink text-white hover:bg-accent",
    secondary: "border border-line-strong bg-paper text-ink hover:border-accent hover:text-accent",
    danger: "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
    ghost: "text-muted hover:text-ink",
  } as const;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${map[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

/* ============================================================================
 * Data operations (all Firestore/Storage calls live here)
 * ========================================================================== */

async function fetchProjects(): Promise<ProjectDoc[]> {
  const db = getDb();
  if (!db) throw new Error("Firebase is not configured.");
  const snap = await getDocs(query(collection(db, COLLECTION), fsOrderBy("order", "asc")));
  return snap.docs.map((d) => {
    const data = d.data() as Partial<ProjectDoc> & {
      createdAt?: Timestamp | number;
      updatedAt?: Timestamp | number;
    };
    const toDate = (v: Timestamp | number | undefined): number =>
      v == null ? 0 : typeof v === "number" ? v : (v.toMillis?.() ?? 0);
    return {
      order: 0,
      ...data,
      createdAt: toDate(data.createdAt),
      updatedAt: toDate(data.updatedAt),
    } as ProjectDoc;
  });
}

async function fetchSettings(): Promise<SiteSettingsDoc> {
  const db = getDb();
  if (!db) throw new Error("Firebase is not configured.");
  const snap = await getDoc(doc(db, SETTINGS_DOC));
  if (!snap.exists()) return { ...emptySettings, updatedAt: 0 };
  const data = snap.data() as Partial<SiteSettingsDoc> & { updatedAt?: Timestamp | number };
  return {
    ...emptySettings,
    ...(data as SiteSettingsDoc),
    updatedAt:
      typeof data.updatedAt === "number"
        ? data.updatedAt
        : ((data.updatedAt as Timestamp | undefined)?.toMillis?.() ?? 0),
  };
}

function validateForm(form: ProjectForm, existingSlugs: string[]): Record<string, string> {
  const errors: Record<string, string> = {};
  if (form.title.trim().length < 2) errors.title = "At least 2 characters.";
  if (!form.slug.trim()) errors.slug = "Slug is required.";
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim()))
    errors.slug = "Use lowercase letters, numbers and dashes (no spaces).";
  else if (existingSlugs.includes(form.slug.trim())) errors.slug = "This slug is already used by another project.";
  if (form.shortDescription.trim().length < 10) errors.shortDescription = "At least 10 characters.";
  if (form.description.trim().length < 40) errors.description = "Give at least 40 characters so the page reads like a case study.";
  if (form.category.trim().length < 2) errors.category = "Category is required.";
  if (form.liveUrl && !/^https?:\/\//i.test(form.liveUrl)) errors.liveUrl = "Must start with http:// or https://";
  if (form.githubUrl && !/^https?:\/\//i.test(form.githubUrl)) errors.githubUrl = "Must start with http:// or https://";
  return errors;
}

async function fetchGitHubRepo(repoUrl: string) {
  const match = repoUrl.trim().match(/^https?:\/\/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (!match) throw new Error("Enter a GitHub repository URL like https://github.com/owner/repo");
  const [, owner, repoRaw] = match;
  const repo = repoRaw.replace(/\.git$/, "");

  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (res.status === 404) throw new Error("Repository not found — is it public?");
  if (res.status === 403) throw new Error("GitHub API rate limit reached. Try again in a few minutes.");
  if (!res.ok) throw new Error(`GitHub responded with ${res.status}.`);
  const data = (await res.json()) as {
    name?: string;
    description?: string | null;
    homepage?: string | null;
    html_url?: string;
    language?: string | null;
   topics?: string[];
  };

  return {
    title: data.name ?? repo,
    description: data.description ?? "",
    githubUrl: data.html_url ?? repoUrl,
    liveUrl: data.homepage ?? "",
    technologies: [data.language, ...(data.topics ?? [])].filter(
      (entry): entry is string => Boolean(entry) && !["javascript", "typescript", "css", "html"].includes((entry ?? "").toLowerCase() || ""),
    ),
  };
}

/* ============================================================================
 * Main component
 * ========================================================================== */

export type AdminMode = "login" | "dashboard" | "projects" | "new" | "edit" | "settings";

export function AdminDashboard({
  mode = "dashboard",
  projectId,
}: {
  mode?: AdminMode;
  projectId?: string;
}) {
  const router = useRouter();

  /* ---- auth state ---- */
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mode_, setMode_] = useState<AdminMode>(mode);
  const setMode = useCallback((next: AdminMode) => {
    setMode_(next);
    if (next === "login") router.replace("/admin/login");
    else if (next !== mode_) router.replace(next === "projects" ? "/admin/projects" : `/admin/${next}` === "/admin/dashboard" ? "/admin" : `/admin/${next}`);
  }, [router, mode_]);

  /* ---- shared state ---- */
  const [projects, setProjects] = useState<ProjectDoc[] | null>(null);
  const [settings, setSettings] = useState<SiteSettingsDoc | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);
  const [routeBusy, setRouteBusy] = useState(false);

  const pushToast = useCallback((kind: Toast["kind"], text: string) => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev.slice(-3), { id, kind, text }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4200);
  }, []);

  /* ---- auth listener ---- */
  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      // Firebase env vars missing: mark ready in a microtask (async lifecycle,
      // satisfies the effect lint rule) so the login screen renders.
      queueMicrotask(() => setAuthReady(true));
      return;
    }
    setPersistence(auth, browserLocalPersistence).catch(() => undefined);
    const unsubscribe = onAuthStateChanged(auth, (next) => {
      setUser(next);
      setIsAdmin(isAdminEmail(next?.email));
      setAuthReady(true);
    });
    return unsubscribe;
  }, [mode_]);

  /* ---- route guard: bounce unauthenticated users to login ---- */
  useEffect(() => {
    if (!authReady) return;
    if (mode_ === "login") {
      if (user && isAdmin) router.replace("/admin");
      return;
    }
    if (!user) router.replace("/admin/login");
  }, [authReady, user, isAdmin, mode_, router]);

  /* ---- data loading ---- */
  useEffect(() => {
    if (!authReady || !user || !isAdmin || mode_ === "login") return;
    let cancelled = false;
    (async () => {
      setRouteBusy(true);
      try {
        if (mode_ === "settings") {
          setSettings(await fetchSettings());
        } else {
          setProjects(await fetchProjects());
        }
      } catch (error) {
        if (!cancelled) pushToast("error", isErr(error) ? error.message : "Unable to load data from Firestore.");
      } finally {
        if (!cancelled) setRouteBusy(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authReady, user, isAdmin, mode_, pushToast]);

  /* ======================================================================
   * RENDER
   * ==================================================================== */

  if (!isFirebaseConfigured()) {
    return (
      <Shell>
        <CalloutCard
          eyebrow="Setup required"
          title="Firebase is not configured"
          body={
            <>
              Add your Firebase web config keys to <code>.env.local</code> and restart the dev server. The exact keys and where to find them are in <code>.env.example</code> and the README.
            </>
          }
        />
      </Shell>
    );
  }

  if (mode_ === "login") {
    return <LoginScreen pushToast={pushToast} />;
  }

  if (!authReady) {
    return (
      <Shell>
        <LoadingPanel label="Checking your session…" />
      </Shell>
    );
  }

  if (!user) {
    return (
      <Shell>
        <LoadingPanel label="Redirecting to sign in…" />
      </Shell>
    );
  }

  if (!isAdmin) {
    return (
      <Shell user={user}>
        <CalloutCard
          eyebrow="Permission denied"
          title="This account is not an administrator"
          body={
            <>
              Signed in as <strong>{user.email}</strong>, but this email is not on the admin allowlist
              (<code>NEXT_PUBLIC_ADMIN_EMAILS</code>) and is therefore blocked by Firestore security rules.
            </>
          }
          footer={
            <AdminButton
              variant="secondary"
              onClick={() => signOut(getFirebaseAuth()!).then(() => router.replace("/admin/login"))}
            >
              Sign out
            </AdminButton>
          }
        />
      </Shell>
    );
  }

  return (
    <Shell user={user}>
      {routeBusy || (projects === null && mode_ !== "settings") || (mode_ === "settings" && settings === null) ? (
        <LoadingPanel
          label={
            mode_ === "projects" || mode_ === "dashboard"
              ? "Loading projects…"
              : mode_ === "settings"
                ? "Loading settings…"
                : "Loading…"
          }
        />
      ) : mode_ === "dashboard" ? (
        <Overview
          projects={projects!}
          go={setMode}
        />
      ) : mode_ === "projects" ? (
        <ProjectsList
          projects={projects!}
          onChanged={async () => setProjects(await fetchProjects())}
          pushToast={pushToast}
        />
      ) : mode_ === "new" || mode_ === "edit" ? (
        <ProjectEditor
          key={mode_ === "edit" ? projectId ?? "edit" : "new"}
          editing={mode_ === "edit"}
          projectId={projectId}
          projects={projects!}
          pushToast={pushToast}
          onDone={async () => {
            router.push("/admin/projects");
          }}
        />
      ) : (
        <SettingsEditor
          settings={settings!}
          pushToast={pushToast}
        />
      )}

      {/* Toasts */}
      <div aria-live="polite" className="pointer-events-none fixed bottom-5 right-5 z-[70] flex w-[min(24rem,calc(100vw-2.5rem))] flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto rounded-2xl border px-4 py-3 text-sm shadow-lift ${
                toast.kind === "success"
                  ? "border-emerald-200 bg-white text-emerald-800"
                  : toast.kind === "error"
                    ? "border-red-200 bg-white text-red-700"
                    : "border-line bg-white text-ink"
              }`}
            >
              {toast.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Shell>
  );
}

/* ============================================================================
 * Shell: header + sidebar navigation
 * ========================================================================== */

function Shell({ user, children }: { user?: User | null; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const nav = [
    { label: "Dashboard", href: "/admin" },
    { label: "Projects", href: "/admin/projects" },
    { label: "Settings", href: "/admin/settings" },
  ] as const;

  return (
    <div className="min-h-dvh bg-canvas">
      {/* Admin pages must never be indexed. */}
      <meta name="robots" content="noindex, nofollow" />

      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg border border-line p-2 text-ink lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                ) : (
                  <path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                )}
              </svg>
            </button>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight text-ink">ASIF WEB DEVELOPER</p>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-accent">Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <span className="hidden text-xs text-muted sm:inline" title={user.email ?? ""}>
                {user.email}
              </span>
            )}
            {user && (
              <AdminButton
                variant="secondary"
                onClick={() =>
                  signOut(getFirebaseAuth()!)
                    .then(() => router.replace("/admin/login"))
                    .catch(() => undefined)
                }
              >
                Logout
              </AdminButton>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <Sidebar nav={nav.map((item) => ({ ...item }))} menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
        <main id="main" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

function Sidebar({
  nav,
  menuOpen,
  onNavigate,
}: {
  nav: Array<{ label: string; href: string }>;
  menuOpen: boolean;
  onNavigate: () => void;
}) {
  return (
    <motion.aside
      initial={false}
      animate={{ opacity: 1 }}
      className={`${menuOpen ? "block" : "hidden"} fixed inset-x-4 top-20 z-30 rounded-2xl border border-line bg-paper p-2 shadow-lift lg:static lg:block lg:w-56 lg:shrink-0 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
      aria-label="Admin navigation"
    >
      <nav className="flex flex-col gap-1">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="rounded-xl px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-accent-soft hover:text-accent"
          >
            {item.label}
          </Link>
        ))}
        <span className="mt-2 border-t border-line pt-2" aria-hidden="true" />
        {["Messages", "Experience", "Skills"].map((label) => (
          <span
            key={label}
            className="cursor-not-allowed rounded-xl px-4 py-2.5 text-sm font-medium text-muted/60"
            title="Coming later"
          >
            {label}
          </span>
        ))}
      </nav>
    </motion.aside>
  );
}

/* ============================================================================
 * Login
 * ========================================================================== */

function LoginScreen({ pushToast }: { pushToast: (kind: Toast["kind"], text: string) => void }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const auth = getFirebaseAuth();
      if (!auth) throw new Error("Firebase is not configured.");
      await signInWithEmailAndPassword(auth, email.trim(), password);
      if (!isAdminEmail(email.trim())) {
        await signOut(auth);
        setError("This account is not an administrator.");
        setBusy(false);
        return;
      }
      await fetchSettings().catch(() => undefined); // warm Firestore permissions
      router.replace("/admin");
    } catch (err) {
      setError(isErr(err) ? authErrorText((err as Error & { code?: string }).code ?? err.message) : "Sign in failed.");
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-canvas px-4 py-16">
      <meta name="robots" content="noindex, nofollow" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-[1.75rem] border border-line bg-paper p-6 shadow-soft sm:p-8"
      >
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-accent">Admin access</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Firebase authentication for the portfolio CMS.</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
          <Field label="Email">
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Password">
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              className={inputClass}
            />
          </Field>

          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-accent disabled:opacity-60"
          >
            {busy && <Spinner />}
            {busy ? "Signing in…" : "Sign in"}
          </button>

          <button
            type="button"
            className="w-full text-center text-xs text-muted underline-offset-4 hover:text-accent hover:underline"
            onClick={() => {
              if (!email.trim()) {
                pushToast("info", "Enter your email first, then tap reset.");
                return;
              }
              sendPasswordResetEmail(getFirebaseAuth()!, email.trim())
                .then(() => pushToast("success", "Password reset email sent."))
                .catch(() => pushToast("error", "Could not send reset email."));
            }}
          >
            Forgot password?
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-line bg-canvas px-4 py-3 text-xs leading-relaxed text-muted">
          Only allowlisted emails (<code>NEXT_PUBLIC_ADMIN_EMAILS</code>) can sign in. Rights are enforced again by
          Firestore security rules, not just this screen.
        </div>
      </motion.div>
    </div>
  );
}

/* ============================================================================
 * Overview
 * ========================================================================== */

function Overview({ projects, go }: { projects: ProjectDoc[]; go: (mode: AdminMode) => void }) {
  const total = projects.length;
  const published = projects.filter((p) => p.published).length;
  const drafts = total - published;
  const featured = projects.filter((p) => p.featured).length;
  const recent = [...projects].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 5);

  const stats = [
    { label: "Total projects", value: total },
    { label: "Published", value: published },
    { label: "Drafts", value: drafts },
    { label: "Featured", value: featured },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-accent">Dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Portfolio overview</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-line bg-paper p-5 shadow-soft"
          >
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-muted">{stat.label}</p>
            <p className="mt-3 font-display text-4xl font-semibold text-ink">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl border border-line bg-paper p-6 shadow-soft" aria-labelledby="recent-heading">
          <h2 id="recent-heading" className="font-display text-xl font-semibold text-ink">Recent projects</h2>
          <ul className="mt-4 divide-y divide-line">
            {recent.length === 0 && <li className="py-3 text-sm text-muted">No projects yet.</li>}
            {recent.map((project) => (
              <li key={project.slug} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{project.title}</p>
                  <p className="text-xs text-muted">Updated {formatDate(project.updatedAt)}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {project.published ? <Badge tone="green">Published</Badge> : <Badge tone="amber">Draft</Badge>}
                  {project.featured && <Badge tone="gold">Featured</Badge>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-line bg-paper p-6 shadow-soft" aria-labelledby="quick-heading">
          <h2 id="quick-heading" className="font-display text-xl font-semibold text-ink">Quick actions</h2>
          <div className="mt-4 flex flex-col gap-2">
            <AdminButton onClick={() => go("new")}>Add project</AdminButton>
            <AdminButton variant="secondary" onClick={() => go("projects")}>Manage projects</AdminButton>
            <AdminButton variant="secondary" onClick={() => go("settings")}>Settings</AdminButton>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ============================================================================
 * Project list
 * ========================================================================== */

function ProjectsList({
  projects,
  onChanged,
  pushToast,
}: {
  projects: ProjectDoc[];
  onChanged: () => Promise<void>;
  pushToast: (kind: Toast["kind"], text: string) => void;
}) {
  const [deleting, setDeleting] = useState<ProjectDoc | null>(null);
  const [confirmText, setConfirmText] = useState("");
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const routerForNav = useRouter();

  async function toggle(project: ProjectDoc, patch: Partial<ProjectDoc>) {
    setBusySlug(project.slug);
    try {
      const db = getDb();
      if (!db) throw new Error("Firebase is not configured.");
      await updateDoc(doc(db, COLLECTION, project.slug), {
        ...patch,
        updatedAt: serverTimestamp(),
      });
      pushToast("success", "Changes saved.");
      await onChanged();
    } catch (error) {
      pushToast("error", isErr(error) ? error.message : "Update failed.");
    } finally {
      setBusySlug(null);
    }
  }

  async function move(project: ProjectDoc, direction: -1 | 1) {
    const sorted = [...projects].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex((p) => p.slug === project.slug);
    const swap = sorted[index + direction];
    if (!swap) return;
    setBusySlug(project.slug);
    try {
      const db = getDb();
      if (!db) throw new Error("Firebase is not configured.");
      const batch = writeBatch(db);
      batch.update(doc(db, COLLECTION, project.slug), { order: swap.order, updatedAt: serverTimestamp() });
      batch.update(doc(db, COLLECTION, swap.slug), { order: project.order, updatedAt: serverTimestamp() });
      await batch.commit();
      pushToast("success", "Order updated.");
      await onChanged();
    } catch (error) {
      pushToast("error", isErr(error) ? error.message : "Reorder failed.");
    } finally {
      setBusySlug(null);
    }
  }

  async function confirmDelete() {
    if (!deleting || confirmText.trim().toLowerCase() !== deleting.title.toLowerCase()) return;
    setBusySlug(deleting.slug);
    try {
      const db = getDb();
      const storage = getFirebaseStorage();
      if (!db) throw new Error("Firebase is not configured.");
      await deleteDoc(doc(db, COLLECTION, deleting.slug));
      let cleanupWarning = "";
      if (deleting.imageUrl && isManagedProjectImage(deleting.imageUrl, deleting.slug)) {
        if (!storage) {
          cleanupWarning = "Its image could not be cleaned up because Firebase Storage is unavailable.";
        } else {
          try {
            await deleteObject(ref(storage, deleting.imageUrl));
          } catch (error) {
            cleanupWarning = `Image cleanup failed: ${isErr(error) ? error.message : "Unknown Storage error."}`;
          }
        }
      }
      pushToast("success", cleanupWarning ? `Project deleted. ${cleanupWarning}` : "Project deleted successfully.");
      setDeleting(null);
      setConfirmText("");
      await onChanged();
    } catch (error) {
      pushToast("error", isErr(error) ? error.message : "Delete failed.");
    } finally {
      setBusySlug(null);
    }
  }

  const sorted = useMemo(() => [...projects].sort((a, b) => a.order - b.order), [projects]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-accent">Projects</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Project management</h1>
        </div>
        <AdminButton onClick={() => routerForNav.push("/admin/projects/new")}>+ Add project</AdminButton>
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line-strong bg-paper p-10 text-center">
          <p className="text-sm text-muted">No projects yet. Add your first one, or import it from GitHub.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {sorted.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-line bg-paper p-4 shadow-soft sm:p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex shrink-0 flex-col items-center gap-1 sm:pr-2">
                  <button
                    aria-label={`Move ${project.title} up`}
                    disabled={busySlug === project.slug}
                    onClick={() => move(project, -1)}
                    className="rounded-md border border-line px-1.5 text-xs text-muted hover:border-accent hover:text-accent disabled:opacity-40"
                  >
                    ↑
                  </button>
                  <span className="font-mono text-[0.65rem] text-muted">{project.order}</span>
                  <button
                    aria-label={`Move ${project.title} down`}
                    disabled={busySlug === project.slug}
                    onClick={() => move(project, 1)}
                    className="rounded-md border border-line px-1.5 text-xs text-muted hover:border-accent hover:text-accent disabled:opacity-40"
                  >
                    ↓
                  </button>
                </div>

                {project.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.imageUrl}
                    alt=""
                    loading="lazy"
                    className="h-16 w-24 shrink-0 rounded-xl border border-line object-cover"
                  />
                ) : (
                  <div
                    className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas font-mono text-[0.55rem] uppercase tracking-[0.2em]"
                    style={{ color: project.accent }}
                  >
                    {project.visual}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-semibold text-ink">{project.title}</h2>
                    {project.published ? <Badge tone="green">Published</Badge> : <Badge tone="amber">Draft</Badge>}
                    {project.featured && <Badge tone="gold">Featured</Badge>}
                  </div>
                  <p className="mt-0.5 truncate text-sm text-muted">{project.category} · updated {formatDate(project.updatedAt)}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <AdminButton
                    variant="ghost"
                    disabled={busySlug === project.slug}
                    onClick={() => toggle(project, { published: !project.published })}
                  >
                    {busySlug === project.slug ? <Spinner /> : project.published ? "Unpublish" : "Publish"}
                  </AdminButton>
                  <AdminButton variant="ghost" onClick={() => toggle(project, { featured: !project.featured })}>
                    {project.featured ? "Unfeature" : "Feature"}
                  </AdminButton>
                  <AdminButton variant="secondary" onClick={() => routerForNav.push(`/admin/projects/${project.slug}/edit`)}>
                    Edit
                  </AdminButton>
                  <AdminButton variant="ghost" onClick={() => window.open(`/projects/${project.slug}`, "_blank")}>
                    Preview
                  </AdminButton>
                  <AdminButton variant="danger" onClick={() => { setDeleting(project); setConfirmText(""); }}>
                    Delete
                  </AdminButton>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      )}

      {/* Delete confirmation modal */}
      <AnimatePresence>
        {deleting && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeleting(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md rounded-3xl border border-line bg-paper p-6 shadow-lift"
              onClick={(event) => event.stopPropagation()}
            >
              <h2 id="delete-title" className="font-display text-xl font-semibold text-ink">Delete project?</h2>
              <p className="mt-2 text-sm text-muted">
                “{deleting.title}” will be permanently removed. Type{" "}
                <strong className="text-ink">{deleting.title}</strong> to confirm.
              </p>
              <input
                autoFocus
                value={confirmText}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setConfirmText(e.target.value)}
                className={`${inputClass} mt-4`}
                placeholder={deleting.title}
                aria-label="Type the project title to confirm deletion"
              />
              <div className="mt-5 flex justify-end gap-2">
                <AdminButton variant="secondary" onClick={() => setDeleting(null)}>Cancel</AdminButton>
                <AdminButton
                  variant="danger"
                  disabled={confirmText.trim().toLowerCase() !== deleting.title.toLowerCase() || busySlug === deleting.slug}
                  onClick={confirmDelete}
                >
                  {busySlug === deleting.slug && <Spinner />} Delete project
                </AdminButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================================
 * Project editor (create & edit) — includes GitHub import + image upload
 * ========================================================================== */

function ProjectEditor({
  editing,
  projectId,
  projects,
  pushToast,
  onDone,
}: {
  editing: boolean;
  projectId?: string;
  projects: ProjectDoc[];
  pushToast: (kind: Toast["kind"], text: string) => void;
  onDone: () => void;
}) {
  const existingDoc = editing ? projects.find((p) => p.slug === projectId) : undefined;
  const [form, setForm] = useState<ProjectForm>(existingDoc ? formFromDoc(existingDoc) : emptyForm);
  const [loaded, setLoaded] = useState(!editing);
  const [busy, setBusy] = useState(false);
  const [saveLabel, setSaveLabel] = useState("Saving…");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const slugTouched = useRef(editing);

  /* GitHub import */
  const [repoUrl, setRepoUrl] = useState("");
  const [importing, setImporting] = useState(false);

  /* Image upload */
  const fileInput = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!editing || loaded || existingDoc) return;
    // On a hard reload of /edit, `projects` may still be empty — fetch the one doc.
    let cancelled = false;
    (async () => {
      try {
        const db = getDb();
        if (!db) throw new Error("Firebase is not configured.");
        const snap = await getDoc(doc(db, COLLECTION, projectId!));
        if (cancelled) return;
        if (!snap.exists()) {
          pushToast("error", "Project not found.");
          onDone();
          return;
        }
        const data = snap.data() as Partial<ProjectDoc> & { createdAt?: Timestamp; updatedAt?: Timestamp };
        const toDate = (v?: Timestamp | number) => (v == null ? 0 : typeof v === "number" ? v : v.toMillis());
        setForm(formFromDoc({ ...(data as ProjectDoc), createdAt: toDate(data.createdAt), updatedAt: toDate(data.updatedAt) }));
      } catch (error) {
        pushToast("error", isErr(error) ? error.message : "Unable to load this project.");
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [editing, loaded, existingDoc, projectId, pushToast, onDone]);

  const set = <K extends keyof ProjectForm>(key: K, value: ProjectForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const otherSlugs = useMemo(
    () => projects.filter((p) => p.slug !== projectId).map((p) => p.slug),
    [projects, projectId],
  );

  function onTitleChange(value: string) {
    set("title", value);
    if (!slugTouched.current) set("slug", slugify(value));
  }

  async function runImport() {
    setImporting(true);
    try {
      const data = await fetchGitHubRepo(repoUrl);
      setForm((prev) => ({
        ...prev,
        title: data.title || prev.title,
        slug: slugTouched.current ? prev.slug : slugify(data.title || ""),
        shortDescription: prev.shortDescription || data.description.slice(0, 200),
        description: prev.description || data.description,
        githubUrl: data.githubUrl,
        liveUrl: prev.liveUrl || data.liveUrl,
        technologies: prev.technologies || data.technologies.join(", "),
      }));
      pushToast("success", "Repository imported. Review the fields before saving — it stays a draft.");
    } catch (error) {
      pushToast("error", isErr(error) ? error.message : "GitHub repository could not be imported.");
    } finally {
      setImporting(false);
    }
  }

  async function onImagePicked(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      pushToast("error", "Use a JPEG, PNG, WebP or AVIF image.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      pushToast("error", "Image is larger than 5 MB.");
      return;
    }
    const slug = form.slug.trim() || slugify(form.title) || "untitled";
    setUploading(true);
    try {
      const storage = getFirebaseStorage();
      if (!storage) throw new Error("Firebase is not configured.");
      const path = projectImagePath(slug, `${Date.now()}-${file.name}`);
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, file, { contentType: file.type });
      const url = await getDownloadURL(storageRef);
      setForm((prev) => ({ ...prev, imageUrl: url }));
      pushToast("success", "Image uploaded. Saved with the project on Save.");
    } catch (error) {
      pushToast("error", isErr(error) ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    const found = validateForm(form, otherSlugs);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      pushToast("error", "Fix the highlighted fields first.");
      return;
    }
    setBusy(true);
    setSaveLabel(editing ? "Updating project…" : "Creating project…");
    try {
      const db = getDb();
      if (!db) throw new Error("Firebase is not configured.");
      const payload = formToDoc(form);
      if (editing && existingDoc) {
        await updateDoc(doc(db, COLLECTION, existingDoc.slug), payload);
        pushToast("success", "Project updated successfully.");
      } else {
        const projectRef = doc(db, COLLECTION, payload.slug);
        await runTransaction(db, async (transaction) => {
          const existing = await transaction.get(projectRef);
          if (existing.exists()) {
            throw new Error("A project with this slug already exists.");
          }
          transaction.set(projectRef, {
            ...payload,
            createdAt: serverTimestamp(),
          });
        });
        pushToast("success", "Project created successfully.");
      }
      onDone();
    } catch (error) {
      const message = isErr(error) ? error.message : "Save failed.";
      pushToast("error", message.includes("permission") ? "Permission denied — check your admin account." : message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-6" noValidate>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-accent">
            {editing ? "Edit project" : "Add project"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            {editing ? form.title || "Edit project" : "New project"}
          </h1>
        </div>
        <div className="flex gap-2">
          <AdminButton variant="secondary" onClick={onDone}>Cancel</AdminButton>
          <AdminButton type="submit" disabled={busy} onClick={() => undefined}>
            {busy && <Spinner />} {busy ? saveLabel : editing ? "Save changes" : "Create project"}
          </AdminButton>
        </div>
      </div>

      {!editing && (
        <section className="rounded-3xl border border-line bg-paper p-5 shadow-soft" aria-labelledby="gh-heading">
          <h2 id="gh-heading" className="font-display text-lg font-semibold text-ink">Import from GitHub</h2>
          <p className="mt-1 text-sm text-muted">Optional. Pull name, description and links from a public repository, then review everything before saving.</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              value={repoUrl}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/owner/repository"
              className={inputClass}
              aria-label="GitHub repository URL"
            />
            <AdminButton variant="secondary" disabled={importing || !repoUrl.trim()} onClick={runImport} className="shrink-0">
              {importing && <Spinner />} {importing ? "Importing…" : "Import project"}
            </AdminButton>
          </div>
        </section>
      )}

      <section className="grid gap-5 rounded-3xl border border-line bg-paper p-5 shadow-soft sm:grid-cols-2 sm:p-6">
        <Field label="Project name" error={errors.title}>
          <input value={form.title} onChange={(e) => onTitleChange(e.target.value)} className={inputClass} required />
        </Field>
        <Field
          label="Slug"
          error={errors.slug}
          hint={editing ? "Project URLs stay fixed after creation." : "Used in the public URL: /projects/your-slug"}
        >
          <input
            value={form.slug}
            onChange={(e) => {
              slugTouched.current = true;
              set("slug", slugify(e.target.value));
            }}
            readOnly={editing}
            className={`${inputClass} font-mono text-xs`}
            required
          />
        </Field>
        <Field label="Category" error={errors.category}>
          <input value={form.category} onChange={(e) => set("category", e.target.value)} className={inputClass} placeholder="Automotive platform" />
        </Field>
        <Field label="Display order" hint="Lower numbers appear first publicly.">
          <input
            type="number"
            min={1}
            max={500}
            value={form.order}
            onChange={(e) => set("order", Number(e.target.value))}
            className={inputClass}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Short description" error={errors.shortDescription} hint="One-liner used on cards and the ledger.">
            <textarea
              value={form.shortDescription}
              onChange={(e) => set("shortDescription", e.target.value)}
              rows={2}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Full description" error={errors.description} hint="Main narrative shown on the project page.">
            <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={5} className={inputClass} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Tagline (optional)">
            <input value={form.tagline} onChange={(e) => set("tagline", e.target.value)} className={inputClass} placeholder="Defaults to the short description" />
          </Field>
        </div>
      </section>

      <section className="grid gap-5 rounded-3xl border border-line bg-paper p-5 shadow-soft sm:grid-cols-2 sm:p-6">
        <Field label="Technologies" hint="Comma-separated.">
          <input value={form.technologies} onChange={(e) => set("technologies", e.target.value)} className={inputClass} placeholder="Next.js, Firebase, TypeScript" />
        </Field>
        <Field label="Features" hint="One per line.">
          <textarea value={form.features} onChange={(e) => set("features", e.target.value)} rows={3} className={inputClass} />
        </Field>
        <Field label="Goals" hint="One per line.">
          <textarea value={form.goals} onChange={(e) => set("goals", e.target.value)} rows={3} className={inputClass} />
        </Field>
        <Field label="Development highlights" hint="One per line.">
          <textarea value={form.highlights} onChange={(e) => set("highlights", e.target.value)} rows={3} className={inputClass} />
        </Field>
      </section>

      <section className="grid gap-5 rounded-3xl border border-line bg-paper p-5 shadow-soft sm:grid-cols-2 sm:p-6">
        <Field label="Live URL" error={errors.liveUrl}>
          <input value={form.liveUrl} onChange={(e) => set("liveUrl", e.target.value)} className={inputClass} placeholder="https://…" inputMode="url" />
        </Field>
        <Field label="GitHub URL" error={errors.githubUrl}>
          <input value={form.githubUrl} onChange={(e) => set("githubUrl", e.target.value)} className={inputClass} placeholder="https://github.com/…" inputMode="url" />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Project image" hint="JPEG, PNG, WebP or AVIF · up to 5 MB · stored in Cloud Storage under portfolio/projects/&lt;slug&gt;/">
            <div className="flex flex-wrap items-center gap-3">
              {form.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.imageUrl} alt="Project image preview" className="h-20 w-32 rounded-xl border border-line object-cover" />
              ) : (
                <div className="flex h-20 w-32 items-center justify-center rounded-xl border border-dashed border-line-strong bg-canvas text-xs text-muted">No image</div>
              )}
              <input
                ref={fileInput}
                type="file"
                accept={ALLOWED_IMAGE_TYPES.join(",")}
                className="hidden"
                onChange={onImagePicked}
                aria-label="Choose project image"
              />
              <AdminButton variant="secondary" disabled={uploading} onClick={() => fileInput.current?.click()}>
                {uploading && <Spinner />} {uploading ? "Uploading…" : form.imageUrl ? "Replace image" : "Upload image"}
              </AdminButton>
              {form.imageUrl && (
                <AdminButton variant="ghost" disabled={uploading} onClick={() => set("imageUrl", "")}>
                  Remove
                </AdminButton>
              )}
            </div>
          </Field>
        </div>

        <div className="sm:col-span-2 grid gap-5 sm:grid-cols-2">
          <Field label="Visual variant" hint="Which generated scene the public page uses.">
            <select value={form.visual} onChange={(e: ChangeEvent<HTMLSelectElement>) => set("visual", e.target.value as ProjectVisualVariant)} className={inputClass}>
              {VISUALS.map((variant) => (
                <option key={variant} value={variant}>{variant}</option>
              ))}
            </select>
          </Field>
          <Field label="Accent colour">
            <div className="flex items-center gap-3">
              <input type="color" value={form.accent} onChange={(e) => set("accent", e.target.value)} className="h-11 w-14 cursor-pointer rounded-lg border border-line" aria-label="Accent colour" />
              <span className="font-mono text-xs text-muted">{form.accent}</span>
            </div>
          </Field>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-6 rounded-3xl border border-line bg-paper p-5 shadow-soft sm:p-6">
        <label className="flex items-center gap-3 text-sm text-ink">
          <input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} className="h-4 w-4 rounded accent-[color:var(--accent)]" />
          Published — visible on the public portfolio
        </label>
        <label className="flex items-center gap-3 text-sm text-ink">
          <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4 rounded accent-[color:var(--accent)]" />
          Featured — highlighted on the homepage
        </label>
      </section>
    </form>
  );
}

/* ============================================================================
 * Settings
 * ========================================================================== */

function SettingsEditor({
  settings,
  pushToast,
}: {
  settings: SiteSettingsDoc;
  pushToast: (kind: Toast["kind"], text: string) => void;
}) {
  const [form, setForm] = useState<Omit<SiteSettingsDoc, "updatedAt">>(() => ({
    ...settings,
    updatedAt: undefined,
  }) as Omit<SiteSettingsDoc, "updatedAt">);
  const [busy, setBusy] = useState(false);

  const fields: Array<{ key: keyof Omit<SiteSettingsDoc, "updatedAt">; label: string; type?: string }> = [
    { key: "siteName", label: "Site name" },
    { key: "ownerName", label: "Owner name" },
    { key: "role", label: "Role" },
    { key: "heroTitle", label: "Hero title" },
    { key: "heroDescription", label: "Hero description" },
    { key: "email", label: "Email", type: "email" },
    { key: "github", label: "GitHub URL" },
    { key: "linkedin", label: "LinkedIn URL" },
    { key: "location", label: "Location" },
  ];

  async function save(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      const db = getDb();
      if (!db) throw new Error("Firebase is not configured.");
      await setDoc(doc(db, SETTINGS_DOC), { ...form, updatedAt: serverTimestamp() }, { merge: true });
      pushToast("success", "Changes saved.");
    } catch (error) {
      pushToast("error", isErr(error) ? error.message : "Could not save settings.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-6" noValidate>
      <div>
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-accent">Settings</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Portfolio settings</h1>
        <p className="mt-2 text-sm text-muted">Stored in Firestore at <code>settings/site</code>. Published keys are readable by anyone — never put secrets here.</p>
      </div>

      <section className="grid gap-5 rounded-3xl border border-line bg-paper p-5 shadow-soft sm:grid-cols-2 sm:p-6">
        {fields.map((field) => (
          <Field key={field.key} label={field.label}>
            <input
              type={field.type ?? "text"}
              value={form[field.key]}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setForm((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              className={inputClass}
            />
          </Field>
        ))}
      </section>

      <AdminButton type="submit" disabled={busy}>
        {busy && <Spinner />} {busy ? "Saving…" : "Save settings"}
      </AdminButton>
    </form>
  );
}

/* ============================================================================
 * Shared panels
 * ========================================================================== */

function LoadingPanel({ label }: { label: string }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 rounded-3xl border border-line bg-paper shadow-soft" role="status">
      <Spinner className="h-6 w-6 text-accent" />
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

function CalloutCard({
  eyebrow,
  title,
  body,
  footer,
}: {
  eyebrow: string;
  title: string;
  body: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-[1.75rem] border border-line bg-paper p-6 shadow-soft sm:p-8">
      <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h1 className="mt-3 font-display text-2xl font-semibold text-ink">{title}</h1>
      <div className="mt-3 text-sm leading-relaxed text-muted">{body}</div>
      {footer && <div className="mt-6">{footer}</div>}
    </div>
  );
}
