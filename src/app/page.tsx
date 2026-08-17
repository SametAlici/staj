import React from "react";
import { getDashboardData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { MetricCard } from "@/components/MetricCard";
import { TransactionList } from "@/components/TransactionList";
import { MarketRates } from "@/components/MarketRates";
import { Server, Clock, Plus, DownloadCloud } from "lucide-react";

// Server Component: Bu bileşen her istek geldiğinde sunucu tarafında çalıştırılır (SSR)
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Veriler sunucu tarafında asenkron olarak çekilir
  const data = await getDashboardData();

  return (
    <main>
      <Navbar />

      <section className="page-header">
        <div className="header-top">
          <div>
            <h1 className="page-title">Finansal Yönetim & Portföy Paneli</h1>
            <p className="page-subtitle">
              Türkiye Finans Staj Grubu 2026 — Gerçek Zamanlı Kurumsal Göstergeler
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <button className="btn-primary">
              <Plus size={16} />
              <span>Yeni İşlem Ekle</span>
            </button>
            <button
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                color: "#fff",
                border: "1px solid var(--border-subtle)",
                padding: "0.6rem 1rem",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <DownloadCloud size={16} />
              <span>Rapor İndir</span>
            </button>
          </div>
        </div>

        <div style={{ marginTop: "1.25rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <div className="ssr-info-card">
            <Server size={16} color="#38bdf8" />
            <span className="ssr-label">Render Modu:</span>
            <span className="ssr-value">{data.renderMode}</span>
          </div>

          <div className="ssr-info-card">
            <Clock size={16} color="#34d399" />
            <span className="ssr-label">Sunucu İşleme Zamanı:</span>
            <span className="ssr-value">{data.generatedAt}</span>
          </div>
        </div>
      </section>

      {/* Finansal Metrik Kartları */}
      <section className="metrics-grid">
        {data.metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      {/* Alt Bölüm: İşlem Geçmişi & Piyasa Kurları */}
      <section className="dashboard-grid">
        <TransactionList transactions={data.recentTransactions} />
        <MarketRates rates={data.marketRates} />
      </section>
    </main>
  );
}
