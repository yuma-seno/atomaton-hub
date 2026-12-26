export default { async fetch() {
  const gz = await new Response(new Blob(['{"a":1}']).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
  return new Response(new Uint8Array(gz), { encodeBody: "manual", headers: { "content-type": "application/json", "content-encoding": "gzip" } });
} };
