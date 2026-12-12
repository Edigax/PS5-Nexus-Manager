import test from 'node:test';
import assert from 'node:assert/strict';
import { isSystemPayload } from '../src/utils/payloadIdentity.js';

test('Nexus and upstream Manager filename prefixes remain recognized', () => {
  for (const name of ['ps5-nexus-manager', 'ps5_nexus_manager', 'ps5 nexus manager',
    'nexus-manager', 'nexus_manager', 'nexus manager', 'nexusmanager',
    'pldmgr', 'payload-manager', 'payload_manager', 'payload manager', 'payloadmanager']) {
    assert.equal(isSystemPayload(name), true, name);
    assert.equal(isSystemPayload('/data/payloads/' + name.toUpperCase() + '-v1.0.1.elf'), true, name);
  }
});
test('a Manager phrase in the middle does not identify a Manager binary', () => {
  for (const name of ['my-payload-manager-tool.elf', 'my_nexus_manager_backup.bin',
    'custom-ps5 nexus manager.elf', 'etaHEN.bin', 'ftpsrv.elf', '', null, undefined, 123]) {
    assert.equal(isSystemPayload(name), false, String(name));
  }
});
