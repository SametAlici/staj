export interface FinancialMetric {
  id: string;
  title: string;
  amount: string;
  change: string;
  isPositive: boolean;
  period: string;
  iconName: string;
}

export interface Transaction {
  id: string;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense" | "transfer";
  status: "completed" | "pending" | "failed";
}

export interface MarketRate {
  symbol: string;
  name: string;
  buying: number;
  selling: number;
  changeRate: number;
}

export interface DashboardData {
  generatedAt: string;
  renderMode: "SSR (Server-Side Rendered)";
  serverRegion: string;
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  savingsRate: number;
  metrics: FinancialMetric[];
  recentTransactions: Transaction[];
  marketRates: MarketRate[];
}
