# Search Console content refresh briefs (n8n + Claude)

An n8n workflow that pulls Google Search Console data every week, flags the pages that are closest to winning more traffic, and drafts a refresh brief for each one with Claude. Every brief lands in a Google Sheet for a person to review before anything changes on the site.

> **Status:** built and tested with sample data. The workflow process: 

<img width="2306" height="559" alt="image" src="https://github.com/user-attachments/assets/a813ade7-0ea2-46df-9b3c-386249b1a388" />

## The problem

Content teams spend hours each month digging through Search Console to decide which pages to update. Most of that time goes to finding the pages, not improving them. The pages that pay off fastest are usually:

- **Striking-distance pages:** ranking in positions 8–20 for a query, close enough that a better page can reach the top results.
- **Low-CTR pages:** shown often (100+ impressions) but clicked rarely (under 1%), which usually means the title or snippet doesn't match what searchers want.

This workflow finds those pages automatically and gives an editor a head start on each one.

## How it works

```mermaid
flowchart LR
  A[Every Monday 8am] --> B[Get Search Console data]
  B --> C[Flag opportunities]
  C --> D[Draft refresh brief]
  E[Claude] -.-> D
  D --> F[Save to Google Sheet]
  F --> G[Human review]
```

| Node | What it does |
|---|---|
| **Every Monday 8am** | Schedule trigger, runs weekly. |
| **Get Search Console data** | Calls the Search Analytics API for the last 28 days, grouped by page and query. |
| **Flag opportunities** | A short JavaScript step ([`flag-opportunities.js`](flag-opportunities.js)) that keeps striking-distance and low-CTR rows, labels why each was flagged, and sorts by impressions. |
| **Draft refresh brief** | Sends each flagged page to Claude with a structured prompt ([`refresh-brief.md`](refresh-brief.md)): a new title, a meta description, and a three-line refresh brief. |
| **Save to Google Sheet** | Appends one row per page, with empty columns for the reviewer. |

## Human review

AI drafts the brief; a person decides what ships. The sheet has three columns the workflow leaves blank:

- `reviewed_by`
- `final_version`: what was actually published
- `what_i_changed`: how and why the AI draft was edited

The prompt also tells Claude to write **[CHECK]** instead of inventing a fact, price, or statistic, so gaps are easy to spot.

### Example of an edit *(fill in after the first real run)*

| | |
|---|---|
| **Query** | |
| **Claude's suggested title** | |
| **What I published** | |
| **Why I changed it** | |

## Try it yourself

1. Import [`gsc-content-refresh.json`](gsc-content-refresh.json) into n8n (**Workflows → Import from file**).
2. Connect three credentials: Google OAuth2 (scope `https://www.googleapis.com/auth/webmasters.readonly`), Anthropic, and Google Sheets. See [`configuration.md`](configuration.md).
3. In **Get Search Console data**, replace the site in the URL with your own Search Console property, URL-encoded.
4. In **Save to Google Sheet**, paste your sheet's URL. Create a tab called `Briefs` with the column headers listed in [`configuration.md`](configuration.md).
5. No search data yet? Pin [`gsc-response-sample.json`](gsc-response-sample.json) to the **Get Search Console data** node and run the rest of the workflow on it.

The result after connecting n8n to Claude & Google Search Console:  

<img width="2505" height="1843" alt="image" src="https://github.com/user-attachments/assets/2d3b391b-3999-491f-b214-4294ce36f81c" />

The full result is here: https://docs.google.com/spreadsheets/d/1OGEyA6HqoERNIOTnDKOjULex1cnjG3-CBHUHkFd80ds/edit?gid=736097423#gid=736097423 

Note: The results highlighted here are from my portfolio.

The full automation process after configuration in n8n: 

<img width="3408" height="1913" alt="image" src="https://github.com/user-attachments/assets/8a36fa1f-5d36-41aa-a509-a0081d7960e6" />

## What I'd add next

- Compare each week with the previous one to show whether refreshed pages moved.
- Check whether each flagged query already appears in AI Overviews, and adjust the brief toward getting cited.
- Send a short Slack or email digest of the top three pages.

## Files

| File | What it is |
|---|---|
| `gsc-content-refresh.json` | Importable n8n workflow |
| `flag-opportunities.js` | JavaScript used in the Code node |
| `refresh-brief.md` | The Claude prompt and why it's written that way |
| `gsc-response-sample.json` | Sample Search Console response for testing |
| `configuration.md` | Setup, tuning and troubleshooting |
| `workflow-canvas.png` | Screenshot of the workflow *(add after building)*|



