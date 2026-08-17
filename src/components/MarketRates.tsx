import React from "react";
import { MarketRate } from "@/types/finance";
import { DollarSign, ArrowUpRight, ArrowDownRight, Layers } from "lucide-react";

export function MarketRates({ rates }: { rates: MarketRate[] }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">
          <DollarSign size={20} color="#38bdf8" />
          <span>Piyasa ve Döviz Kurları</span>
        </div>
      </div>

      <div className="market-list">
        {rates.map((rate) => {
          const isPositive = rate.changeRate >= 0;
          return (
            <div key={rate.symbol} className="market-item">
              <div>
                <div className="market-symbol">{rate.symbol}</div>
                <div className="market-name">{rate.name}</div>
              </div>

              <div className="market-values">
                <div className="market-price">
                  ₺{rate.selling.toLocaleString("tr-TR", { minimumFractionDigits: 2 })}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: isPositive ? "#34d399" : "#f87171",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: "2px",
                  }}
                >
                  {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  %{Math.abs(rate.changeRate).toFixed(2)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="ssr-architecture-card">
        <div className="arch-title">
          <Layers size={16} style={{ verticalAlign: "middle", marginRight: "6px" }} />
          SSR (Server-Side Rendering) Nasıl Çalışıyor?
        </div>
        <p className="arch-desc">
          Bu sayfadaki veriler, istemciye gönderilmeden önce <strong>Next.js Sunucu Katmanı (Node.js Server)</strong> üzerinde anlık işlenmiş ve HTML olarak paketlenmiştir. Sıfır JavaScript bekleme süresiyle anında görüntülenir.
        </p>
      </div>
    </div>
  );
}
