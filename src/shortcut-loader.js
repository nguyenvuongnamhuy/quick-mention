// ============================================================
//  QUICK MENTION - Shortcut Loader
//  Fetches tag data from Google Sheets (CSV), resolves each tag's roles
//  against the team members in AppState.members (load members first),
//  and stores the result in AppState.shortcuts.
//
//  Column A: tag (e.g. @blackdev). The team is picked by the TEAMS prefix
//            the tag starts with (@black... → Black Members).
//  Column B: roles separated by comma/newline (e.g. SM, PPO, DEV)
//  Column C: Enable (checkbox). Only rows with TRUE are loaded.
// ============================================================
class ShortcutLoader {
  constructor(url) {
    this.url = url;
  }

  /** Fetch and parse CSV, store into AppState */
  async load() {
    try {
      console.log("[ShortcutLoader] Fetching:", this.url);
      const resp = await fetch(this.url, { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const csv = await resp.text();
      console.log(
        "[ShortcutLoader] Received",
        csv.length,
        "bytes. First 200 chars:",
        csv.slice(0, 200),
      );
      this._parse(csv);
      return true;
    } catch (err) {
      console.error("[ShortcutLoader] ERROR:", err.message);
      return false;
    }
  }

  _parse(csv) {
    const map = {};
    const tagsList = [];
    const rows = CSVParser.parseRows(csv);

    // export?format=csv returns row 1 as header → skip
    const dataRows = rows.slice(1);

    for (const cols of dataRows) {
      const rawShortcut = cols[0]?.trim();
      if (!rawShortcut) continue;

      // Column C: Enable — skip rows where checkbox is not checked
      const enabled = (cols[2] || "").trim().toUpperCase() === "TRUE";
      if (!enabled) continue;

      const shortcut = rawShortcut.startsWith("@")
        ? rawShortcut
        : "@" + rawShortcut;
      tagsList.push(shortcut);

      const members = this._resolveMembers(shortcut, cols[1] || "");

      if (members.length > 0) {
        map[shortcut] = members;
      }
    }

    AppState.shortcuts = map;
    AppState.tagsList = tagsList;
    console.log(
      `[Quick Mention] Loaded ${Object.keys(map).length} shortcut tags.`,
    );
  }

  _resolveMembers(shortcut, rolesField) {
    const tag = shortcut.slice(1).toLowerCase();
    const team = TEAMS.find((t) => tag.startsWith(t.prefix));
    if (!team) return [];

    const roles = new Set(
      rolesField
        .split(/[,\n]/)
        .map((r) => r.trim().toUpperCase())
        .filter(Boolean),
    );
    return (AppState.members[team.prefix] || [])
      .filter((m) => roles.has(m.role))
      .map(({ userId, name }) => ({ userId, name }));
  }
}
