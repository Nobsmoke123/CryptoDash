import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="max-w-xl mx-auto border border-slate-500 py-6 px-4">
      <h1 className="text-white text-center text-5xl font-bold mb-8">
        404 Not Found!
      </h1>
      <p className="text-white text-sm text-center mb-6">
        Oops! The page you're looking for does not exist
      </p>
      <Link
        to={"/"}
        className="block w-30 h-10 p-2 mx-auto text-white font-bold rounded-lg shadow-xl/30 shadow-indigo-900/50 text-sm text-center bg-slate-900 "
      >
        Go back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
