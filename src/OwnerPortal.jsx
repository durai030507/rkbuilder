import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./OwnerPortal.css";

function RKLogo() {
  return (
    <svg className="rk-logo" viewBox="0 0 120 120" role="img" aria-label="RK Builder logo">
      <defs>
        <linearGradient id="rkGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="rkDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b1f3a" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>

      <rect x="6" y="6" width="108" height="108" rx="26" fill="url(#rkDark)" stroke="url(#rkGold)" strokeWidth="3" />
      <path d="M22 50 L60 24 L98 50" fill="none" stroke="url(#rkGold)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 58 L60 42 L86 58" fill="none" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <text x="60" y="88" textAnchor="middle" fontFamily="Georgia, serif" fontSize="40" fontWeight="800" letterSpacing="2" fill="url(#rkGold)">
        RK
      </text>
      <path d="M28 98 H92" stroke="url(#rkGold)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function VillaBackground() {
  return (
    <div className="villa-bg" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="48%" stopColor="#07142d" />
            <stop offset="100%" stopColor="#12315e" />
          </linearGradient>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pool" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14532d" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#020617" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#020617" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.42" />
          </linearGradient>
        </defs>

        <rect width="1600" height="900" fill="url(#sky)" />
        <circle cx="1320" cy="130" r="150" fill="url(#moonGlow)" />
        <circle cx="1320" cy="130" r="44" fill="#fde68a" opacity="0.92" />

        <g fill="#ffffff" opacity="0.72">
          <circle cx="120" cy="90" r="2" /><circle cx="260" cy="150" r="2.4" /><circle cx="430" cy="80" r="1.8" />
          <circle cx="610" cy="130" r="2" /><circle cx="780" cy="70" r="1.6" /><circle cx="980" cy="150" r="2.2" />
          <circle cx="1120" cy="90" r="1.8" /><circle cx="1460" cy="210" r="2" /><circle cx="1500" cy="80" r="1.6" />
        </g>

        <path d="M0 470 C220 390 360 430 560 380 C760 330 920 410 1130 370 C1320 335 1450 390 1600 350 L1600 900 L0 900 Z" fill="#0f172a" opacity="0.58" />

        <g>
          <rect x="520" y="370" width="560" height="300" rx="18" fill="#0f172a" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="3" />
          <rect x="405" y="430" width="190" height="240" rx="16" fill="#111827" stroke="#f59e0b" strokeOpacity="0.35" strokeWidth="3" />
          <rect x="1005" y="430" width="190" height="240" rx="16" fill="#111827" stroke="#f59e0b" strokeOpacity="0.35" strokeWidth="3" />

          <path d="M500 372 L800 282 L1100 372" fill="none" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M390 432 L500 372 L610 432" fill="none" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
          <path d="M990 432 L1100 372 L1210 432" fill="none" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />

          <g fill="#fbbf24">
            <rect x="565" y="415" width="72" height="92" rx="8" opacity="0.92" />
            <rect x="665" y="415" width="72" height="92" rx="8" opacity="0.82" />
            <rect x="863" y="415" width="72" height="92" rx="8" opacity="0.9" />
            <rect x="963" y="415" width="72" height="92" rx="8" opacity="0.8" />
            <rect x="445" y="475" width="52" height="72" rx="7" opacity="0.82" />
            <rect x="523" y="475" width="52" height="72" rx="7" opacity="0.7" />
            <rect x="1045" y="475" width="52" height="72" rx="7" opacity="0.78" />
            <rect x="1123" y="475" width="52" height="72" rx="7" opacity="0.68" />
          </g>

          <g stroke="#fde68a" strokeWidth="4" opacity="0.75">
            <path d="M555 535 H1045" />
            <path d="M575 535 V565 M635 535 V565 M695 535 V565 M755 535 V565 M815 535 V565 M875 535 V565 M935 535 V565 M995 535 V565" />
          </g>

          <rect x="758" y="545" width="84" height="125" rx="10" fill="#020617" stroke="#f59e0b" strokeWidth="3" />
          <circle cx="828" cy="610" r="5" fill="#f59e0b" />
          <path d="M730 670 H870 L910 720 H690 Z" fill="#f59e0b" opacity="0.22" />
        </g>

        <g stroke="#020617" strokeWidth="16" strokeLinecap="round" opacity="0.88">
          <path d="M300 700 C285 590 300 500 345 430" fill="none" />
          <path d="M1300 700 C1315 590 1300 500 1255 430" fill="none" />
        </g>
        <g stroke="#14532d" strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.95">
          <path d="M345 430 C285 390 225 395 180 435" />
          <path d="M345 430 C320 365 360 320 420 300" />
          <path d="M345 430 C405 390 465 395 510 435" />
          <path d="M1255 430 C1195 390 1135 395 1090 435" />
          <path d="M1255 430 C1280 365 1240 320 1180 300" />
          <path d="M1255 430 C1315 390 1375 395 1420 435" />
        </g>

        <path d="M0 690 C300 640 520 700 800 675 C1080 650 1320 700 1600 655 L1600 900 L0 900 Z" fill="url(#lawn)" />
        <ellipse cx="800" cy="765" rx="360" ry="72" fill="url(#pool)" opacity="0.9" />
        <ellipse cx="800" cy="750" rx="300" ry="42" fill="#bae6fd" opacity="0.18" />

        <g fill="#fde68a">
          <circle cx="620" cy="720" r="7" /><circle cx="700" cy="742" r="6" /><circle cx="900" cy="742" r="6" /><circle cx="980" cy="720" r="7" />
          <circle cx="470" cy="705" r="6" /><circle cx="1130" cy="705" r="6" />
        </g>

        <rect width="1600" height="900" fill="url(#shade)" />
      </svg>
    </div>
  );
}

export default function OwnerPortal() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("enquiries");
  const [enquiries, setEnquiries] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Home Construction");
  const [status, setStatus] = useState("Ongoing");
  const [location, setLocation] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [editingUpdate, setEditingUpdate] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setChecking(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      loadEnquiries();
      loadUpdates();
    }
  }, [user]);

  async function loadEnquiries() {
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    setEnquiries(data || []);
  }

  async function loadUpdates() {
    const { data } = await supabase
      .from("site_updates")
      .select("*")
      .order("created_at", { ascending: false });

    setUpdates(data || []);
  }

  async function handleLogin(e) {
    e.preventDefault();
    setLoginError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setLoginError("Wrong email or password. Please try again.");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  async function updateStatus(id, statusValue) {
    await supabase.from("enquiries").update({ status: statusValue }).eq("id", id);
    loadEnquiries();
  }

  async function deleteEnquiry(id) {
    if (!window.confirm("Delete this enquiry?")) return;
    await supabase.from("enquiries").delete().eq("id", id);
    loadEnquiries();
  }

  function resetForm() {
    setTitle("");
    setDescription("");
    setCategory("Home Construction");
    setStatus("Ongoing");
    setLocation("");
    setFile(null);
    setEditingUpdate(null);
  }

  function startEdit(update) {
    setEditingUpdate(update);
    setTitle(update.title || "");
    setDescription(update.description || "");
    setCategory(update.category || "Home Construction");
    setStatus(update.status || "Ongoing");
    setLocation(update.location || "");
    setFile(null);
    setMessage("Editing selected update. Choose a new file only if you want to replace the current photo or video.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    resetForm();
    setMessage("Editing cancelled.");
  }

  async function handleUpload(e) {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setMessage("Please fill the title and description.");
      return;
    }

    if (!editingUpdate && !file) {
      setMessage("Please choose a photo or video first.");
      return;
    }

    setUploading(true);
    setMessage("");

    try {
      let mediaUrl = editingUpdate?.media_url || "";
      let mediaType = editingUpdate?.media_type || "image";

      if (file) {
        mediaType = file.type.startsWith("video") ? "video" : "image";
        const ext = file.name.split(".").pop();
        const path = `updates/${Date.now()}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("site-updates")
          .upload(path, file);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("site-updates")
          .getPublicUrl(path);

        mediaUrl = urlData.publicUrl;
      }

      const payload = {
        title: title.trim(),
        description: description.trim(),
        category,
        status,
        location: location.trim() || "Chennai",
        media_url: mediaUrl,
        media_type: mediaType,
      };

      let resultError = null;

      if (editingUpdate) {
        const { error } = await supabase
          .from("site_updates")
          .update(payload)
          .eq("id", editingUpdate.id);

        resultError = error;
      } else {
        const { error } = await supabase
          .from("site_updates")
          .insert([payload]);

        resultError = error;
      }

      if (resultError) throw resultError;

      setMessage(editingUpdate ? "Update edited successfully." : "Update published successfully.");
      resetForm();
      loadUpdates();
    } catch (error) {
      setMessage(error.message);
    }

    setUploading(false);
  }

  async function deleteUpdate(update) {
    if (!window.confirm("Delete this update?")) return;

    const path = update.media_url?.split("/site-updates/")[1];
    if (path) await supabase.storage.from("site-updates").remove([path]);

    await supabase.from("site_updates").delete().eq("id", update.id);
    loadUpdates();
  }

  if (checking) return <div className="portal-loading">Loading...</div>;

  if (!user) {
    return (
      <div className="owner-login">
        <VillaBackground />

        <div className="login-card">
          <RKLogo />
          <h1 className="brand-name">RK BUILDER</h1>
          <h2>Owner Login</h2>
          <p>Sign in to manage your website</p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Owner email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {loginError && <p className="error-text">{loginError}</p>}
            <button type="submit">Login</button>
          </form>

          <a className="back-link" href="/">← Back to website</a>
        </div>
      </div>
    );
  }

  const newCount = enquiries.filter((e) => (e.status || "New") === "New").length;

  return (
    <div className="owner-dashboard">
      <VillaBackground />

      <header className="dashboard-header">
        <div className="owner-brand">
          <RKLogo />
          <div>
            <h2>Owner Dashboard</h2>
            <p>Welcome, {user.email}</p>
            <span>RK Builder • Premium Project Control</span>
          </div>
        </div>

        <div className="dashboard-actions">
          <a className="view-site-btn" href="/">View Website</a>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{enquiries.length}</h3>
          <p>Total Enquiries</p>
        </div>
        <div className="stat-card">
          <h3>{newCount}</h3>
          <p>New Enquiries</p>
        </div>
        <div className="stat-card">
          <h3>{updates.length}</h3>
          <p>Site Updates</p>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="portal-tabs">
          <button
            className={tab === "enquiries" ? "tab-btn active" : "tab-btn"}
            onClick={() => setTab("enquiries")}
          >
            Enquiries
          </button>
          <button
            className={tab === "updates" ? "tab-btn active" : "tab-btn"}
            onClick={() => setTab("updates")}
          >
            Daily Site Updates
          </button>
        </div>

        {tab === "enquiries" && (
          <div className="enquiry-list">
            {enquiries.length === 0 && <p className="empty-text">No enquiries yet.</p>}

            {enquiries.map((e) => (
              <div key={e.id} className="enquiry-card">
                <h4>
                  {e.name} • {e.service}
                  <span className="status-badge">{e.status || "New"}</span>
                </h4>
                <p>Phone: {e.phone}</p>
                <p>{e.message}</p>
                <p className="date-text">{new Date(e.created_at).toLocaleString()}</p>

                <div className="enquiry-actions">
                  <select
                    className="status-select"
                    value={e.status || "New"}
                    onChange={(ev) => updateStatus(e.id, ev.target.value)}
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Site Visit</option>
                    <option>Closed</option>
                  </select>

                  <a
                    className="whatsapp-btn"
                    href={`https://wa.me/91${e.phone}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>

                  <button className="delete-btn" onClick={() => deleteEnquiry(e.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "updates" && (
          <div>
            <form onSubmit={handleUpload} className="publish-form">
              <h3>{editingUpdate ? "Edit Site Update" : "Post Daily Update"}</h3>

              <input
                placeholder="Title, e.g. Day 12: Slab work completed"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <textarea
                placeholder="Describe today's work..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <label>Project Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option>Home Construction</option>
                <option>Commercial</option>
                <option>Interior</option>
                <option>Renovation</option>
                <option>Plan & Approval</option>
              </select>

              <label>Project Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                required
              >
                <option>Ongoing</option>
                <option>Completed</option>
                <option>Upcoming</option>
              </select>

              <label>Project Location</label>
              <input
                placeholder="Location, e.g. Tambaram, Chennai"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

              <label>Project Photo or Video</label>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={(e) => setFile(e.target.files[0])}
                required={!editingUpdate}
              />

              {message && <p className="message">{message}</p>}

              <button type="submit" disabled={uploading}>
                {uploading
                  ? editingUpdate
                    ? "Saving..."
                    : "Uploading..."
                  : editingUpdate
                    ? "Save Changes"
                    : "Publish Update"}
              </button>

              {editingUpdate && (
                <button type="button" className="cancel-edit-btn" onClick={cancelEdit}>
                  Cancel Editing
                </button>
              )}
            </form>

            <div className="updates-list">
              {updates.length === 0 && <p className="empty-text">No site updates yet.</p>}

              {updates.map((u) => (
                <div key={u.id} className="owner-update-card">
                  {u.media_type === "video" ? (
                    <video src={u.media_url} controls />
                  ) : (
                    <img src={u.media_url} alt={u.title} />
                  )}

                  <div className="update-info">
                    <h4>{u.title}</h4>
                    <p>{u.description}</p>

                    <div className="owner-badges">
                      <span>{u.category || "Home Construction"}</span>
                      <span>{u.status || "Ongoing"}</span>
                      <span>{u.location || "Chennai"}</span>
                    </div>

                    <small>{new Date(u.created_at).toLocaleString()}</small>

                    <div className="owner-actions">
                      <button className="edit-btn" onClick={() => startEdit(u)}>
                        Edit
                      </button>
                      <button className="delete-btn" onClick={() => deleteUpdate(u)}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 