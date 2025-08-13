export function safeNextTick(func: (...args: unknown[]) => void): void {
  try {
    setTimeout(() => {
      Promise.resolve(func()).catch();
    }, 1);
  } catch (_) {}
}
