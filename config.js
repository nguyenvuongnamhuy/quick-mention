// ============================================================
//  QUICK MENTION - Configuration
// ============================================================

// public Google Sheet (read-only, no auth required)
const SHEET_ID = "16e-50EMUTW79J4wdLMyZ9ftW0U2pzhvwBO33f-FNXyc";

// CSV export of a tab by its name (row 1 is always treated as header)
const sheetCsvUrl = (name) =>
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(name)}`;

// Tab "Shortcuts": A = tag (e.g. @blackdev), B = roles (e.g. "SM, PPO, DEV"), C = Enable
const SHEET_SHORTCUTS_URL = sheetCsvUrl("Shortcuts");

// Tab "Webhooks": A = name, B = space ID, C = webhook URL
const SHEET_WEBHOOKS_URL = sheetCsvUrl("Webhooks");

// Member tabs: A = user ID, B = display name, C = Google ID, D = Atlassian ID, E = role.
// A tag starting with "@<prefix>" resolves its roles against that team's tab.
const TEAMS = [
  { prefix: "black", url: sheetCsvUrl("Black Members") },
  { prefix: "pink", url: sheetCsvUrl("Pink Members") },
];

// Menu defaults
const MENU_TRIGGER = "@menu";
const MENU_TAGS_LABEL = "📋 Available Tags";
const MENU_SPACES_LABEL = "📋 Available Spaces";
