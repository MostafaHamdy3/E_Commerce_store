import { type DehydratedState, dehydrate } from "@tanstack/react-query";

import { storage } from "../../shared/utils/storage";
import { queryClient } from "./QueryProvider";

const QUERY_CACHE_KEY = "queryCache";

export const saveQueryCache = () => {
  try {
    const dehydratedState = dehydrate(queryClient);
    storage.set(QUERY_CACHE_KEY, JSON.stringify(dehydratedState));
  } catch (error) {
    console.warn("saveQueryCache failed:", error);
  }
};

export const loadQueryCache = (): DehydratedState | undefined => {
  try {
    const saved = storage.getString(QUERY_CACHE_KEY);
    return saved ? JSON.parse(saved) : undefined;
  } catch (error) {
    console.warn("loadQueryCache failed:", error);
    return undefined;
  }
};

export const clearQueryCache = () => {
  try {
    storage.delete(QUERY_CACHE_KEY);
  } catch (error) {
    console.warn("clearQueryCache failed:", error);
  }
};
