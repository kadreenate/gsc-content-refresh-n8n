// n8n Code node ("Flag opportunities"), mode: Run Once for All Items.
// Input: the Google Search Console Search Analytics API response.
// Output: one item per page/query pair worth improving, with the reason it was flagged.

const STRIKING_MIN = 8;      // positions 8–20: close to page one or the top of it
const STRIKING_MAX = 20;
const MIN_IMPRESSIONS = 100; // enough visibility for a CTR problem to matter
const LOW_CTR = 0.01;        // under 1% click-through rate

const rows = $input.first().json.rows || [];

return rows
  .map(r => {
    const reasons = [];
    if (r.position >= STRIKING_MIN && r.position <= STRIKING_MAX) reasons.push('striking distance');
    if (r.impressions >= MIN_IMPRESSIONS && r.ctr < LOW_CTR) reasons.push('low CTR');
    return { r, reasons };
  })
  .filter(x => x.reasons.length > 0)
  .sort((a, b) => b.r.impressions - a.r.impressions)
  .map(({ r, reasons }) => ({
    json: {
      page: r.keys[0],
      query: r.keys[1],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: (r.ctr * 100).toFixed(2) + '%',
      position: Number(r.position.toFixed(1)),
      reason: reasons.join(' + '),
    },
  }));
