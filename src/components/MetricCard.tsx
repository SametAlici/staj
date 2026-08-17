import React from "react";
import { FinancialMetric } from "@/types/finance";
import { Wallet, TrendingUp, CreditCard, ShieldCheck, ArrowUpRight, ArrowDownRight } from "lucide-react";

const iconMap = {
  Wallet,
  TrendingUp,
  CreditCard,
  ShieldCheck,
};

export function MetricCard({ metric }: { metric: FinancialMetric }) {
  const IconComponent = iconMap[metric.iconName as keyof typeof iconMap] || Wallet;

  return (
    <div className="metric-card">
      <div className="metric-header">
        <span className="metric-title">{metric.title}</span>
        <div className="metric-icon-box">
          <IconComponent size={20} />
        </div>
      </div>

      <div className="metric-amount">{metric.amount}</div>

      <div className="metric-footer">
        <span className={`trend-badge ${metric.isPositive ? "positive" : "negative"}`}>
          {metric.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {metric.change}
        </span>
        <span className="metric-period">{metric.period}</span>
      </div>
    </div>
  );
}
