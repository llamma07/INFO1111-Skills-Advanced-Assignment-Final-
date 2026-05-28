const SUPABASE_URL = 'https://qtmfkcfmeyrsflhaltbt.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0bWZrY2ZtZXlyc2ZsaGFsdGJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3ODcyMjksImV4cCI6MjA5NDM2MzIyOX0.TMm2aMFoc8F-R51GcpyrP3SuC7OqFFlaOsw5CjzHsPQ';

const client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function switchTab(tab) {
  document.getElementById('signin-form').style.display = tab === 'signin' ? 'block' : 'none';
  document.getElementById('signup-form').style.display = tab === 'signup' ? 'block' : 'none';
  
  // Update active tab styling
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
}

function showMsg(text) {
  document.getElementById('auth-msg').textContent = text;
}

async function handleSignUp() {
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const { error } = await client.auth.signUp({ email, password });
  if (error) return showMsg(error.message);
  showMsg('Account created! Check your email then sign in.');
}

async function handleSignIn() {
  const email = document.getElementById('signin-email').value;
  const password = document.getElementById('signin-password').value;
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) return showMsg(error.message);
}

async function handleSignOut() {
  await client.auth.signOut();
}

function getTimeSince(date) {
  const diff = new Date() - date;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor(diff / 60000);
  if (days > 0) return days + 'd ' + Math.floor((diff % 86400000) / 3600000) + 'h';
  if (hours > 0) return hours + 'h ' + Math.floor((diff % 3600000) / 60000) + 'm';
  return minutes + 'm';
}

client.auth.onAuthStateChange(async (event, session) => {
  if (session?.user) {
    const user = session.user;
    document.getElementById('loading').style.display = 'none';
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.getElementById('user-email').textContent = user.email;
    document.getElementById('user-id').textContent = user.id;
    document.getElementById('user-created').textContent = new Date(user.created_at).toLocaleDateString();
    document.getElementById('time-since').textContent = getTimeSince(new Date(user.created_at));
  } else {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('auth-section').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
  }
});