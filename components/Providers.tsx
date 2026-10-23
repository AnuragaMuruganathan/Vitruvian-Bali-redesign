"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { BookingProvider } from "./Booking";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>{children}</BookingProvider>
    </MotionConfig>
  );
}
