import { useEffect, useState } from "react";
import type { Coin } from "./types/Coin";
import HomePage from "./pages/Home";
import { Route, Routes } from "react-router";
import AboutPage from "./pages/About";
import Header from "./components/Header";
import NotFoundPage from "./pages/NotFound";
import CoinDetails from "./pages/CoinDetails";

const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [coins, setCoins] = useState<Array<Coin>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [limit, setLimit] = useState(50);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("market_cap_desc");

  useEffect(() => {
    const fetchCoinsAsync = async () => {
      try {
        setLoading(true);
        const result = await fetch(
          `${API_URL}?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
        );

        if (!result.ok) {
          throw new Error("Failed to fetch data.");
        }
        const data: Coin[] = await result.json();
        setCoins((_) => [...data]);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoinsAsync();
  }, [limit]);

  const onFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(event.target.value);
  };

  const onLimitChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLimit(Number(event.target.value));
  };

  const onSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(event.target.value);
  };

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              coins={coins}
              sortBy={sortBy}
              loading={loading}
              error={error}
              limit={limit}
              filter={filter}
              onFilterChange={onFilterChange}
              onLimitChange={onLimitChange}
              onSortChange={onSortChange}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/coins/:id" element={<CoinDetails />} />

        {/* 404 NotFound must be the last route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default App;
