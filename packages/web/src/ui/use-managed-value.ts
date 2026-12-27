"use client";

import { useState } from "react";

/** Undefined delegates storage to the control. Keep null available for an empty choice. */
export function useManagedValue<T>(
  value: T | undefined,
  initial: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const [local, setLocal] = useState(initial);
  return [
    value === undefined ? local : value,
    (next) => {
      if (value === undefined) setLocal(next);
      onChange?.(next);
    },
  ];
}
