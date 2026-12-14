// Keep filename-prefix recognition aligned with src/utils.c:is_pldmgr_name.
export const isSystemPayload = (filename) => {
  if (!filename || typeof filename !== 'string') return false;
  const name = filename.split('/').pop().toLowerCase();
  return (
    name.startsWith('ps5-nexus-manager') ||
    name.startsWith('ps5_nexus_manager') ||
    name.startsWith('ps5 nexus manager') ||
    name.startsWith('nexus-manager') ||
    name.startsWith('nexus_manager') ||
    name.startsWith('nexus manager') ||
    name.startsWith('nexusmanager') ||
    name.startsWith('nexusmgr') ||
    name.startsWith('pldmgr') ||
    name.startsWith('payload-manager') ||
    name.startsWith('payload_manager') ||
    name.startsWith('payload manager') ||
    name.startsWith('payloadmanager') ||
    name === 'pldmgr'
  );
};
