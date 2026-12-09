// Calls to the Express API. In development Vite proxies /api to http://localhost:5000.

async function post(path, body) {
  const unreachable = "Can't reach MediFinder right now. Check your connection and try again.";

  let response;
  try {
    response = await fetch(`/api${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(unreachable);
  }

  // 502 to 504 mean the API server is down or not running.
  if (response.status >= 502 && response.status <= 504) {
    throw new Error(unreachable);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Try again.");
  }
  return data;
}

export function login({ email, password, remember }) {
  return post("/auth/login", { email: email.trim(), password, remember });
}

export function register({ role, firstName, lastName, email, phone, password }) {
  return post("/auth/register", {
    role,
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    phone: phone.trim(),
    password,
  });
}
