import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Signup from "./Pages/Registeration/registeration";
import Login from "./Pages/login/login";
import SidebarLayout from "./Components/sidebar";
import Dashboard from "./Pages/Dashboard/dashboard";
import Courses from "./Pages/Courses/courses";
import CourseDetails from './Pages/CourseDetails/courseDetails';
import Settings from './Pages/Settings/settings';



import "./App.css";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("appTheme") || "light",
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    if (theme === "dark") {
      root.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      root.classList.remove("dark");
      document.body.classList.remove("dark");
    }
    localStorage.setItem("appTheme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <Router>
      <div className="app-routing-container">
        <button
          onClick={toggleTheme}
          className="theme-toggle-btn"
          aria-label="Toggle Theme"
        >
          <div className="theme-icon-wrapper">
            {theme === "light" ? (
              <svg
                className="sun-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  fill="url(#sun-gradient)"
                  stroke="none"
                />
                <path
                  d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="sun-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#ff9e00" />
                    <stop offset="100%" stopColor="#ff007f" />
                  </linearGradient>
                </defs>
              </svg>
            ) : (
              <svg
                className="moon-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"
                  fill="url(#moon-gradient)"
                  stroke="none"
                />
                <circle cx="18" cy="5" r="0.5" fill="#ffffff" opacity="0.8" />
                <circle cx="15" cy="8" r="0.3" fill="#ffffff" opacity="0.6" />
                <defs>
                  <linearGradient
                    id="moon-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#e0e1dd" />
                    <stop offset="60%" stopColor="#8d99ae" />
                    <stop offset="100%" stopColor="#4a5568" />
                  </linearGradient>
                </defs>
              </svg>
            )}
          </div>
        </button>

        <Routes>
          <Route path="/" element={<Navigate to="/signup" />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          <Route element={<SidebarLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />


          <Route path="/settings" element={<Settings />} />

          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
