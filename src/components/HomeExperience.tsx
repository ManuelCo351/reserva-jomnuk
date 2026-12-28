"use client";

import { useCallback, useState } from "react";
import { IntroCurtain } from "./IntroCurtain";
import { BottleShowcaseExperience } from "./BottleShowcaseExperience";

export function HomeExperience() {
  const [heroRevealed, setHeroRevealed] = useState(false);

  const handleReveal = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  return (
    <>
      <IntroCurtain onReveal={handleReveal} />
      <BottleShowcaseExperience heroRevealed={heroRevealed} />
    </>
  );
}
