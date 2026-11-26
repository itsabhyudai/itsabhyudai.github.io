/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from "react";

export const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: false });

export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

export default function StatusBar({ now, light }) {
  return (
    <div className={`ios-status${light ? " is-light" : ""}`}>
      <span className="ios-time">{timeFmt.format(now)}</span>
      <span className="ios-island" aria-hidden="true" />
      <span className="ios-indicators" aria-hidden="true">
        <svg viewBox="0 0 18 12" width="18" height="12">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 4.6} y={9 - i * 3} width="3.2" height={3 + i * 3} rx="0.8" fill="currentColor" />
          ))}
        </svg>
        <svg viewBox="0 0 16 12" width="16" height="12">
          <path d="M8 10.8 10.3 8.4a3.3 3.3 0 0 0-4.6 0ZM3.4 6.1a6.6 6.6 0 0 1 9.2 0l1.4-1.5a8.6 8.6 0 0 0-12 0Zm-2.8-3a10.5 10.5 0 0 1 14.8 0L16 2.2" fill="currentColor" stroke="currentColor" strokeWidth=".4" />
        </svg>
        <span className="ios-batt">
          <span />
        </span>
      </span>
    </div>
  );
}
