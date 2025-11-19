const StatsCard = ({
  label,
  text,
  cssClass,
}: {
  label: string;
  text: string;
  cssClass: string;
}) => {
  return (
    <div className={cssClass}>
      <h3 className="text-sm font-semibold">{label}</h3>
      <p className="text-xs font-light">{text}</p>
    </div>
  );
};

export default StatsCard;
