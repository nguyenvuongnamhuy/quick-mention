// ============================================================
//  QUICK MENTION - Member Loader
//  Fetches one team's members tab (CSV) into AppState.members[prefix].
//
//  Column A: user ID
//  Column B: display name
//  Column C: Google ID
//  Column D: Atlassian ID (unused)
//  Column E: role (e.g. SM, PPO, TA, DEV, QA, DESIGNER)
// ============================================================
class MemberLoader {
  constructor(prefix, url) {
    this.prefix = prefix;
    this.url = url;
  }

  async load() {
    try {
      console.log(`[MemberLoader:${this.prefix}] Fetching:`, this.url);
      const resp = await fetch(this.url, { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      this._parse(await resp.text());
      return true;
    } catch (err) {
      console.error(`[MemberLoader:${this.prefix}] ERROR:`, err.message);
      return false;
    }
  }

  _parse(csv) {
    const members = [];

    // row 1 is header → skip
    for (const cols of CSVParser.parseRows(csv).slice(1)) {
      const userId = cols[2]?.trim();
      const role = cols[4]?.trim().toUpperCase();
      if (!userId || !role) continue;

      members.push({
        userId,
        name: cols[1]?.trim() || cols[0]?.trim() || userId,
        role,
      });
    }

    AppState.members[this.prefix] = members;
    console.log(
      `[Quick Mention] Loaded ${members.length} ${this.prefix} members.`,
    );
  }
}
