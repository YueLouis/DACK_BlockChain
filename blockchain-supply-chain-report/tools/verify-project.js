const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

const requiredFiles = [
  "README.md",
  "frontend/index.html",
  "frontend/styles.css",
  "frontend/app.js",
  "contracts/SupplyChainTraceability.sol",
  "data/sample-batches.json",
  "assets/so_do_mo_hinh.svg",
  "assets/blockchain_flow.svg",
  "docs/GIAI_THICH_DEMO_BLOCKCHAIN.md",
  "docs/BAO_CAO_KY_THUAT.md",
  "docs/HUONG_DAN_THUYET_TRINH.md",
  "docs/PHAN_CONG_NHOM.md",
  "references/tai_lieu_tham_khao.md"
];

for (const relativePath of requiredFiles) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Thiếu file: ${relativePath}`);
  }
}

JSON.parse(fs.readFileSync(path.join(root, "data/sample-batches.json"), "utf8"));

const html = fs.readFileSync(path.join(root, "frontend/index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "frontend/app.js"), "utf8");

const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
const usedIds = [...js.matchAll(/getElementById\("([^"]+)"\)/g)].map((match) => match[1]);
const missingIds = [...new Set(usedIds)].filter((id) => !htmlIds.has(id));

if (missingIds.length > 0) {
  throw new Error(`JS gọi id không tồn tại trong HTML: ${missingIds.join(", ")}`);
}

console.log("verify-project: OK");
