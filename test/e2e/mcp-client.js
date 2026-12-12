// MCP client for the end-to-end test, run as its own Node process the way Claude Code connects:
// it trusts the app's certificate only through NODE_EXTRA_CA_CERTS.
// Usage: node mcp-client.js <url> <token> '<[{ "name": "tool", "arguments": {} }, …]>'
// Prints one JSON line: { tools: [names], results: [{ isError, data }] } or { error }
const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
const { StreamableHTTPClientTransport } = require('@modelcontextprotocol/sdk/client/streamableHttp.js');

(async () => {
  const [url, token, calls] = process.argv.slice(2);
  const client = new Client({ name: 'e2e', version: '1.0.0' });
  await client.connect(new StreamableHTTPClientTransport(new URL(url), { requestInit: { headers: { Authorization: 'Bearer ' + token } } }));
  const tools = (await client.listTools()).tools.map((x) => x.name).sort();
  const results = [];
  for (const c of JSON.parse(calls || '[]')) {
    const r = await client.callTool(c);
    const text = r.content && r.content[0] ? r.content[0].text : '';
    let data = text;
    try { data = JSON.parse(text); } catch { /* plain text */ }
    results.push({ isError: !!r.isError, data });
    if (c.pauseMs) await new Promise((res) => setTimeout(res, c.pauseMs));
  }
  await client.close();
  console.log(JSON.stringify({ tools, results }));
})().catch((e) => { console.log(JSON.stringify({ error: (e.cause && e.cause.code) || e.code || e.message })); });
