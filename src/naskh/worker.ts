interface Naskh {
  memory: WebAssembly.Memory;
  room(size: number): number;
  read(start: number, size: number): number;
}

onmessage = async ({ data }: MessageEvent<{ module: WebAssembly.Module; bytes: ArrayBuffer }>) => {
  let stage = -1;
  let done = 0;
  let last = 0;
  const step = (now: number, all: number) => {
    if (now !== stage) [stage, done, last] = [now, 0, 0];
    done++;
    if (done < all && performance.now() - last < 80) return;
    last = performance.now();
    postMessage({ stage, done, all });
  };
  try {
    const { exports } = await WebAssembly.instantiate(data.module, { page: { step } });
    const naskh = exports as unknown as Naskh;
    const size = data.bytes.byteLength;
    const start = naskh.room(size);
    new Uint8Array(naskh.memory.buffer).set(new Uint8Array(data.bytes), start);
    const answer = naskh.read(start, size);
    const [state, long, at] = new Uint32Array(naskh.memory.buffer, answer, 3);
    postMessage({ state, text: new TextDecoder().decode(new Uint8Array(naskh.memory.buffer, at, long)) });
  } catch {
    postMessage({ state: 3, text: '' });
  }
};
