import { useEffect, useState } from "react";
import type { CoinReward } from "../../features/active-quest/components/FlyingCoin/FlyingCoin";
import { playSound } from "../../lib/sound";

type CoinCounter = { previousBalance: number | null };

export function useCoinBalanceAnimation(coins: number) {
  const [counter, setCounter] = useState<CoinCounter | null>(null);
  const [reward, setReward] = useState<CoinReward | null>(null);

  useEffect(() => {
    if (!counter) return;
    const timeout = window.setTimeout(() => setCounter(null), counter.previousBalance === null ? 340 : 4_500);
    return () => window.clearTimeout(timeout);
  }, [counter]);

  return {
    displayedBalance: counter?.previousBalance ?? coins,
    showCounter: counter !== null,
    reward,
    start: () => {
      setCounter({ previousBalance: coins });
      setReward(null);
    },
    settle: (nextReward: CoinReward) => {
      setCounter({ previousBalance: null });
      setReward(nextReward);
      if (nextReward.impact) playSound("coinHit");
    },
  };
}
