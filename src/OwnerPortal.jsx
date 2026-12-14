import { useEffect, useState } from "react";
import { supabase } from "./supabaseclient";

function RkMonogramLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-8 h-8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 28L32 9L56 28"
        stroke="#C8A96E"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 27L32 13L43 21.5"
        stroke="#D96B27"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="41" y="13" width="5" height="8" stroke="#C8A96E" strokeWidth="2.2" />
      <path
        d="M7 55H57"
        stroke="#C8A96E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M15 54V29H26.5C31.2 29 34 31.4 34 35.4C34 39.1 31.5 41.3 27.6 41.8L35 54H29.6L23.2 42.3H19.6V54H15ZM19.6 38.6H26.2C28.4 38.6 29.8 37.4 29.8 35.4C29.8 33.5 28.4 32.4 26.2 32.4H19.6V38.6Z"
        fill="#C8A96E"
      />
      <path
        d="M18.5 54V31.5H26.2C29.3 31.5 31.2 33.1 31.2 35.5C31.2 37.8 29.4 39.2 26.5 39.5"
        stroke="#D96B27"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M37.5 54V29H42V40.8L51.8 29H57.4L46.8 41.2L57.8 54H52.1L42 42.2V54H37.5Z"
        fill="#C8A96E"
      />
      <path
        d="M44.5 41.4L54.8 30.8"
        stroke="#D96B27"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function OwnerPortal() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  // Upload form state (matches Home.jsx parseDesc format)
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("MNT, Chennai");
  const [category, setCategory] = useState("Ongoing");
  const [notes, setNotes] = useState("");
  const [mediaType, setMediaType] = useState("Photo");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  // Existing updates & customer enquiries
  const [updates, setUpdates] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [activeTab, setActiveTab] = useState("updates");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchUpdates();
      fetchEnquiries();
    }
  }, [session]);

  async function fetchUpdates() {
    const { data, error } = await supabase
      .from("site_updates")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setUpdates(data);
  }

  async function fetchEnquiries() {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setEnquiries(data);
  }

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError("");
    setSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) setAuthError(error.message);
    setSigningIn(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setSession(null);
  }

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    if (selected.type.startsWith("video/")) {
      setMediaType("Video");
    } else {
      setMediaType("Photo");
    }
  }

  async function handlePublish(e) {
    e.preventDefault();
    if (!file) {
      setStatusMsg("Please select a site photo or video to upload.");
      return;
    }

    setUploading(true);
    setStatusMsg("");

    try {
      const ext = file.name.split(".").pop();
      const filePath = `updates/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("site-media")
        .upload(filePath, file, { cacheControl: "3600", upsert: false });

      if (uploadError) throw uploadError;

      const { data: publicData } = supabase.storage
        .from("site-media")
        .getPublicUrl(filePath);

      const mediaUrl = publicData.publicUrl;

      // Formatted to match parseDesc() in Home.jsx
      const formattedDescription = `Location: ${location.trim() || "MNT, Chennai"} | Category: ${category} | Notes: ${notes.trim()}`;

      const { error: insertError } = await supabase.from("site_updates").insert({
        title: title.trim(),
        description: formattedDescription,
        media_type: mediaType,
        media_url: mediaUrl,
      });

      if (insertError) throw insertError;

      setTitle("");
      setLocation("MNT, Chennai");
      setCategory("Ongoing");
      setNotes("");
      setFile(null);
      e.target.reset();
      setStatusMsg("Published! Your site update is now live on the RK Builder website.");
      fetchUpdates();
    } catch (err) {
      setStatusMsg("Upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteUpdate(item) {
    if (!window.confirm(`Delete "${item.title}" from the website?`)) return;
    const { error } = await supabase.from("site_updates").delete().eq("id", item.id);
    if (!error) {
      setUpdates((prev) => prev.filter((u) => u.id !== item.id));
    }
  }

  function backToPublicSite() {
    window.location.hash = "";
  }

  const inputCls =
    "w-full rounded-sm border border-dark-outline-variant bg-dark-surface-container px-3.5 py-2.5 text-warm-ivory placeholder:text-dark-outline focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold outline-none";

  if (authLoading) {
    return (
      <div className="min-h-screen bg-obsidian text-warm-ivory flex items-center justify-center">
        <p className="text-sm text-champagne-gold">Loading Owner Portal...</p>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!session) {
    return (
      <div className="min-h-screen bg-obsidian text-warm-ivory flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-8 flex flex-col gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-sm bg-dark-surface-container flex items-center justify-center border border-champagne-gold/70 shrink-0">
              <RkMonogramLogo />
            </div>
            <div>
              <span className="text-xs font-bold text-champagne-gold tracking-wider">
                PRIVATE OWNER ACCESS · RK BUILDER MNT
              </span>
              <h1 className="font-headline text-2xl sm:text-3xl mt-0.5">C.M. Raja — Owner Login</h1>
            </div>
          </div>

          <p className="text-sm text-dark-on-surface-variant">
            Sign in with your owner email and password to publish daily site photos &amp; videos.
          </p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Owner Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@rkbuildermnt.com"
                className={inputCls}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </label>

            {authError && <p className="text-sm text-red-400">{authError}</p>}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3 rounded-sm bg-champagne-gold text-black font-bold hover:opacity-90"
            >
              {signingIn ? "Signing in..." : "Sign In to Owner Portal"}
            </button>
          </form>

          <button
            type="button"
            onClick={backToPublicSite}
            className="text-xs text-dark-on-surface-variant hover:text-champagne-gold text-center"
          >
            ← Return to RK Builder Public Website
          </button>
        </div>
      </div>
    );
  }

  // AUTHENTICATED OWNER DASHBOARD
  return (
    <div className="min-h-screen bg-obsidian text-warm-ivory">
      <header className="border-b border-dark-outline-variant bg-dark-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-sm bg-dark-surface-container flex items-center justify-center border border-champagne-gold/70 shrink-0">
              <RkMonogramLogo />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-champagne-gold block truncate">
                RK BUILDER MNT · PRIVATE OWNER PORTAL
              </span>
              <h1 className="font-headline text-2xl truncate">Welcome, C.M. Raja</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={backToPublicSite}
              className="px-4 py-2 rounded-sm border border-dark-outline text-sm hover:border-champagne-gold"
            >
              View Live Website
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-sm bg-red-600/90 text-white text-sm font-bold"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: PUBLISH DAILY SITE UPDATE */}
        <section className="lg:col-span-5 bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6 h-fit">
          <h2 className="font-headline text-2xl">Publish Daily Site Update</h2>
          <p className="text-sm text-dark-on-surface-variant mt-1 mb-6">
            The 5 newest uploads appear immediately in the Latest Site Updates section on your public site; older ones automatically move into the &ldquo;More&rdquo; archive.
          </p>

          <form onSubmit={handlePublish} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Update Title</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Roof Slab Concrete Completed"
                className={inputCls}
              />
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold">Site Location</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="MNT, Chennai"
                  className={inputCls}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold">Stage / Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputCls}
                >
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                  <option value="Plot / House">Plot / House</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Site Photo or Video</span>
              <input
                type="file"
                accept="image/*,video/*"
                required
                onChange={handleFileChange}
                className="w-full text-sm text-dark-on-surface-variant file:mr-3 file:py-2 file:px-4 file:rounded-sm file:border-0 file:bg-champagne-gold file:text-black file:font-bold"
              />
              {file && (
                <span className="text-xs text-champagne-gold">
                  Selected ({mediaType}): {file.name}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Work Description / Notes</span>
              <textarea
                rows={3}
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe today's construction milestone, materials used, or plot details..."
                className={inputCls}
              />
            </label>

            <button
              type="submit"
              disabled={uploading}
              className="w-full py-3.5 rounded-sm bg-champagne-gold text-black font-bold hover:opacity-90"
            >
              {uploading ? "Uploading to Live Site..." : "Publish Site Update"}
            </button>

            {statusMsg && (
              <p className="text-sm text-green-400">{statusMsg}</p>
            )}
          </form>
        </section>

        {/* RIGHT: MANAGE PUBLISHED UPDATES & ENQUIRIES */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex gap-3 border-b border-dark-outline-variant pb-3">
            <button
              type="button"
              onClick={() => setActiveTab("updates")}
              className={`px-4 py-2 rounded-sm text-sm font-bold ${
                activeTab === "updates"
                  ? "bg-champagne-gold text-black"
                  : "border border-dark-outline-variant text-warm-ivory"
              }`}
            >
              Published Updates ({updates.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("enquiries")}
              className={`px-4 py-2 rounded-sm text-sm font-bold ${
                activeTab === "enquiries"
                  ? "bg-champagne-gold text-black"
                  : "border border-dark-outline-variant text-warm-ivory"
              }`}
            >
              Customer Enquiries ({enquiries.length})
            </button>
          </div>

          {activeTab === "updates" ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {updates.length === 0 && (
                <p className="text-sm text-dark-on-surface-variant">
                  No updates published yet. Upload your first photo or video on the left.
                </p>
              )}
              {updates.map((u, index) => (
                <div
                  key={u.id}
                  className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {u.media_type === "Video" ? (
                      <video src={u.media_url} controls className="w-full h-44 object-cover bg-black" />
                    ) : (
                      <img src={u.media_url} alt={u.title} className="w-full h-44 object-cover" />
                    )}
                    <div className="p-4">
                      <span
                        className={`inline-block text-xs px-2 py-0.5 rounded-full font-bold ${
                          index < 5
                            ? "bg-emblem-green text-white"
                            : "bg-dark-surface-container text-dark-on-surface-variant"
                        }`}
                      >
                        {index < 5 ? `Live Top 5 (#${index + 1})` : "In More Archive"}
                      </span>
                      <h3 className="font-headline text-lg mt-2">{u.title}</h3>
                      <p className="text-xs text-dark-on-surface-variant mt-1">{u.description}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 flex items-center justify-between text-xs text-dark-outline">
                    <span>{new Date(u.created_at).toLocaleDateString("en-IN")}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteUpdate(u)}
                      className="text-red-400 hover:underline font-bold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {enquiries.length === 0 && (
                <p className="text-sm text-dark-on-surface-variant">
                  No website enquiries recorded yet.
                </p>
              )}
              {enquiries.map((eq) => (
                <div
                  key={eq.id}
                  className="p-4 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-wrap justify-between gap-4"
                >
                  <div>
                    <p className="font-bold text-warm-ivory">
                      {eq.name} · <span className="text-champagne-gold">{eq.phone}</span>
                    </p>
                    <p className="text-xs text-dark-on-surface-variant mt-0.5">
                      {eq.service} · {eq.budget}
                    </p>
                    {eq.location && (
                      <p className="text-sm text-dark-on-surface-variant mt-2">{eq.location}</p>
                    )}
                  </div>
                  <a
                    href={`https://wa.me/91${eq.phone.replace(/\D/g, "").slice(-10)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="h-fit px-3.5 py-2 rounded-sm bg-emblem-green text-white text-xs font-bold"
                  >
                    Reply on WhatsApp
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}