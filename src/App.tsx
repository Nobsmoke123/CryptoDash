import { useEffect, useState } from "react";
import CoinCard from "./components/CoinCard";
import type { Coin } from "./types/Coin";
import SortControl from "./components/SortControl";
import LimitControl from "./components/LimitControl";
import FilterControl from "./components/FilterControl";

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

  const filteredCoins = coins
    .filter(
      (coin) =>
        coin.symbol.toLowerCase().includes(filter.toLocaleLowerCase()) ||
        coin.name.toLowerCase().includes(filter.toLowerCase())
    )
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case "market_cap_desc":
          return b.market_cap - a.market_cap;
        case "market_cap_asc":
          return a.market_cap - b.market_cap;
        case "price_desc":
          return b.current_price - a.current_price;
        case "price_asc":
          return a.current_price - b.current_price;
        case "volume_desc":
          return b.total_volume - a.total_volume;
        case "volume_asc":
          return a.total_volume - b.total_volume;
        case "change_desc":
          return b.price_change_percentage_24h - a.price_change_percentage_24h;
        case "change_asc":
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
        default:
          return 0;
      }
    });

  return (
    <div>
      <h1 className="text-white text-3xl font-bold">🚀 Crypto Dash</h1>
      {loading && <p className="text-white text-sm font-bold">Loading...</p>}
      {error && <div className="">{error}</div>}

      <div className="mt-4 flex justify-between gap-4">
        <FilterControl filter={filter} onFilterChange={onFilterChange} />

        <SortControl sortBy={sortBy} onSortChange={onSortChange} />

        <LimitControl limit={limit} onLimitChange={onLimitChange} />
      </div>

      {!loading && !error && (
        <main className="mt-4 mx-auto grid gap-4 sm:grid-cols-1 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 2xl:gap-6     ">
          {filteredCoins.length > 0 ? (
            filteredCoins.map((coin) => <CoinCard key={coin.id} coin={coin} />)
          ) : (
            <p className="text-xs text-white font-bold"> No matching coins</p>
          )}
        </main>
      )}
    </div>
  );
};

export default App;
