export function prepareOrder(values, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Отменено", "AbortError"));
      return;
    }
    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException("Отменено", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      resolve({ prepared: true, topic: values.topic });
    }, 800);
    signal?.addEventListener("abort", abort, { once: true });
  });
}
