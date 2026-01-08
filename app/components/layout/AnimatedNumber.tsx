"use client";

import { animate, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

type AnimatedNumberProps = {
  value: number;
  duration?: number;
  suffix?: string;
};

export const AnimatedNumber = ({
  value,
  duration = 2,
  suffix = "",
}: AnimatedNumberProps) => {
  const motionValue = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState<number>(0);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return controls.stop;
  }, [motionValue, value, duration]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
};
