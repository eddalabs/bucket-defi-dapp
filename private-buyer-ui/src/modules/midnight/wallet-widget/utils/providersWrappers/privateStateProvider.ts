import { types } from '@midnight-ntwrk/midnight-js';
import type { ContractAddress, SigningKey } from '@midnight-ntwrk/compact-runtime';

export class WrappedPrivateStateProvider<PSI extends types.PrivateStateId = types.PrivateStateId, PS = unknown>
  implements types.PrivateStateProvider<PSI, PS>
{
  constructor(private readonly inner: types.PrivateStateProvider<PSI, PS>) {}

  setContractAddress(address: ContractAddress): void {
    return this.inner.setContractAddress(address);
  }

  set(privateStateId: PSI, state: PS): Promise<void> {
    return this.inner.set(privateStateId, state);
  }

  get(privateStateId: PSI): Promise<null | PS> {
    return this.inner.get(privateStateId);
  }

  remove(privateStateId: PSI): Promise<void> {
    return this.inner.remove(privateStateId);
  }

  clear(): Promise<void> {
    return this.inner.clear();
  }

  setSigningKey(address: ContractAddress, signingKey: SigningKey): Promise<void> {
    return this.inner.setSigningKey(address, signingKey);
  }

  getSigningKey(address: ContractAddress): Promise<SigningKey | null> {
    return this.inner.getSigningKey(address);
  }

  removeSigningKey(address: ContractAddress): Promise<void> {
    return this.inner.removeSigningKey(address);
  }

  clearSigningKeys(): Promise<void> {
    return this.inner.clearSigningKeys();
  }

  exportPrivateStates(options?: types.ExportPrivateStatesOptions): Promise<types.PrivateStateExport> {
    return this.inner.exportPrivateStates(options);
  }

  importPrivateStates(exportData: types.PrivateStateExport, options?: types.ImportPrivateStatesOptions): Promise<types.ImportPrivateStatesResult> {
    return this.inner.importPrivateStates(exportData, options);
  }

  exportSigningKeys(options?: types.ExportSigningKeysOptions): Promise<types.SigningKeyExport> {
    return this.inner.exportSigningKeys(options);
  }

  importSigningKeys(exportData: types.SigningKeyExport, options?: types.ImportSigningKeysOptions): Promise<types.ImportSigningKeysResult> {
    return this.inner.importSigningKeys(exportData, options);
  }
}
