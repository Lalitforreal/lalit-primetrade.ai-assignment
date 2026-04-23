const API = "/api";

function showMessage(msg, color = "red") {
  const el = document.getElementById("msg");
  el.innerText = msg;
  el.className = `text-${color}-500 text-sm mb-3`;
}

async function register() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // 🔒 Validation
  if (!email || !password) {
    return showMessage("All fields required");
  }

  if (password.length < 6) {
    return showMessage("Password must be at least 6 chars");
  }

  try {
    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    showMessage("Registered! Redirecting...", "green");

    setTimeout(() => {
      window.location.href = "/login";
    }, 1000);

  } catch (err) {
    showMessage(err.message || "Error");
  }
}

async function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    return showMessage("All fields required");
  }

  try {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    localStorage.setItem("token", data.data.token);

    showMessage("Login successful!", "green");

    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 500);

  } catch (err) {
    showMessage(err.message || "Invalid credentials");
  }
}