import { useEffect, useState } from "react";
import type { CoinImpact } from "../../features/active-quest/components/FlyingCoin/FlyingCoin";
import { playSound } from "../../lib/sound";

export function useCoinBalanceAnimation(coins: number) {
  const [beforeFlight, setBeforeFlight] = useState<number | null>(null);
  const [impact, setImpact] = useState<CoinImpact | null>(null);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (beforeFlight === null) return;
    const timeout = window.setTimeout(() => setBeforeFlight(null), 3_000);
    return () => window.clearTimeout(timeout);
  }, [beforeFlight]);

  return {
    displayedBalance: beforeFlight ?? coins,
    impact,
    pulse,
    startFlight: () => setBeforeFlight(coins),
    landCoin: (nextImpact?: CoinImpact) => {
      setBeforeFlight(null);
      setImpact(nextImpact ?? null);
      setPulse((value) => value + 1);
      playSound("coinHit");
    },
  };
}
