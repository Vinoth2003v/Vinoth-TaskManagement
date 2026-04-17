"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (storedUser && storedUser.role) {
      setUserRole(storedUser.role);
      setUserName(storedUser.name);
    }
  }, []);

  const getStyle = (path) => ({
    ...styles.link,
    ...(pathname === path ? styles.activeLink : {}),
  });

  return (
    <div style={styles.sidebar}>
      <h2>Task Manager</h2>
      {userRole && (
        <div style={{ padding: "10px", background: "#334155", borderRadius: "5px", marginBottom: "20px", marginTop: "10px" }}>
          <p style={{ margin: 0, fontWeight: "bold", textTransform: "capitalize", color: "#fbbf24" }}>
            {userRole === "admin" ? "Admin" : userRole === "manager" ? "Manager" : userRole === "team" ? "Team Member" : "User"} Domain
          </p>
          <p style={{ margin: 0, fontSize: "12px", color: "#cbd5e1" }}>
            {userName}
          </p>
        </div>
      )}

      <ul style={styles.menu}>
        <li style={styles.listItem}>
          <Link href={userRole === "team" ? "/team/dashboard" : userRole === "manager" ? "/manager/dashboard" : "/dashboard"} style={getStyle(userRole === "team" ? "/team/dashboard" : userRole === "manager" ? "/manager/dashboard" : "/dashboard")}>
            Dashboard
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link href="/my-tasks" style={getStyle("/my-tasks")}>
            My Tasks
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link href="/completed" style={getStyle("/completed")}>
            Completed
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link href="/settings" style={getStyle("/settings")}>
            Settings
          </Link>
        </li>
        {userRole === "admin" && (
          <li style={styles.listItem}>
            <Link href="/admin" style={getStyle("/admin")}>
              Admin Panel
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    minHeight: "100vh",
    height: "100%",
    background: "#111",
    color: "#fff",
    padding: "20px",
  },
  menu: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  listItem: {
    marginBottom: "10px",
  },
  link: {
    textDecoration: "none",
    color: "#aaa",
    fontSize: "16px",
    display: "block",
    padding: "10px",
    borderRadius: "8px",
    transition: "0.3s",
  },
  activeLink: {
    color: "#fff",
    background: "#334155",
    fontWeight: "bold",
  },
};