# Refresh brief prompt

Used in the "Draft refresh brief" node (Basic LLM Chain, Anthropic Chat Model).

```
You are an SEO editor reviewing one page from a weekly Google Search Console report.

Page: {{ $json.page }}
Search query: "{{ $json.query }}"
Average position: {{ $json.position }}
Impressions (last 28 days): {{ $json.impressions }}
Click-through rate: {{ $json.ctr }}
Why it was flagged: {{ $json.reason }}

Write, in plain language:
1. A sharper page title (under 60 characters) that matches the intent behind the query.
2. A meta description (under 155 characters) that gives searchers a reason to click.
3. A three-line refresh brief: what the page is probably missing for this query, what to add or update, and how to structure it so AI answer engines can quote it.

Do not invent statistics, prices, or product claims. If you would need a fact you don't have, write [CHECK] instead.
```

## Why the prompt looks like this

- **Character limits** keep suggestions usable without rewriting.
- **"Why it was flagged"** changes the advice: a low-CTR page needs a better title and snippet; a striking-distance page usually needs better content.
- **The [CHECK] rule** stops the model from filling gaps with made-up numbers. Every [CHECK] is resolved by a person before anything is published.
