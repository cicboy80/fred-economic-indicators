"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface DataPoint {
  date: string;
  value: number;
}

interface ChartData {
  cpi: DataPoint[];
  unemployment: DataPoint[];
  bondYields: DataPoint[];
  shortTermRates: DataPoint[];
}

const menuItems = [
  { name: "Key Indicators", icon: "chart", active: true },
  { name: "Inflation", icon: "trending" },
  { name: "Employment", icon: "briefcase" },
  { name: "Interest Rates", icon: "percent" },
  { name: "Economic Growth", icon: "growth" },
  { name: "Exchange Rates", icon: "exchange" },
  { name: "Housing", icon: "home" },
  { name: "Consumer Spending", icon: "cart" },
];

function MenuIcon({ type }: { type: string }) {
  switch (type) {
    case "chart":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case "trending":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      );
    case "briefcase":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    case "percent":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
      );
    case "growth":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      );
    case "exchange":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "home":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      );
    case "cart":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      );
    default:
      return null;
  }
}

interface ChartCardProps {
  title: string;
  subtitle: string;
  data: DataPoint[];
  source: string;
  loading?: boolean;
  error?: string;
  formatDate?: (date: string) => string;
  formatValue?: (value: number) => string;
  seriesId?: string;
  lastUpdated?: string;
}

