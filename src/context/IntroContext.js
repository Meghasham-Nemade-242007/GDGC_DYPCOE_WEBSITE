import { createContext } from "react";

/**
 * True once the splash screen has started revealing the page (or when there is no splash).
 * Pages read it to hold their intro animations until the visitor can actually see them.
 */
export const IntroContext = createContext(true);
