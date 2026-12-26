import address from './naskh.bin?url';

let ready: Promise<WebAssembly.Module> | undefined;

const fetched = async (tell: (part: number) => void) => {
  const answer = await fetch(address);
  if (!answer.ok || !answer.body) throw new Error(String(answer.status));
  const all = Number(answer.headers.get('content-length')) || 7e6;
  let got = 0;
  const count = new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
    transform(piece, out) {
      got += piece.length;
      tell(Math.min(got / all, 1));
      out.enqueue(piece);
    },
  });
  const whole = answer.body.pipeThrough(count).pipeThrough(new DecompressionStream('gzip'));
  return WebAssembly.compile(await new Response(whole).arrayBuffer());
};

export const load = (tell: (part: number) => void) => {
  ready ??= fetched(tell).catch((error) => {
    ready = undefined;
    throw error;
  });
  return ready;
};
