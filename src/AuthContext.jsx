import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const USERS_KEY = "mf_users";               // registered users
const SESSION_KEY = "mf_user";             // current session
const ONLINE_KEY = "mf_online_users";      // list of online usernames

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

function loadOnline() {
  try {
    return JSON.parse(localStorage.getItem(ONLINE_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveOnline(list) {
  localStorage.setItem(ONLINE_KEY, JSON.stringify(list));
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      const s = localStorage.getItem(SESSION_KEY);
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });
  const [onlineUsers, setOnlineUsers] = useState(loadOnline());

  // keep in sync across tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === ONLINE_KEY) {
        setOnlineUsers(loadOnline());
      }
      if (e.key === SESSION_KEY) {
        const newSession = localStorage.getItem(SESSION_KEY);
        setUser(newSession ? JSON.parse(newSession) : null);
      }
      if (e.key === USERS_KEY) {
        // no-op here; components can call listUsers() when needed
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // online helpers
  const addOnline = (username) => {
    const list = loadOnline();
    if (!list.includes(username)) {
      const next = [...list, username];
      saveOnline(next);
      setOnlineUsers(next);
    }
  };

  const removeOnline = (username) => {
    const list = loadOnline();
    const next = list.filter((u) => u !== username);
    saveOnline(next);
    setOnlineUsers(next);
  };

  // Register accepts either (username,email,password,role) or an object
  const register = (...args) => {
    let username, email, password, role;
    if (args.length === 1 && typeof args[0] === "object") {
      ({ username, email, password, role } = args[0]);
    } else {
      [username, email, password, role] = args;
    }

    if (!username || !email || !password) {
      return { ok: false, message: "Please provide username, email and password." };
    }

    const users = loadUsers();
    if (users.some((u) => u.username === username || u.email === email)) {
      return { ok: false, message: "User with that username or email already exists." };
    }

    const newUser = {
      id: Date.now(),
      username,
      email,
      password,           // demo: plain text. Replace with hashed password on server.
      role: role || "Investor",
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    // Create session and mark online
    const session = { username: newUser.username, email: newUser.email, role: newUser.role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    addOnline(session.username);

    return { ok: true, user: session };
  };

  // Login accepts either (username, password) or ({ usernameOrEmail, password })
  const login = (...args) => {
    let usernameOrEmail, password;
    if (args.length === 1 && typeof args[0] === "object") {
      ({ usernameOrEmail, password } = args[0]);
    } else {
      [usernameOrEmail, password] = args;
    }

    if (!usernameOrEmail || !password) {
      return { ok: false, message: "Please enter credentials." };
    }

    const users = loadUsers();
    const found = users.find(
      (u) =>
        (u.username === usernameOrEmail || u.email === usernameOrEmail) &&
        u.password === password
    );

    if (!found) {
      return { ok: false, message: "Invalid username/email or password. Please register if you don't have an account." };
    }

    const session = { username: found.username, email: found.email, role: found.role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    addOnline(session.username);

    return { ok: true, user: session };
  };

  const logout = () => {
    if (user?.username) removeOnline(user.username);
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    navigate("/login", { replace: true });
  };

  const listUsers = () => loadUsers();
  const listOnline = () => loadOnline();

  return (
    <AuthContext.Provider
      value={{
        user,
        onlineUsers,
        register,
        login,
        logout,
        listUsers,
        listOnline
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}