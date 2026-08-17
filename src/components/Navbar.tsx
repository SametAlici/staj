import React from "react";
import { Landmark, Bell, User, Cpu } from "lucide-react";

export function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-brand">
        <div className="brand-icon-wrapper">
          <Landmark size={22} color="#ffffff" />
        </div>
        <div>
          <span style={{ fontWeight: 800 }}>TÜRKİYE FİNANS</span>
          <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontWeight: 500 }}>
            KURUMSAL FİNANS PANELİ
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <div className="nav-badge-ssr">
          <Cpu size={14} />
          <span>Next.js 15 & SSR Aktif</span>
        </div>

        <div className="nav-user">
          <button
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "10px",
              width: "38px",
              height: "38px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-muted)",
              cursor: "pointer",
            }}
            title="Bildirimler"
          >
            <Bell size={18} />
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div className="user-avatar">
              <User size={20} color="#ffffff" />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#fff" }}>
                Semih Alıcı
              </span>
              <span style={{ fontSize: "0.725rem", color: "var(--text-muted)" }}>
                Finans Yöneticisi
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
