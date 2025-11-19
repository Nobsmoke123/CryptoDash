import { Link } from "react-router";

const Header = () => {
  return (
    <div className="text-white text-sm flex justify-end gap-6">
      <Link
        to={"/"}
        className="transition hover:bg-white hover:text-black hover:px-1"
      >
        Home
      </Link>
      <Link
        to={"/about"}
        className="transition hover:bg-white hover:text-black hover:px-1"
      >
        About
      </Link>
    </div>
  );
};

export default Header;
