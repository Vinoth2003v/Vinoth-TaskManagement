"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchNotifications = async () => {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      if (storedUser?.email) {
        try {
          const res = await fetch(`/api/notifications?to=${storedUser.email}`);
          const data = await res.json();
          setNotifications(data);
        } catch (err) {
          console.error(err);
        }
      }
    };
    fetchNotifications();
    
    // Poll every 10 seconds for notifications
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <div style={styles.navbar}>
      <h3>Dashboard</h3>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        
        {/* Notification Bell */}
        <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setShowNotifications(!showNotifications)}>
          <span style={{ fontSize: "20px" }}>🔔</span>
          {notifications.length > 0 && (
            <span style={styles.badge}>
              {notifications.length}
            </span>
          )}

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div style={styles.dropdown}>
              <h4 style={{ margin: "0 0 10px 0", color: "white" }}>Notifications</h4>
              {notifications.length === 0 ? (
                <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>No new notifications</p>
              ) : (
                <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                  {notifications.slice().reverse().map((n, i) => (
                    <div key={i} style={styles.notificationItem}>
                      <p style={{ margin: "0 0 5px 0", fontSize: "14px", color: "#f8fafc" }}>{n.message}</p>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>{new Date(n.date).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <button style={styles.logout} onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    height: "60px",
    background: "#222",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },
  logout: {
    padding: "8px 15px",
    background: "red",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
    fontWeight: "bold",
  },
  badge: {
    position: "absolute",
    top: "-5px",
    right: "-8px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  dropdown: {
    position: "absolute",
    top: "35px",
    right: "0",
    width: "280px",
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: "8px",
    padding: "15px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    zIndex: 1000,
  },
  notificationItem: {
    padding: "10px 0",
    borderBottom: "1px solid #334155",
  }
};