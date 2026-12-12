# Nexus Manager 1.0.1 maintenance candidate

Based on the attached Nexus Manager source, not a live GitHub checkout.
No CSS, components, images, icons, layouts, or payload styling changed.

Changes:
- Filename prefix detection now matches the existing C backend instead of matching phrases in the middle of unrelated filenames.
- Official-source URL fallback uses the exact configured Nexus feed URLs, not substring matching. A supplied URL takes precedence over a friendly source name for classification. This is not authentication or signature verification.
- Existing source labels are preserved; this does not sanitize user-chosen source names.
- The internal self-update ID remains pldmgr for backend compatibility. This patch does not add Manager to the Mirrors catalog or enable a new in-app update feed.
- Builds use npm ci with the supplied lockfile.
- The release workflow waits for the reusable verification workflow, including existing host, thread-sanitizer, frontend and browser tests.
- New releases preserve older releases and tags and refuse to overwrite an existing same-version release.
- MENU_VERSION is bumped from the attached 1.0.0 to 1.0.1. If 1.0.1 already exists on GitHub, choose a higher unused version before publishing.

Local validation:
- 17 Node tests passed: payloadStatus and payloadIdentity suites.
- Nine filename cases matched the actual C recognition function compiled for the host.
- Workflow YAML parsed successfully.
- Visual assets and UI components are byte-for-byte unchanged from the supplied archive.

Not performed: npm install/build, full backend/sanitizer/browser suites, PS5 SDK compilation, live GitHub release publication, or console testing. GitHub Actions must pass before release. No PS5 ELF is included.

Upload only the files in the upload-only ZIP to their matching repository folders.
Finish all uploads before manually running Release PS5 Nexus Manager on main.
A source upload does not update an installed console Manager, or the Manager
already embedded in an older Loader. Those require the new ELF and a later Loader release.
