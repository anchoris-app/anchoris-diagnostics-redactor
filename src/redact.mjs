const marker = "[redacted]";
const fieldNames = "access[_-]?token|refresh[_-]?token|token|session|api[_-]?key|password|secret|authorization|(?:set-)?cookie";
const sensitiveKey = new RegExp("^(?:" + fieldNames + ")$", "i");
// Drop the rest of a matching log line. Header and cookie values may contain spaces.
const labeledValue = new RegExp("(\\b(?:" + fieldNames + ")\\b[\"']?\\s*[:=]\\s*).*", "i");
const bearer = /\bBearer[ \t]+[^\s,;"']+/gi;
const jwt = /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g;
const standardHome = /(?:\/(?:Users|home)\/|[a-z]:[\\/]Users[\\/])[^/\\\r\n]*?[^\s/\\](?=[\\/]|\s*$)/gi;

function scrubString(text, home) {
  const field = labeledValue.exec(text);
  let result = field ? text.slice(0, field.index) : text;
  if (home) {
    const escaped = home.replace(/[\\/]+$/, "").replace(/[.*+?^$()|[\]\\]/g, "\\$&");
    if (escaped) {
      const prefix = new RegExp(escaped + "(?=[\\\\/]|$)", /^[a-z]:/i.test(home) ? "gi" : "g");
      result = result.replace(prefix, "~");
    }
  }
  const scrubbed = result
    .replace(standardHome, "~")
    .replace(bearer, "Bearer " + marker)
    .replace(jwt, marker);
  return field ? scrubbed + field[1] + marker : scrubbed;
}

function scrubJson(value, home) {
  if (Array.isArray(value)) return value.map(item => scrubJson(item, home));
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
      key, sensitiveKey.test(key) ? marker : scrubJson(item, home),
    ]));
  }
  return typeof value === "string" ? value.split(/\r?\n/).map(line => scrubString(line, home)).join("\n") : value;
}

function parseRecord(text) {
  if (!/^\s*[\[{]/.test(text)) return undefined;
  try { return JSON.parse(text); } catch { return undefined; }
}

export function redactLog(text, { home = "" } = {}) {
  const record = parseRecord(text);
  if (record !== undefined) {
    return JSON.stringify(scrubJson(record, home), null, 2) + (text.endsWith("\n") ? "\n" : "");
  }
  return text.split(/\r?\n/).map(line => {
    const item = parseRecord(line);
    return item === undefined ? scrubString(line, home) : JSON.stringify(scrubJson(item, home));
  }).join("\n");
}
