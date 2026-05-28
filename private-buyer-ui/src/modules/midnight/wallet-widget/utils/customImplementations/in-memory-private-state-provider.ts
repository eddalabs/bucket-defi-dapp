import { types } from '@midnight-ntwrk/midnight-js';
import type { ContractAddress, SigningKey } from '@midnight-ntwrk/compact-runtime';

export function createInMemoryPrivateStateProvider<
  PSI extends types.PrivateStateId = types.PrivateStateId,
  PS = unknown,
>(): types.PrivateStateProvider<PSI, PS> {
  const store = new Map<string, PS>();
  const signingKeys = new Map<string, SigningKey>();
  let currentContractAddress: ContractAddress | null = null;

  const scopedKey = (id: PSI): string => {
    return currentContractAddress ? `${currentContractAddress}:${id}` : id;
  };

  return {
    setContractAddress(address: ContractAddress): void {
      currentContractAddress = address;
    },
    async set(privateStateId: PSI, state: PS): Promise<void> {
      store.set(scopedKey(privateStateId), state);
    },
    async get(privateStateId: PSI): Promise<PS | null> {
      return store.get(scopedKey(privateStateId)) ?? null;
    },
    async remove(privateStateId: PSI): Promise<void> {
      store.delete(scopedKey(privateStateId));
    },
    async clear(): Promise<void> {
      store.clear();
    },
    async setSigningKey(address: ContractAddress, signingKey: SigningKey): Promise<void> {
      signingKeys.set(address, signingKey);
    },
    async getSigningKey(address: ContractAddress): Promise<SigningKey | null> {
      return signingKeys.get(address) ?? null;
    },
    async removeSigningKey(address: ContractAddress): Promise<void> {
      signingKeys.delete(address);
    },
    async clearSigningKeys(): Promise<void> {
      signingKeys.clear();
    },
    async exportPrivateStates(_options?: types.ExportPrivateStatesOptions): Promise<types.PrivateStateExport> {
      throw new Error('Export not supported in in-memory provider');
    },
    async importPrivateStates(_exportData: types.PrivateStateExport, _options?: types.ImportPrivateStatesOptions): Promise<types.ImportPrivateStatesResult> {
      throw new Error('Import not supported in in-memory provider');
    },
    async exportSigningKeys(_options?: types.ExportSigningKeysOptions): Promise<types.SigningKeyExport> {
      throw new Error('Export not supported in in-memory provider');
    },
    async importSigningKeys(_exportData: types.SigningKeyExport, _options?: types.ImportSigningKeysOptions): Promise<types.ImportSigningKeysResult> {
      throw new Error('Import not supported in in-memory provider');
    },
  };
}
