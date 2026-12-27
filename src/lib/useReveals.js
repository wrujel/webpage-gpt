import { useRef } from "react";
import { useGSAP, reveals } from "./gsapSetup";

/** Ref for a page root whose data-split / data-reveal children animate in. */
export function useReveals() {
  const scope = useRef(null);
  useGSAP(() => reveals(scope.current), { scope });
  return scope;
}
