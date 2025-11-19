import { Link } from "react-router";
import type { Coin } from "../types/Coin";

const CoinCard = ({ coin }: { coin: Coin }) => {
  return (
    <Link to={`/coins/${coin.id}`}>
      <div className="sm:max-w-full md:max-w-md lg:max-w-lg xl:max-w-xl p-6  bg-zinc-900 rounded-lg ">
        <div className="flex gap-4 sm:justify-between mb-4 sm:gap-4">
          <img
            className="size-15 transition hover:border hover:border-white hover:rounded-xl"
            src={coin.image}
            alt={coin.name}
          />
          <div className="sm:w-full flex flex-col ">
            <h2 className="text-white text-2xl font-semibold">{coin.name}</h2>
            <p className="text-gray-300 text-xs font-light">
              {coin.symbol.toUpperCase()}
            </p>
          </div>
        </div>
        <p className="text-sm text-semibold text-white">
          Price: ${coin.current_price.toLocaleString()}
        </p>
        <p
          className={
            coin.price_change_percentage_24h > 0
              ? "text-green-500 text-sm font-semibold"
              : "text-red-600 text-sm font-semibold"
          }
        >
          ${coin.price_change_percentage_24h?.toFixed(2)} %
        </p>
        <p className="text-white text-sm text-semibold">
          Market Cap: {coin.market_cap.toLocaleString()}
        </p>
        <p className="text-white text-sm text-semibold">
          Total Volume: {coin.total_volume.toLocaleString()}
        </p>
      </div>
    </Link>
  );
};

export default CoinCard;
