// ============================================================
//  QUICK MENTION - CSV Parser
//  Parses CSV from Google Sheets (supports quoted fields)
// ============================================================
class CSVParser {
  /**
   * Parse an entire CSV string into an array of rows, each row being an array of columns.
   * Supports quoted fields containing newlines (\n).
   */
  static parseRows(csv) {
    const rows = [];
    let curRow = [];
    let cur = "";
    let inQuotes = false;

    for (const ch of csv) {
      if (ch === '"') {
        inQuotes = !inQuotes;
        continue;
      }
      if (ch === "," && !inQuotes) {
        curRow.push(cur);
        cur = "";
        continue;
      }
      if (ch === "\n" && !inQuotes) {
        curRow.push(cur);
        rows.push(curRow);
        curRow = [];
        cur = "";
        continue;
      }
      cur += ch;
    }
    // Last field / row
    if (cur || curRow.length > 0) {
      curRow.push(cur);
      rows.push(curRow);
    }
    return rows;
  }
}
