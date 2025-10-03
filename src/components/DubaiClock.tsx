import { useEffect, useState } from "react";
import { format } from "date-fns";
import { toZonedTime } from "date-fns-tz";

const DubaiClock = () => {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const torontoTime = toZonedTime(time, "America/Toronto");
  const formattedTime = format(torontoTime, "h:mm:ss a");

  return (
    <div className="backdrop-blur-md bg-accent/30 border border-border px-6 py-3 text-sm flex-1">
      <span className="text-secondary">Toronto: </span>
      <span className="text-primary font-medium tabular-nums">{formattedTime}</span>
    </div>
  );
};

export default DubaiClock;
