import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ABI_MANIFEST, CONTRACT_NAMES, getContractManifestEntry } from "../dist/index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("ABI registry manifest contains all 11 canonical Arbitrum One contracts with SHA-256 hashes", () => {
  assert.equal(ABI_MANIFEST.total_contracts, 11);
  assert.equal(ABI_MANIFEST.chainId, 42161);
  assert.equal(ABI_MANIFEST.network, "arbitrum-one");
  assert.match(ABI_MANIFEST.bundle_sha256, /^[a-f0-9]{64}$/);
  assert.equal(CONTRACT_NAMES.length, 11);

  for (const entry of ABI_MANIFEST.contracts) {
    assert.match(entry.sha256, /^[a-f0-9]{64}$/);
    const abiPath = path.join(ROOT, "dist", entry.file);
    assert.ok(fs.existsSync(abiPath), `Missing generated file: ${abiPath}`);
    const parsed = JSON.parse(fs.readFileSync(abiPath, "utf8"));
    assert.equal(parsed.contractName, entry.contractName);
    assert.equal(parsed.sha256, entry.sha256);
    assert.ok(Array.isArray(parsed.abi) && parsed.abi.length > 0);
  }
});

test("getContractManifestEntry resolves PSCToken and LevelKeyNFT metadata accurately", () => {
  const psc = getContractManifestEntry("PSCToken");
  assert.ok(psc);
  assert.ok(psc.functionCount >= 11);
  const keyNft = getContractManifestEntry("LevelKeyNFT");
  assert.ok(keyNft);
  assert.ok(keyNft.functionCount >= 20);
  assert.equal(getContractManifestEntry("NonExistentContract"), null);
});
