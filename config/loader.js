import fs from "node:fs";
export function loadConfig(file = ".env") {
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!match || match[1] in process.env) continue;
      process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
    }
  }
  return { uiHost: process.env.UI_HOST || "127.0.0.1", uiPort: Number(process.env.UI_PORT || 3000) };
}
