import { BarLoader } from "react-spinners";
const Spinner = ({
  color = "blue",
  size = 150,
}: {
  color?: string;
  size?: number;
}) => {
  const override = {
    display: "block",
    margin: "0 auto",
  };
  return (
    <div className="">
      <BarLoader
        color={color}
        aria-setsize={size}
        aria-label="Loading..."
        cssOverride={override}
      />
    </div>
  );
};

export default Spinner;
