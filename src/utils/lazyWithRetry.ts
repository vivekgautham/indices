import { ComponentType, lazy, LazyExoticComponent } from "react";

/**
 * Wraps dynamic React.lazy imports with automated retry and cache-busting
 * to prevent blank screens when new production versions/chunks are deployed.
 */
export function lazyWithRetry<
  P = object,
  T extends ComponentType<P> = ComponentType<P>,
>(
  factory: () => Promise<{ default: T }>,
): LazyExoticComponent<T> {
  return lazy(async () => {
    const sessionKey = "chunk_force_refresh";
    let hasRefreshed = false;
    try {
      hasRefreshed = sessionStorage.getItem(sessionKey) === "true";
    } catch {
      // Ignore storage errors in sandboxed/private contexts
    }

    try {
      const module = await factory();
      try {
        sessionStorage.removeItem(sessionKey);
      } catch {
        // Ignore storage errors
      }
      return module;
    } catch (error) {
      if (!hasRefreshed) {
        // Mark that we are refreshing once to fetch the latest bundle assets
        try {
          sessionStorage.setItem(sessionKey, "true");
        } catch {
          // If sessionStorage is blocked, avoid an infinite reload loop and surface error
          throw error;
        }
        window.location.reload();
        return new Promise(() => {}); // Halt execution while page reloads
      }

      // If already refreshed and still failing, throw to ErrorBoundary
      try {
        sessionStorage.removeItem(sessionKey);
      } catch {
        // Ignore storage errors
      }
      throw error;
    }
  });
}
