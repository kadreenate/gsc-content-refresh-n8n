# Configuration

Account sign-ups are not covered here. This covers what to configure once you have a Google account, an n8n instance, and an Anthropic API key.

## 1. Google Cloud project and API

1. In Google Cloud Console, create a project (for example, `gsc-content-refresh`).
2. Go to **APIs & Services → Library**, search for **Google Search Console API**, and click **Enable**.
3. Go to **APIs & Services → OAuth consent screen**. Choose **External**, fill in the app name and your email, and add your own Google account under **Test users**.
4. Go to **APIs & Services → Credentials → Create credentials → OAuth client ID**. Choose **Web application**.
5. Under **Authorized redirect URIs**, paste the OAuth Redirect URL that n8n shows when you create the credential in step 2 below.
6. Copy the **Client ID** and **Client secret**.

## 2. n8n credentials

| Credential | Settings |
|---|---|
| **Google OAuth2 API** | Client ID and secret from above. Scope: `https://www.googleapis.com/auth/webmasters.readonly`. Click **Sign in with Google**. |
| **Anthropic** | Your Anthropic API key. |
| **Google Sheets OAuth2** | Sign in with the Google account that owns the output sheet. |

The Google account must be a verified owner or user of the Search Console property, or the API returns a 403.

## 3. Search Console property in the URL

The API expects the property exactly as it appears in Search Console, URL-encoded:

| Property | Encoded |
|---|---|
| `https://example.com/` | `https%3A%2F%2Fexample.com%2F` |
| Domain property `example.com` | `sc-domain%3Aexample.com` |

## 4. Output sheet

Create a Google Sheet with a tab named `Briefs` and these headers in row 1:

```
date | page | query | position | impressions | ctr | reason | ai_suggestion | reviewed_by | final_version | what_i_changed
```

## 5. Tuning

The thresholds are at the top of `src/flag-opportunities.js`:

| Setting | Default | Meaning |
|---|---|---|
| `STRIKING_MIN` / `STRIKING_MAX` | 8 / 20 | Position range treated as striking distance |
| `MIN_IMPRESSIONS` | 100 | Minimum impressions before a low CTR counts |
| `LOW_CTR` | 0.01 | Click-through rate below which a page is flagged |

On a small or new site, lower `MIN_IMPRESSIONS` (for example, to 10) so the workflow has something to flag.

## Troubleshooting

| Error | Likely cause |
|---|---|
| 403 from Search Console | The signed-in Google account doesn't have access to that property, or the URL in the node doesn't match the property exactly. |
| `rows` is empty | The site has no search data for the date range yet. Use the sample data. |
| Google sign-in shows "app not verified" | Expected for a personal project in testing mode. Continue as the test user you added. |
