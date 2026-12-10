# Memory Hub — v0.1.0

Early foundation release for the Memory Hub Character.AI extension.

## Install (developer mode)
1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked**.
4. Select this `v_0.1.0` folder.

## Current foundation
- Manifest V3 extension structure.
- Shadow-DOM floating panel with a high page-level stacking order.
- Settings page with the **Main Character AI Interface / Custom Interface** selector.
- Message Memory enable/disable setting.
- Local diagnostics and activity log.
- DOM mutation observer and conservative message-node discovery.
- Separate adapter status for the standard interface and CAI Tools Custom Chat.

## Compatibility status
CAI Tools Custom Chat support is an adapter foundation, not yet certified. CAI Tools' public GitHub repository states that its checked-in code is not up to date with the published extension. The custom chat's live DOM and message lifecycle must be validated against the installed extension before Memory Hub can claim reliable instant message capture. Until then, the adapter reports uncertainty rather than silently pretending to capture messages.

## Not implemented yet
Native Mobile Memory Box read/write, native pin management, safe temporary pin replacement, automatic recall/correction, and Message Memory injection are not enabled in this foundation build. These require platform-specific validation and explicit safeguards before any write action.

## Data and privacy
This release stores its settings and diagnostic events locally using Chrome extension storage. It does not send chat content to a remote server.
