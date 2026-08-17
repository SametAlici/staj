import React from "react";
import { Transaction } from "@/types/finance";
import { ArrowDownLeft, ArrowUpRight, RefreshCw, Receipt } from "lucide-react";

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  const formatCurrency = (val: number) => {
    const formatted = Math.abs(val).toLocaleString("tr-TR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return (val > 0 ? "+₺" : "-₺") + formatted;
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">
          <Receipt size={20} color="#38bdf8" />
          <span>Son Hesap ve Transfer Hareketleri (SSR)</span>
        </div>
        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
          Canlı Sunucu Verisi
        </span>
      </div>

      <div className="transaction-list">
        {transactions.map((tx) => {
          const isIncome = tx.amount > 0;
          return (
            <div key={tx.id} className="transaction-item">
              <div className="tx-left">
                <div className={`tx-icon ${tx.type}`}>
                  {tx.type === "income" && <ArrowDownLeft size={20} />}
                  {tx.type === "expense" && <ArrowUpRight size={20} />}
                  {tx.type === "transfer" && <RefreshCw size={18} />}
                </div>
                <div>
                  <div className="tx-title">{tx.title}</div>
                  <div className="tx-meta">
                    {tx.category} • {tx.date}
                  </div>
                </div>
              </div>

              <div>
                <div className={`tx-amount ${isIncome ? "positive" : "negative"}`}>
                  {formatCurrency(tx.amount)}
                </div>
                <div
                  style={{
                    fontSize: "0.7rem",
                    color: tx.status === "completed" ? "#34d399" : "#f59e0b",
                    textAlign: "right",
                    fontWeight: 600,
                  }}
                >
                  {tx.status === "completed" ? "Tamamlandı" : "İşleniyor"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
