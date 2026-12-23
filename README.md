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

The node can also be used as a tool by the n8n AI Agent. See [Use with n8n AI Agent](#use-with-n8n-ai-agent).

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

## Ready-to-Import Workflow Templates

The [templates](templates/) folder has three full workflows you can import and run right away. See [templates/README.md](templates/README.md) for what each one does and the import steps.

- [Turn Any Web Page Into Clean RAG Markdown Chunks](templates/web-page-to-rag-markdown-chunks.json): reads a web page as Markdown with the free Tidy Byte Tools page reader and splits it into heading-based chunks for RAG.
- [Clean & Normalize Messy API JSON, SQL, and Dates](templates/repair-and-normalize-api-json-dates.json): repairs broken JSON, normalizes a date inside it to ISO-8601 UTC, and pretty-prints a SQL query.
- [AI Agent with Tidy Byte Tools Utility Toolkit](templates/ai-agent-data-utility-toolkit.json): a chat AI Agent with four Tidy Byte Tools tools attached (Repair JSON, Convert YAML and JSON, Format SQL, Normalize Date).

To import one: install the node (see Installation below), open a workflow in n8n, then use the menu and pick **Import from File**. No key is needed to start. For 200 calls a day, get a free key at [tidybytetools.com/api](https://tidybytetools.com/api/).

## Installation

### Self-hosted n8n

1. Open n8n and go to **Settings > Community Nodes**.
2. Select **Install**.
3. Enter `n8n-nodes-tidybytetools` and select **Install**.
4. Add the **Tidy Byte Tools** node to a workflow from the nodes panel.

From the command line, you can also run `npm install n8n-nodes-tidybytetools` in your n8n nodes folder (usually `~/.n8n/nodes`) and restart n8n. See the [n8n community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/).

### n8n Cloud

n8n Cloud only lets you install community nodes that n8n has verified, from the nodes panel. This node is not verified yet, so for now use it on self-hosted n8n. Once it is verified, you will be able to install it on n8n Cloud: open the **nodes panel** on the canvas, search for **Tidy Byte Tools**, and select **Install**.

## Use with n8n AI Agent

The Tidy Byte Tools node can be attached to an n8n **AI Agent** as a tool, so the agent can fix broken JSON, split Markdown, clean up dates or sanitize HTML when it needs to.

1. Add an **AI Agent** node to your workflow and connect a chat model to it.
2. Click **+** under the agent's **Tool** input and add the **Tidy Byte Tools** node.
3. Pick the **Resource** and **Operation** you want the agent to use, for example **Data > Repair JSON**.
4. On the input field (for example **Text** for Repair JSON), switch on the option that lets the model define the parameter. n8n fills the field with `$fromAI()`, for example:

```text
{{ $fromAI('text', 'The broken JSON text to repair', 'string') }}
```

5. Run the agent. It calls the tool and gets the result back as JSON.

Add one Tidy Byte Tools node per operation you want the agent to have. A credential is optional, the same as in a normal workflow.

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

## Benchmark

The Markdown chunking behind this node is tested in our public benchmark, which runs our free tools and popular free tools on the same files and shows every result, wins and losses. From the Dec 21, 2026 run:

- Markdown chunking: 0 broken tables and 0 broken code blocks, vs 20 broken tables and 10 broken code blocks for LangChain's header + recursive splitter.
- Broken JSON repair: 40 of 40 broken JSON cases fixed exactly, vs 37 of 40 for `json_repair`.

Full results and method: [tidybytetools.com/benchmarks](https://tidybytetools.com/benchmarks/?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-tidybytetools).

## Compatibility

Built with the official `@n8n/node-cli` (n8n nodes API version 1). Lint passes with the n8n community-node rules.

## More from Tidy Byte Tools

- Website and free browser tools: [tidybytetools.com](https://tidybytetools.com/?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-tidybytetools) · [tidybytetools.com/tools](https://tidybytetools.com/tools/?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-tidybytetools)
- Benchmark: [tidybytetools.com/benchmarks](https://tidybytetools.com/benchmarks/?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-tidybytetools)
- LangChain: [langchain-tidybytetools](https://github.com/tidybytetools/langchain-tidybytetools)
- LlamaIndex: [llama-index-tidybytetools](https://github.com/tidybytetools/llama-index-tidybytetools)
- MCP servers for AI helpers: [MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=tidybytetools)

## License

MIT
