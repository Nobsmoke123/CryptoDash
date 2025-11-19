const AboutPage = () => {
  return (
    <div className="max-w-xl mx-auto bg-zinc-500/50 px-4 py-6 text-white rounded-lg">
      <h1 className="text-white text-4xl font-bold mb-4">About Crypto Dash</h1>
      <p className="text-md font-thin leading-4 mb-4">
        Crypto Dash is a simple React application that displays live
        cryptocurrency data using the CoinGecko API.
      </p>
      <p className="text-md font-thin leading-4 mb-4">
        You can explore the top cryptocurrencies by market cap, filter by name
        or symbol, and sort them by price, market cap, or 24-hour change.
      </p>
      <p className="text-md font-thin leading-4 mb-4">
        This project is built as part of a React tutorial to help you understand
        hooks, components, state management, and integrating with external APIs.
      </p>
      <p className="text-md font-thin leading-4 mb-4">
        🚀 Future features might include detailed coin views, favorites,
        pagination, and much more!
      </p>
    </div>
  );
};

export default AboutPage;
