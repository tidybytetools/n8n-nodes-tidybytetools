# Ready-to-Import Workflow Templates

Three workflows that use the [Tidy Byte Tools](https://tidybytetools.com/?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-tidybytetools) community node for n8n. Each one is a JSON file you import into n8n and run as it is, with sample data already filled in.

| Template | What it does | Starts from |
| --- | --- | --- |
| [Turn Any Web Page Into Clean RAG Markdown Chunks](web-page-to-rag-markdown-chunks.json) | Reads any web page as clean Markdown with the free Tidy Byte Tools page reader, then splits it at its headings into chunks for embeddings and a vector store. One item per chunk comes out. | Manual run, or a `POST` webhook |
| [Clean & Normalize Messy API JSON, SQL, and Dates](repair-and-normalize-api-json-dates.json) | Repairs broken JSON (single quotes, trailing commas, Python `True`), turns a messy date inside it into ISO-8601 UTC, and pretty-prints a SQL query. | Manual run, or a `POST` webhook |
| [AI Agent with Tidy Byte Tools Utility Toolkit](ai-agent-data-utility-toolkit.json) | An n8n AI Agent in chat that can call four Tidy Byte Tools tools while it answers: Repair JSON, Convert YAML and JSON, Format SQL and Normalize Date. | Chat message |

## The templates

### 1. Turn any web page into clean RAG Markdown chunks

File: [web-page-to-rag-markdown-chunks.json](web-page-to-rag-markdown-chunks.json)

1. **Page URL** holds the sample address, `https://docs.n8n.io/`. Change it to your page.
2. **Read page as Markdown** calls `https://api.tidybytetools.com/r/<url>?format=json`. This free reader needs no sign-up and no key.
3. **Chunk Markdown (Tidy Byte Tools)** splits the Markdown at its headings and keeps tables and code blocks whole.
4. **Split chunks into items** turns the chunks into one item each, ready for an embeddings node.

To run it from another system, send `POST` to the webhook path `web-page-to-rag-markdown` with the JSON body `{"url": "https://example.com"}`. The webhook answers with the chunks.

We ran this template in n8n 2.50 with the sample page. It returned 5 Markdown chunks, split by heading, with no JSON text inside them.

### 2. Clean and normalize messy API JSON, SQL and dates

File: [repair-and-normalize-api-json-dates.json](repair-and-normalize-api-json-dates.json)

1. **Sample messy input** holds broken JSON with a date inside, plus a one-line SQL query.
2. **Repair JSON** fixes the broken JSON. The real JSON is in `{{ $json.result.value }}`.
3. **Normalize date** reads the `created` date from the repaired JSON and returns ISO-8601 in UTC (`{{ $json.result.utc }}`).
4. **Format SQL** runs beside the JSON branch and pretty-prints the query with upper-case keywords (`{{ $json.result.text }}`).

To send your own data, send `POST` to the webhook path `repair-and-normalize-json` with the JSON body `{"payload": "<broken JSON text>", "sql": "<SQL query>"}`. Fields you leave out use the sample data.

We ran this template in n8n 2.50. The broken sample JSON came back as real JSON, the date became `2026-03-14T15:00:00.000Z`, and the SQL query came back formatted.

### 3. AI Agent with the Tidy Byte Tools utility toolkit

File: [ai-agent-data-utility-toolkit.json](ai-agent-data-utility-toolkit.json)

A chat trigger starts an **AI Agent**. Four Tidy Byte Tools tool nodes are connected to the agent's **Tool** input: **Repair JSON**, **Convert YAML and JSON**, **Format SQL** and **Normalize Date**. Their input fields use `$fromAI()`, so the model fills them in from the chat.

The template has no chat model, because every model needs your own credential. Add any chat model under the agent, for example **OpenAI Chat Model**, **Anthropic Chat Model** or **Google Gemini Chat Model**, then open the chat and try: *"Fix this JSON: {name: 'Ada', ok: True,}"*.

## Import in about 1 minute

These templates need self-hosted n8n. n8n Cloud only installs community nodes that n8n has verified, and this node is not verified yet.

1. Install the node: in n8n open **Settings > Community Nodes**, select **Install**, enter `n8n-nodes-tidybytetools@0.1.1`, and select **Install**.
2. Download a template JSON file from this folder.
3. In n8n, create a new workflow (or open an empty one), open the **...** menu at the top right, and choose **Import from File**. You can also paste the JSON straight onto the canvas.
4. For templates 1 and 2, click **Execute workflow**. For template 3, add a chat model first, then open the chat.

You can also import from the command line with `n8n import:workflow --input=<file>.json`.

## API key (optional)

The Tidy Byte Tools node works without a key: 50 calls a day per IP address. For 200 calls a day, get a free key at [tidybytetools.com/api](https://tidybytetools.com/api/), then add a **Tidy Byte Tools API** credential in n8n and pick it on each Tidy Byte Tools node. Each call takes up to 16 KB of input.

## More

- Node docs and install help: [main README](../README.md)
- Smaller example workflow: [examples/repair-json-and-chunk-markdown.json](../examples/repair-json-and-chunk-markdown.json)
