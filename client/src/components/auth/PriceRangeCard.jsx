import lowestMarker from "../../assets/icons/price-lowest.svg";
import pharmacyMarker from "../../assets/icons/price-pharmacy.svg";

/**
 * Figma "Price range card": one medicine's price at each pharmacy on a line,
 * cheapest highlighted. The track is inset 8px each side; markers sit on it by price.
 */
export default function PriceRangeCard({ medicine, packInfo, dateLabel, prices, cheapest }) {
  const [min, ...others] = [...prices].sort((a, b) => a - b);
  const max = others.length ? others[others.length - 1] : min;
  const position = (price) => (max === min ? 0 : (price - min) / (max - min));

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="font-medium">{medicine}</p>
          <p className="text-small text-muted">{packInfo}</p>
        </div>
        <p className="ml-auto text-small text-muted">{dateLabel}</p>
      </div>

      <div
        className="relative h-12 max-w-[560px]"
        role="img"
        aria-label={`Prices range from LKR ${min} to LKR ${max} across ${prices.length} pharmacies`}
      >
        <div className="absolute inset-x-2 top-[11px] h-0.5 bg-line" />
        {others.map((price, index) => (
          <img
            key={index}
            src={pharmacyMarker}
            width="10"
            height="10"
            alt=""
            className="absolute top-[7px]"
            style={{ left: `calc(8px + ${position(price)} * (100% - 16px) - 5px)` }}
          />
        ))}
        <img src={lowestMarker} width="22" height="22" alt="" className="absolute top-px -left-[3px]" />
        <span className="absolute top-7 left-0 font-mono text-mono-sm text-brand">LKR {min}</span>
        <span className="absolute top-7 right-0 font-mono text-mono-sm text-muted">LKR {max}</span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 border-t border-line pt-3.5">
        <p className="font-medium">{cheapest.name}</p>
        <p className="text-small text-muted">{cheapest.detail}</p>
        <p className="ml-auto font-mono text-mono font-medium text-brand">LKR {cheapest.price}</p>
      </div>
    </div>
  );
}
