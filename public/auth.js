import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/+esm";

const SUPABASE_URL = "https://gcitqcnwzgistttgdzqx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Bf2_ZRfIC1ktPBVB0nX-bA_kUawOmd2";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const $ = (id) => document.getElementById(id);
async function syncWorkerSession(session) {
  if (!session) {
    await fetch("/api/session", { method: "DELETE", credentials: "same-origin" });
    return;
  }
  const response = await fetch("/api/session", {
    method: "POST", credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ access_token: session.access_token })
  });
  if (!response.ok) throw new Error("Could not establish the secure website session. Please sign in again.");
}
const authForm = $("authForm");
if (authForm) {
  const { data: initialSession } = await supabase.auth.getSession();
  if (initialSession.session) {
    const { data: initialUser, error: initialError } = await supabase.auth.getUser();
    if (!initialError && initialUser.user) {
      const currentSession = (await supabase.auth.getSession()).data.session;
      if (currentSession) { await syncWorkerSession(currentSession); location.replace("/account.html"); }
    }
  }
  let mode = "signin";
  document.querySelectorAll("[data-mode]").forEach(button => button.addEventListener("click", () => {
    mode = button.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach(item => item.classList.toggle("selected", item === button));
    $("nameField").hidden = mode !== "signup";
    $("formTitle").textContent = mode === "signup" ? "Create your account." : "Welcome back.";
    $("formIntro").textContent = mode === "signup" ? "Set up an account for your PHISTHER business." : "Sign in to manage your PHISTHER account.";
    $("submitButton").innerHTML = mode === "signup" ? 'Create account <span>↗</span>' : 'Sign in <span>↗</span>';
    $("authMessage").textContent = "";
  }));
  authForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(authForm);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const message = $("authMessage");
    const button = $("submitButton");
    button.disabled = true; message.textContent = "Please wait…";
    try {
      if (mode === "signup") {
        const full_name = String(data.get("full_name") || "").trim();
        const { data: result, error } = await supabase.auth.signUp({
          email, password, options: { data: { full_name }, emailRedirectTo: location.origin + "/login.html?confirmed=1" }
        });
        if (error) throw error;
        if (!result.session) {
          message.textContent = "Account created. Check your email to confirm your address, then sign in.";
          return;
        }
        await syncWorkerSession(result.session);
        location.assign("/account.html");
      } else {
        const { data: result, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await syncWorkerSession(result.session);
        location.assign("/account.html");
      }
    } catch (error) { message.textContent = error.message || "Unable to complete sign in."; }
    finally { button.disabled = false; }
  });
}
const profileForm = $("profileForm");
if (profileForm) {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    await syncWorkerSession(null);
    location.replace("/login.html");
  } else {
    const user = userData.user;
    await syncWorkerSession((await supabase.auth.getSession()).data.session);
    $("accountEmail").textContent = user.email || "";
    const { data: profile, error } = await supabase.from("profiles").select("full_name,business_name,phone").eq("id", user.id).maybeSingle();
    if (error) $("profileMessage").textContent = "Your account is active, but the profile could not be loaded.";
    if (profile) Object.entries(profile).forEach(([key, value]) => { profileForm.elements[key].value = value || ""; });
    profileForm.addEventListener("submit", async event => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(profileForm).entries());
      $("profileMessage").textContent = "Saving…";
      const { error: saveError } = await supabase.from("profiles").upsert({ id: user.id, ...values, updated_at: new Date().toISOString() });
      $("profileMessage").textContent = saveError ? saveError.message : "Profile saved.";
    });
    $("signOut").addEventListener("click", async () => {
      $("signOut").disabled = true;
      await supabase.auth.signOut();
      await syncWorkerSession(null);
      location.replace("/");
    });
  }
}