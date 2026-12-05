const fs = require("fs");
if (!fs.existsSync("README.md") && !fs.existsSync("AGENTS.md")) {
  console.error("autiq-web: missing README/AGENTS");
  process.exit(1);
}
console.log("autiq-web: ok");
