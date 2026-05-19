/**
 * Performance Optimization Utilities
 * Lazy loading, memoization, and caching strategies
 */

// 1. Lazy Image Loading Hook
export const useLazyImage = (src, placeholder = null) => {
  const [imageSrc, setImageSrc] = React.useState(placeholder || src);
  const [imageRef, setImageRef] = React.useState();

  React.useEffect(() => {
    let observer;

    if (imageRef && imageSrc === placeholder) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setImageSrc(src);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01 }
      );
      observer.observe(imageRef);
    }

    return () => observer?.disconnect();
  }, [imageRef, imageSrc, src, placeholder]);

  return [imageSrc, setImageRef];
};

// 2. API Cache Manager
class CacheManager {
  constructor(ttl = 5 * 60 * 1000) {
    // 5 minutes default TTL
    this.cache = new Map();
    this.ttl = ttl;
  }

  set(key, value) {
    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl,
    });
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  clear() {
    this.cache.clear();
  }

  isValid(key) {
    return this.get(key) !== null;
  }
}

export const apiCache = new CacheManager();

// 3. Debounce Hook
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = React.useState(value);

  React.useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

// 4. Throttle Hook
export const useThrottle = (callback, delay = 500) => {
  const lastRunRef = React.useRef(Date.now());

  return React.useCallback(
    (...args) => {
      const now = Date.now();
      if (now - lastRunRef.current >= delay) {
        callback(...args);
        lastRunRef.current = now;
      }
    },
    [callback, delay]
  );
};

// 5. Memoization Hook
export const useMemo = (factory, deps) => {
  const valueRef = React.useRef();
  const depsRef = React.useRef();

  if (!depsRef.current || !deps || depsAreDifferent(depsRef.current, deps)) {
    valueRef.current = factory();
    depsRef.current = deps;
  }

  return valueRef.current;
};

function depsAreDifferent(prevDeps, nextDeps) {
  if (!prevDeps || prevDeps.length !== nextDeps.length) return true;
  for (let i = 0; i < prevDeps.length; i++) {
    if (prevDeps[i] !== nextDeps[i]) return true;
  }
  return false;
}

// 6. Local Storage with Expiry
export const storageWithExpiry = {
  setItem: (key, value, ttl = 24 * 60 * 60 * 1000) => {
    const item = {
      value,
      expiry: Date.now() + ttl,
    };
    localStorage.setItem(key, JSON.stringify(item));
  },

  getItem: (key) => {
    const item = localStorage.getItem(key);
    if (!item) return null;

    try {
      const parsed = JSON.parse(item);
      if (Date.now() > parsed.expiry) {
        localStorage.removeItem(key);
        return null;
      }
      return parsed.value;
    } catch {
      return null;
    }
  },

  removeItem: (key) => localStorage.removeItem(key),
  clear: () => localStorage.clear(),
};

// 7. Performance Monitor
export const performanceMonitor = {
  metrics: {},

  start: (label) => {
    performanceMonitor.metrics[label] = performance.now();
  },

  end: (label) => {
    if (!performanceMonitor.metrics[label]) return;
    const duration = performance.now() - performanceMonitor.metrics[label];
    console.log(`${label}: ${duration.toFixed(2)}ms`);
    delete performanceMonitor.metrics[label];
    return duration;
  },
};

// 8. Request Deduplication
class RequestDeduplicator {
  constructor() {
    this.pendingRequests = new Map();
  }

  async execute(key, asyncFn) {
    if (this.pendingRequests.has(key)) {
      return this.pendingRequests.get(key);
    }

    const promise = asyncFn();
    this.pendingRequests.set(key, promise);

    try {
      return await promise;
    } finally {
      this.pendingRequests.delete(key);
    }
  }
}

export const requestDeduplicator = new RequestDeduplicator();

export default {
  useLazyImage,
  useDebounce,
  useThrottle,
  useMemo,
  apiCache,
  storageWithExpiry,
  performanceMonitor,
  requestDeduplicator,
};
