import fs from "node:fs";
import path from "node:path";

const artifactsDir = path.resolve("artifacts", "contracts");
const outputDir = path.resolve("..", "shared-abi", "abis");

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copyAbi(contractName: string) {
  const contractPath = path.join(artifactsDir, `${contractName}.sol`);
  const filePath = path.join(contractPath, `${contractName}.json`);
  const raw = fs.readFileSync(filePath, "utf8");
  const artifact = JSON.parse(raw) as { abi: unknown };

  const outPath = path.join(outputDir, `${contractName}.json`);
  fs.writeFileSync(outPath, JSON.stringify(artifact.abi, null, 2));
  console.log(`ABI exported: ${outPath}`);
}

ensureDir(outputDir);
copyAbi("CipherFlowTreasury");
