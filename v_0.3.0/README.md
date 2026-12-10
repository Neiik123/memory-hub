# Memory Hub v0.3.0

This is the new dashboard foundation based on the supplied Chatbot Manager 1.14.6 source archive.

## Install
1. Download the repository ZIP.
2. Extract it.
3. Open chrome://extensions, enable Developer mode, choose Load unpacked.
4. Select the v_0.3.0 folder containing manifest.json.

## This build adds
- Toolbar dropdown quick menu.
- Separate full extension dashboard tab.
- Dedicated sections: Memory Box, Pinned Messages, Presets, Message Memory, Automatic Recall, Automatic Correction, Settings, Diagnostics, Other.
- Custom Chat is nested exclusively inside Other in the full dashboard.
- Existing local memory and preset data are preserved if the same Chrome extension storage is retained.

## Integration status
The supplied Chatbot Manager archive (1.14.6) confirms these Character.AI integration patterns:
- Native Memory Box: GET/PUT https://neo.character.ai/chat/{chat_id}/conversation-facts/
- Native pins: WebSocket command set_turn_pin with turn_key {chat_id, turn_id} and is_pinned boolean.
- Chat history: GET https://neo.character.ai/turns/{chat_id}/
- Candidate editing uses edit_turn_candidate over the Character.AI WebSocket.

This build does NOT claim native operations are complete. A secure authenticated bridge and current-site validation are still required before enabling write actions. No destructive operation is performed.
