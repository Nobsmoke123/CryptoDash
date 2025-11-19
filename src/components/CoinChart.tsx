import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";

import "chartjs-adapter-date-fns";
import { useEffect, useState } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);

const API_URL = import.meta.env.VITE_COIN_API_URL;

export type ChartData = {
  datasets: [
    {
      label: string;
      data: Array<{ x: number; y: number }>;
      fill: boolean;
      borderColor: string;
      backgroundColor: string;
      pointRadius: number;
      tension: number;
    }
  ];
};

const CoinChart = ({ coinId }: { coinId: string }) => {
  const [chartData, setChatData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchChartDataAsync = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data.");
        }

        const data = (await response.json()) as {
          market_cap: Array<number[]>;
          prices: Array<number[]>;
          total_volumes: Array<number[]>;
        };

        const prices = data.prices.map((price) => ({
          x: price[0],
          y: price[1],
        }));

        setChatData({
          datasets: [
            {
              label: "Price (USD)",
              data: prices,
              fill: true,
              borderColor: "#007bff",
              backgroundColor: "rgba(0, 123, 255, 0.1)",
              pointRadius: 0,
              tension: 0.3,
            },
          ],
        });
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchChartDataAsync();
  }, [coinId]);

  if (loading) {
    return <p className="text-white">Loading chat data.</p>;
  }

  return (
    <div className="mt-6 mb-4 bg-white ">
      {chartData && !error && (
        <Line
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: {
                mode: "index",
                intersect: false,
              },
            },
            scales: {
              x: {
                type: "time",
                time: {
                  unit: "day",
                },
                ticks: {
                  autoSkip: true,
                  maxTicksLimit: 7,
                },
              },
              y: {
                ticks: {
                  callback: (value) => `$${value.toLocaleString()}`,
                },
              },
            },
          }}
        />
      )}
    </div>
  );
};

export default CoinChart;
