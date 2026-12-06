# File: `frontend/utils/gameSelectionEvents.ts`

## Purpose

Publishes game-bookmark mutations through React Native's `DeviceEventEmitter` so the app-wide
calendar sync service receives immediate add/remove notifications on iOS, Android, and web.

## Key Functions

- `emitGameSelectionChanged()` notifies the app-wide listener after a bookmark cache mutation.
- `subscribeToGameSelectionChanges(listener)` subscribes and returns an unsubscribe function.
