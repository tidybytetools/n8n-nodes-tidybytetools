# n8n-nodes-tidybytetools

**Fix broken JSON from AI nodes, split Markdown for RAG, and clean dates right inside n8n. Free to start, no sign-up.**

AI nodes often send back JSON with a missing quote or an extra comma, and your next node breaks. This node fixes it in one step, plus 7 other small jobs every workflow needs.

## What it does

| Resource | Operation | Use it when |
| --- | --- | --- |
| Data | Repair JSON | An AI node returns JSON that will not parse |
| Data | Shape Text Into JSON | You get key-value lines, CSV or a Markdown table and need JSON |
| Data | Convert YAML and JSON | You need YAML as JSON, or JSON as YAML |
| Data | Format SQL | You want a readable SQL query in a log or message |
| Text | Chunk Markdown | You split docs at their headings before sending them to a vector store |
| Text | Compare Two Texts | You want a line-by-line diff and a patch |
| Text | Normalize Date | Dates come in like "March 14, 2026 3:00 PM" and you need UTC or another timezone |
| Text | Sanitize HTML | You need to strip scripts and unsafe tags before saving or sending HTML |

The node can also be used as a tool by the n8n AI Agent.

## Sample output

Repair JSON, with input `{name: 'Ada', ok: True,}`:

```json
{
  "ok": true,
  "tool": "json-repair",
  "result": {
    "wasValid": false,
    "repaired": true,
    "value": { "name": "Ada", "ok": true },
    "text": "{\"name\":\"Ada\",\"ok\":true}"
  },
  "quota": { "used": 1, "limit": 50, "remaining": 49 }
}
```

Use `{{ $json.result.value }}` in the next node.

## Example workflow

Import [examples/repair-json-and-chunk-markdown.json](examples/repair-json-and-chunk-markdown.json) into n8n: open a workflow, then use the menu and pick Import from File, or paste the JSON on the canvas. It has a Start node and two Tidy Byte Tools nodes:

1. **Repair JSON** turns the broken text into real JSON.
2. **Chunk Markdown** splits a short guide at its headings.

Press **Execute workflow**. You do not need a key. We ran both nodes in n8n. Repair JSON gave back the fixed JSON, and Chunk Markdown gave 3 chunks, one for each heading.

## Install

In n8n, go to **Settings > Community Nodes > Install** and enter `n8n-nodes-tidybytetools`.
Follow the [n8n community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/) if you self-host.

## Credentials

You do not need a key to start. Without one you get 50 calls a day per IP address.

For 200 calls a day, get a free key once:

```bash
curl -X POST https://api.tidybytetools.com/keys -H "content-type: application/json" -d '{"label":"my n8n"}'
```

Then add a **Tidy Byte Tools API** credential in n8n and paste the key. The key is sent in the `X-Api-Key` header.

## Limits

- Up to 16 KB of input per call. Bigger jobs should use the paid Apify actors below.
- 30 calls per minute.
- Errors come back with a clear message, like `"Send POST with a JSON body."`, and n8n shows them on the node.
- What the API keeps, and for how long, is on [tidybytetools.com/privacy](https://tidybytetools.com/privacy/).

## Need bulk work?

For whole files and big batches, use the paid Apify actors, such as [Markdown RAG Chunker](https://apify.com/tidybytetools/markdown-rag-chunker), [PDF Table Pull](https://apify.com/tidybytetools/pdf-table-pull) and [Doc to Markdown](https://apify.com/tidybytetools/doc-to-markdown). Free local versions live at [github.com/tidybytetools](https://github.com/tidybytetools).

## Compatibility

Built with the official `@n8n/node-cli` (n8n nodes API version 1). Lint passes with the n8n community-node rules.

## License

MIT