function ChartCard({ title, subtitle, data, source, loading, error, formatDate, formatValue, seriesId, lastUpdated }: ChartCardProps) {
  const defaultFormatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: '2-digit', month: 'short' });
  };

  const formatLastUpdated = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const chartData = data.map(d => ({
    ...d,
    displayDate: formatDate ? formatDate(d.date) : defaultFormatDate(d.date),
  }));

  const fredUrl = seriesId ? `https://fred.stlouisfed.org/series/${seriesId}` : null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col">
      <h3 className="text-sm font-semibold text-gray-900 mb-1">{title}</h3>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[10px] font-bold text-[#1a4480] bg-[#e6f0fa] px-1.5 py-0.5 rounded">FRED</span>
        <span className="text-[9px] text-gray-500 truncate">{subtitle}</span>
      </div>
      <div className="flex-1 min-h-[140px] flex items-center justify-center">
        {loading ? (
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="text-xs">Loading data...</span>
          </div>
        ) : error ? (
          <div className="text-xs text-red-500 text-center px-4">{error}</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="displayDate"
                tick={{ fontSize: 8, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={{ stroke: '#e5e7eb' }}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 8, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={{ stroke: '#e5e7eb' }}
                tickFormatter={formatValue}
              />
              <Tooltip
                contentStyle={{ fontSize: 10, padding: '4px 8px' }}
                labelStyle={{ fontSize: 10, fontWeight: 600 }}
                formatter={(value: number) => [formatValue ? formatValue(value) : value.toFixed(2), 'Value']}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#2563eb"
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 3, fill: '#2563eb' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
      <div className="mt-2 pt-2 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8px] text-gray-400">Source: {source}</p>
            {lastUpdated && (
              <p className="text-[8px] text-gray-400">Data as of: {formatLastUpdated(lastUpdated)}</p>
            )}
          </div>
          {fredUrl && (
            <a
              href={fredUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] text-[#2563eb] hover:underline font-medium"
            >
              View Details →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

async function fetchFredData(
  seriesId: string,
  startDate: string,
  frequency: string = 'm'
): Promise<DataPoint[]> {
  const params = new URLSearchParams({
    series_id: seriesId,
    observation_start: startDate,
    frequency: frequency,
  });

  const response = await fetch(`/api/fred?${params.toString()}`);

  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error);
  }

  return data.observations;
}

export default function Home() {
  const [chartData, setChartData] = useState<ChartData>({
    cpi: [],
    unemployment: [],
    bondYields: [],
    shortTermRates: [],
  });
  const [loading, setLoading] = useState({
    cpi: true,
    unemployment: true,
    bondYields: true,
    shortTermRates: true,
  });
  const [errors, setErrors] = useState({
    cpi: '',
    unemployment: '',
    bondYields: '',
    shortTermRates: '',
  });
  const [lastUpdated, setLastUpdated] = useState({
    cpi: '',
    unemployment: '',
    bondYields: '',
    shortTermRates: '',
  });

  useEffect(() => {
    // Fetch CPI data (last 5 years)
    const fiveYearsAgo = new Date();
    fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);
    const fiveYearsAgoStr = fiveYearsAgo.toISOString().split('T')[0];

    // Fetch long-term data (from 1960 for interest rates, 2000 for unemployment)
    const longTermStart = '1960-01-01';
    const unemploymentStart = '2000-01-01';

    // CPI - Consumer Price Index (last 5 years, monthly)
    fetchFredData('CPIAUCSL', fiveYearsAgoStr, 'm')
      .then((data) => {
        // Sample to show quarterly data
        const quarterly = data.filter((_, i) => i % 3 === 0);
        setChartData((prev) => ({ ...prev, cpi: quarterly }));
        setLastUpdated((prev) => ({ ...prev, cpi: data.length > 0 ? data[data.length - 1].date : '' }));
        setLoading((prev) => ({ ...prev, cpi: false }));
      })
      .catch((err) => {
        setErrors((prev) => ({ ...prev, cpi: err.message }));
        setLoading((prev) => ({ ...prev, cpi: false }));
      });

    // Unemployment Rate (from 2000, annual average)
    fetchFredData('UNRATE', unemploymentStart, 'a')
      .then((data) => {
        setChartData((prev) => ({ ...prev, unemployment: data }));
        setLastUpdated((prev) => ({ ...prev, unemployment: data.length > 0 ? data[data.length - 1].date : '' }));
        setLoading((prev) => ({ ...prev, unemployment: false }));
      })
      .catch((err) => {
        setErrors((prev) => ({ ...prev, unemployment: err.message }));
        setLoading((prev) => ({ ...prev, unemployment: false }));
      });

    // 10-Year Treasury Yield (from 1960, annual)
    fetchFredData('GS10', longTermStart, 'a')
      .then((data) => {
        setChartData((prev) => ({ ...prev, bondYields: data }));
        setLastUpdated((prev) => ({ ...prev, bondYields: data.length > 0 ? data[data.length - 1].date : '' }));
        setLoading((prev) => ({ ...prev, bondYields: false }));
      })
      .catch((err) => {
        setErrors((prev) => ({ ...prev, bondYields: err.message }));
        setLoading((prev) => ({ ...prev, bondYields: false }));
      });

    // 3-Month Treasury Bill Rate (from 1960, annual)
    fetchFredData('TB3MS', longTermStart, 'a')
      .then((data) => {
        setChartData((prev) => ({ ...prev, shortTermRates: data }));
        setLastUpdated((prev) => ({ ...prev, shortTermRates: data.length > 0 ? data[data.length - 1].date : '' }));
        setLoading((prev) => ({ ...prev, shortTermRates: false }));
      })
      .catch((err) => {
        setErrors((prev) => ({ ...prev, shortTermRates: err.message }));
        setLoading((prev) => ({ ...prev, shortTermRates: false }));
      });
  }, []);

  const formatYear = (date: string) => new Date(date).getFullYear().toString();
  const formatPercent = (value: number) => `${value.toFixed(1)}%`;
  const formatIndex = (value: number) => value.toFixed(1);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-lg font-bold text-gray-900">FRED Indicators</h1>
          <p className="text-xs text-gray-500">Economic Data Dashboard</p>
        </div>
        <nav className="flex-1 py-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className={`flex items-center justify-between px-4 py-2.5 mx-2 rounded-lg text-sm transition-colors ${
                item.active
                  ? "bg-[#2563eb] text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <MenuIcon type={item.icon} />
                <span>{item.name}</span>
              </div>
              <svg className="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <p className="text-[10px] text-gray-400 leading-relaxed">
            Data provided by Federal Reserve Economic Data (FRED)
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Economic Indicators Dashboard</h2>
          <p className="text-sm text-gray-500 mt-1">
            Real-time economic data from the Federal Reserve Economic Data (FRED) system
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-2 gap-6">
          <ChartCard
            title="CPI - last five years"
            subtitle="Consumer Price Index for All Urban Consumers: All Items (CPIAUCSL)"
            data={chartData.cpi}
            source="U.S. Bureau of Labor Statistics via FRED"
            loading={loading.cpi}
            error={errors.cpi}
            formatValue={formatIndex}
            seriesId="CPIAUCSL"
            lastUpdated={lastUpdated.cpi}
          />
          <ChartCard
            title="Infra-Annual Labor Statistics: Unemployment Rate Total"
            subtitle="Unemployment Rate (UNRATE) - Annual Average"
            data={chartData.unemployment}
            source="U.S. Bureau of Labor Statistics via FRED"
            loading={loading.unemployment}
            error={errors.unemployment}
            formatDate={formatYear}
            formatValue={formatPercent}
            seriesId="UNRATE"
            lastUpdated={lastUpdated.unemployment}
          />
          <ChartCard
            title="Interest Rates: Long-Term Government Bond Yields: 10-Year"
            subtitle="10-Year Treasury Constant Maturity Rate (GS10)"
            data={chartData.bondYields}
            source="Board of Governors of the Federal Reserve System via FRED"
            loading={loading.bondYields}
            error={errors.bondYields}
            formatDate={formatYear}
            formatValue={formatPercent}
            seriesId="GS10"
            lastUpdated={lastUpdated.bondYields}
          />
          <ChartCard
            title="Interest Rates: 3-Month or 90-Day Rates and Yields"
            subtitle="3-Month Treasury Bill Secondary Market Rate (TB3MS)"
            data={chartData.shortTermRates}
            source="Board of Governors of the Federal Reserve System via FRED"
            loading={loading.shortTermRates}
            error={errors.shortTermRates}
            formatDate={formatYear}
            formatValue={formatPercent}
            seriesId="TB3MS"
            lastUpdated={lastUpdated.shortTermRates}
          />
        </div>
      </main>
    </div>
  );
}
