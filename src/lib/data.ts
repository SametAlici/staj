import { DashboardData } from "@/types/finance";

// Bu fonksiyon doğrudan Server Component içinde çağrılır ve SSR (Server-Side Rendering) ile sunucuda çalışır.
export async function getDashboardData(): Promise<DashboardData> {
  // Gerçekçi bir sunucu gecikmesi simülasyonu
  const now = new Date();
  const formattedTime = new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "full",
    timeStyle: "medium",
    timeZone: "Europe/Istanbul",
  }).format(now);

  return {
    generatedAt: formattedTime,
    renderMode: "SSR (Server-Side Rendered)",
    serverRegion: "Istanbul (Node.js Edge / Server)",
    totalBalance: 1248950.75,
    monthlyIncome: 145000.0,
    monthlyExpense: 68420.5,
    savingsRate: 52.8,
    metrics: [
      {
        id: "1",
        title: "Toplam Portföy Varlığı",
        amount: "₺1.248.950,75",
        change: "+%14.2",
        isPositive: true,
        period: "Geçen aya göre",
        iconName: "Wallet",
      },
      {
        id: "2",
        title: "Aylık Net Nakit Akışı",
        amount: "₺76.579,50",
        change: "+%8.6",
        isPositive: true,
        period: "Bu ay",
        iconName: "TrendingUp",
      },
      {
        id: "3",
        title: "Dönemsel Giderler",
        amount: "₺68.420,50",
        change: "-%3.1",
        isPositive: false,
        period: "Önceki döneme göre",
        iconName: "CreditCard",
      },
      {
        id: "4",
        title: "Yatırım Getirisi (YTD)",
        amount: "₺184.200,00",
        change: "+%28.4",
        isPositive: true,
        period: "2026 Yılı",
        iconName: "ShieldCheck",
      },
    ],
    recentTransactions: [
      {
        id: "TX-9481",
        title: "Hazine Bonosu Kupon Getirisi",
        category: "Yatırım Geliri",
        date: "Bugün, 10:45",
        amount: 14500.0,
        type: "income",
        status: "completed",
      },
      {
        id: "TX-9480",
        title: "Kurumsal Bilişim Hizmetleri Faturası",
        category: "Operasyonel Gider",
        date: "Bugün, 09:12",
        amount: -8450.0,
        type: "expense",
        status: "completed",
      },
      {
        id: "TX-9479",
        title: "Döviz Hesabı Transferi (USD)",
        category: "İç Transfer",
        date: "Dün, 16:30",
        amount: -25000.0,
        type: "transfer",
        status: "completed",
      },
      {
        id: "TX-9478",
        title: "Yazılım Lisans Bedelleri",
        category: "Teknoloji Gideri",
        date: "15 Ağu 2026",
        amount: -3200.0,
        type: "expense",
        status: "completed",
      },
      {
        id: "TX-9477",
        title: "Ticari Müşteri Tahsilatı (A.Ş.)",
        category: "Ticari Gelir",
        date: "14 Ağu 2026",
        amount: 82000.0,
        type: "income",
        status: "completed",
      },
    ],
    marketRates: [
      {
        symbol: "USD/TRY",
        name: "Amerikan Doları",
        buying: 38.45,
        selling: 38.52,
        changeRate: 0.28,
      },
      {
        symbol: "EUR/TRY",
        name: "Euro",
        buying: 41.82,
        selling: 41.91,
        changeRate: -0.15,
      },
      {
        symbol: "GAU/TRY",
        name: "Gram Altın",
        buying: 3050.2,
        selling: 3065.8,
        changeRate: 1.12,
      },
      {
        symbol: "BIST 100",
        name: "Borsa İstanbul",
        buying: 10420.0,
        selling: 10420.0,
        changeRate: 1.45,
      },
    ],
  };
}
