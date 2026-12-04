import { useEffect, useState } from "react";
import type { CoinReward } from "../../features/active-quest/components/FlyingCoin/FlyingCoin";
import { playSound } from "../../lib/sound";

type CoinCounter = { previousBalance: number | null };
export const COIN_LANDING_SPIN_SECONDS = 0.72;

export function useCoinBalanceAnimation(coins: number, reduceMotion: boolean) {
  const [counter, setCounter] = useState<CoinCounter | null>(null);
  const [reward, setReward] = useState<CoinReward | null>(null);

  useEffect(() => {
    if (!counter) return;
    const settledDuration = reward?.impact && !reduceMotion
      ? COIN_LANDING_SPIN_SECONDS * 1_000 + 80
      : 340;
    const timeout = window.setTimeout(() => {
      setCounter(null);
      setReward(null);
    }, counter.previousBalance === null ? settledDuration : 4_500);
    return () => window.clearTimeout(timeout);
  }, [counter, reward, reduceMotion]);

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
