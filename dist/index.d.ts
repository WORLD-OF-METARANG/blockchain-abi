export interface AbiManifestEntry {
  contractName: string;
  file: string;
  legacySourceFile: string;
  sha256: string;
  functionCount: number;
  eventCount: number;
  errorCount: number;
}
export interface AbiRegistryManifest {
  schema_version: string;
  version: string;
  network: string;
  chainId: number;
  total_contracts: number;
  bundle_sha256: string;
  contracts: AbiManifestEntry[];
}
export declare const ABI_MANIFEST: AbiRegistryManifest;
export declare const CONTRACT_NAMES: readonly string[];
export declare function getContractManifestEntry(name: string): AbiManifestEntry | null;
