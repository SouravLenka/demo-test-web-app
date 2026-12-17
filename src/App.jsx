import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useParams } from "react-router-dom";

function AppShell({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/">northstar<span>•</span></Link>
        <p className="sidebar-label">WORKSPACE</p>
        <nav aria-label="Main navigation">
          <NavLink to="/dashboard">Overview</NavLink>
          <NavLink to="/users">Team members</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <span className="avatar">DT</span>
          <div><strong>Demo Tester</strong><small>Local workspace</small></div>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <span>Workspace / Demo</span>
          <Link to="/login" className="topbar-link">Sign in</Link>
        </header>
        {children}
      </main>
    </div>
  );
}

function HomePage() {
  return (
    <AppShell>
      <section className="hero">
        <p className="eyebrow">BUGSCOUT TEST ENVIRONMENT</p>
        <h1>Make your team's work feel effortless.</h1>
        <p className="hero-copy">A small multi-page workspace with routes, forms, components and local API endpoints for testing source-aware QA.</p>
        <div className="hero-actions">
          <Link className="button primary" to="/dashboard">Open dashboard</Link>
          <Link className="button secondary" to="/users">Explore team</Link>
        </div>
      </section>
      <img className="team-banner" src="/missing-team-photo.png" />
      <section className="feature-grid">
        <article className="feature-card"><span>01</span><h2>Clear overview</h2><p>Review the current workspace at a glance.</p></article>
        <article className="feature-card"><span>02</span><h2>People directory</h2><p>Browse team profiles and role information.</p></article>
        <article className="feature-card"><span>03</span><h2>Simple settings</h2><p>Explore a small settings and preferences page.</p></article>
      </section>
    </AppShell>
  );
}

function DashboardPage() {
  const [health, setHealth] = useState("Checking local API…");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Health check failed");
        return response.json();
      })
      .then((data) => {
        if (data.status !== "ok") throw new Error("Unexpected health response");
        setHealth("All systems operational");
      })
      .catch(() => setHealth("API unavailable"));

    return () => controller.abort();
  }, []);

  return (
    <AppShell>
      <section className="page-heading">
        <p className="eyebrow">MONDAY, 09:41 AM</p>
        <h1>Good morning, Tester</h1>
        <p>Here is what's happening in your workspace today.</p>
      </section>
      <section className="stats-grid">
        <article className="stat-card"><span>Team members</span><strong>12</strong><small>Across 3 departments</small></article>
        <article className="stat-card"><span>Open projects</span><strong>08</strong><small>2 updated this week</small></article>
        <article className="stat-card"><span>API status</span><strong className="status-text">{health}</strong><small>Local development service</small></article>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest updates from your team</p></div><button className="icon-button" type="button"></button></div>
        <div className="activity-row"><span className="activity-dot"></span><div><strong>Avery updated the workspace</strong><small>12 minutes ago</small></div></div>
        <div className="activity-row"><span className="activity-dot purple"></span><div><strong>Morgan joined the design project</strong><small>Yesterday</small></div></div>
        <div className="activity-row"><span className="activity-dot orange"></span><div><strong>Taylor shared a project update</strong><small>Monday</small></div></div>
      </section>
      <div className="wide-demo-strip">Intentional layout stress-test region — this wide content is included to help detect horizontal overflow.</div>
      <p className="small-note">Need help? Visit the <Link to="/missing-page">help center</Link>.</p>
    </AppShell>
  );
}

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/users", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load team members");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.users)) {
          throw new Error("The team service returned an invalid response.");
        }
        setUsers(data.users);
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      });

    return () => controller.abort();
  }, []);

  return (
    <AppShell>
      <section className="page-heading split-heading">
        <div><p className="eyebrow">PEOPLE</p><h1>Team members</h1><p>Manage the people in your workspace.</p></div>
        <Link className="button primary" to="/login">Invite a member</Link>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h2>All members</h2><p>{users.length} people in this demo workspace</p></div></div>
        {error && <p role="alert" className="error-text">{error}</p>}
        {users.map((user) => (
          <Link className="user-row" to={`/users/${user.id}`} key={user.id}>
            <span className="avatar">{user.name.split(" ").map((part) => part[0]).join("")}</span>
            <span className="user-info"><strong>{user.name}</strong><small>{user.email}</small></span>
            <span className="role-pill">{user.role}</span>
            <span className="user-status">{user.status}</span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}

function UserDetailPage() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/users/${encodeURIComponent(userId)}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("This team member could not be found.");
        return response.json();
      })
      .then((data) => {
        if (!data || typeof data.name !== "string" || typeof data.email !== "string") {
          throw new Error("The team service returned an invalid profile.");
        }
        setUser(data);
      })
      .catch((error) => {
        if (error.name !== "AbortError") setMessage(error.message);
      });

    return () => controller.abort();
  }, [userId]);

  return (
    <AppShell>
      <p className="eyebrow">PEOPLE / PROFILE</p>
      <section className="panel profile-panel">
        {user ? <><span className="avatar large">{user.name.split(" ").map((part) => part[0]).join("")}</span><h1>{user.name}</h1><p>{user.email}</p><p>{user.role} · {user.status}</p></> : <p>{message || "Loading profile…"}</p>}
        <Link className="button secondary" to="/users">Back to team</Link>
      </section>
    </AppShell>
  );
}

function LoginPage() {
  const [email, setEmail] = useState("demo@example.test");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setFeedback("Signing in…");
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setFeedback(data.message || "Sign-in was unsuccessful. Please check your details.");
        return;
      }
      setFeedback(data.message || "Demo sign-in accepted.");
    } catch {
      setFeedback("The local demo API could not be reached.");
    }
  }

  return (
    <AppShell>
      <section className="form-layout">
        <div><p className="eyebrow">WELCOME BACK</p><h1>Sign in to Northstar</h1><p>Use any non-empty password. This is a local-only demo; no real account is created.</p></div>
        <form className="panel form-panel" method="post" onSubmit={handleLogin}>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          <button className="button primary full-width" type="submit">Sign in</button>
          {feedback && <p role="status" className="feedback">{feedback}</p>}
        </form>
      </section>
    </AppShell>
  );
}

function SettingsPage() {
  const [compact, setCompact] = useState(false);
  const [updates, setUpdates] = useState(true);
  return (
    <AppShell>
      <section className="page-heading"><p className="eyebrow">PREFERENCES</p><h1>Settings</h1><p>Manage your local demo preferences.</p></section>
      <section className="panel settings-panel">
        <label className="setting-row"><span><strong>Compact layout</strong><small>Reduce spacing between workspace elements.</small></span><input type="checkbox" checked={compact} onChange={(event) => setCompact(event.target.checked)} /></label>
        <label className="setting-row"><span><strong>Email updates</strong><small>Receive product announcements in this demo.</small></span><input type="checkbox" checked={updates} onChange={(event) => setUpdates(event.target.checked)} /></label>
        <p className="small-note">Compact layout is {compact ? "enabled" : "disabled"}; email updates are {updates ? "enabled" : "disabled"}.</p>
      </section>
    </AppShell>
  );
}

function NotFoundPage() {
  return <AppShell><section className="page-heading"><p className="eyebrow">404</p><h1>Page not found</h1><p>This route does not exist in the demo application.</p><Link className="button primary" to="/">Return home</Link></section></AppShell>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/users/:userId" element={<UserDetailPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}