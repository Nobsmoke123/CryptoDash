import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { CoinDetail } from "../types/CoinDetail";
import Spinner from "../components/Spinner";
import StatsCard from "../components/StatsCard";
import WebLinks from "../components/WebLinks";
import CoinChart from "../components/CoinChart";

const CoinDetails = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState<CoinDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = import.meta.env.VITE_COIN_API_URL;

  useEffect(() => {
    const fetchCoinAsync = async () => {
      try {
        setLoading(true);
        const result = await fetch(`${API_URL}/${id}`);
        if (!result.ok) {
          throw new Error("Failed to fetch coin.");
        }
        const data = await result.json();
        setCoin(data);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoinAsync();
  }, [id]);

  return (
    <div className="max-w-xl mx-auto text-white border border-slate-700 rounded-lg px-6 py-6">
      <Link to={"/"} className="text-xs font-semibold">
        {" "}
        ← Go back home
      </Link>
      <h1 className="text-white text-4xl text-center font-bold mb-6">
        {coin ? `${coin.name} (${coin.symbol.toUpperCase()})` : "Coin Details"}
      </h1>

      {loading && <Spinner />}
      {error && <div className="">{error}</div>}

      {!loading && !error && coin && (
        <>
          <img
            src={coin.image.large}
            alt={coin.name}
            className="size-30 mx-auto mb-6"
          />

          <div className="max-w-xl h-50 text-center overflow-y-scroll  p-3 text-wrap mb-4">
            {coin.description.en.split(". ").map((paragraph) => (
              <p className="text-white text-sm text-left mb-2" key={paragraph}>
                {paragraph.trim()}.
              </p>
            ))}
          </div>

          <h4 className="text-white text-md">Statistics</h4>
          <p className="text-xs font-light">
            (Last Updated:{" "}
            {new Date(coin.market_data.last_updated).toLocaleDateString()})
          </p>
          <div className="flex gap-2 flex-wrap mt-2 mb-4">
            <StatsCard
              label="Rank"
              text={`🏆 ${coin.market_cap_rank}`}
              cssClass="bg-green-500/50 p-2"
            />

            <StatsCard
              label="Current Price"
              text={`$${coin.market_data.current_price.usd.toLocaleString()}`}
              cssClass="bg-green-500/50 p-2"
            />

            <StatsCard
              label="Market Cap"
              text={`$${coin.market_data.market_cap.usd.toLocaleString()}`}
              cssClass="bg-amber-500 p-2"
            />

            <StatsCard
              label="24h High"
              text={`$${coin.market_data.high_24h.usd.toLocaleString()}`}
              cssClass="bg-orange-500 p-2"
            />

            <StatsCard
              label="24h Low"
              text={`$${coin.market_data.low_24h.usd.toLocaleString()}`}
              cssClass="bg-red-500 p-2"
            />

            <StatsCard
              label="24h Price Change"
              text={`$${coin.market_data.price_change_24h.toFixed(2)} (
                ${coin.market_data.price_change_percentage_24h.toFixed(2)})%`}
              cssClass="bg-lime-600 p-2"
            />

            <StatsCard
              label="Circulating Supply"
              text={`${
                coin.market_data.circulating_supply?.toLocaleString() || "N/A"
              }`}
              cssClass="bg-emerald-600 p-2"
            />

            <StatsCard
              label="Total Supply"
              text={`${
                coin.market_data.total_supply?.toLocaleString() || "N/A"
              }`}
              cssClass="bg-teal-700 p-2"
            />

            <StatsCard
              label="All Time High"
              text={`$${coin.market_data.ath.usd.toLocaleString()} on
                ${new Date(
                  coin.market_data.ath_date.usd
                ).toLocaleDateString()}`}
              cssClass="bg-rose-500 p-2"
            />

            <StatsCard
              label="All Time Low"
              text={`$${coin.market_data.atl.usd.toLocaleString()} on 
                ${new Date(
                  coin.market_data.atl_date.usd
                ).toLocaleDateString()}`}
              cssClass="bg-blue-500/50 p-2"
            />
          </div>

          <CoinChart coinId={coin.id} />

          <div className="flex justify-between mb-6">
            {coin.links.homepage[0] && (
              <WebLinks
                link={coin.links.homepage[0]}
                text={`🌐 ${coin.name} Website`}
              />
            )}

            {coin.links.official_forum_url[0] && (
              <WebLinks
                link={coin.links.official_forum_url[0]}
                text={`🎭 ${coin.name} Forum`}
              />
            )}

            {coin.links.blockchain_site[0] && (
              <WebLinks
                link={coin.links.blockchain_site[0]}
                text={`🧩 Blockchain Explorer`}
              />
            )}
          </div>

          <h4 className="text-white text-sm">Categories</h4>
          <div className="flex gap-2 flex-wrap">
            {coin.categories.length > 0 &&
              coin.categories.map((category) => (
                <span className="text-xs border border-white-700 p-1 hover:bg-green-700">
                  {" "}
                  {category}
                </span>
              ))}
          </div>
        </>
      )}

      {!loading && !error && !coin && <p>No Data Found.</p>}
    </div>
  );
};

export default CoinDetails;
