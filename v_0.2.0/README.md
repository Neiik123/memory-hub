# Memory Hub v0.2.0

## Install
1. Download the repository ZIP.
2. Extract it.
3. Open chrome://extensions and enable Developer mode.
4. Click Load unpacked and select this v_0.2.0 folder (the folder containing manifest.json).

## Implemented in this build
- Toolbar popup and settings launch.
- Local memory library: add, edit, delete, search, categorize and prioritize memories.
- Automatic category and priority suggestions using transparent local heuristics; priorities are assigned by the extension and are not user-editable.
- Presets: create, rename, apply and delete local memory collections.
- Settings for Main Character AI Interface / Custom Interface, Message Memory enablement, analysis mode and independent recall/correction source selection.
- Diagnostics with error codes, activity log and exportable local diagnostic report.
- Floating Shadow DOM overlay with high page-layer z-index.

## Not yet integrated with Character.AI native systems
This release does not claim to read/write the native Mobile Memory Box or native pinned memories. It does not send bot messages, perform automatic recall/correction, or replace native pins. The CAI Tools Custom Interface adapter currently reports DOM detection only; reliable instant extraction needs testing against the current installed CAI Tools build because its public repository states its source is not current.

All stored memories, presets and logs remain in chrome.storage.local. No chat data is transmitted to a server.
