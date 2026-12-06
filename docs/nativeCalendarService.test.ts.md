# File: `frontend/utils/nativeCalendarService.test.ts`

## Purpose

Tests native calendar reconciliation for event creation, avoiding unchanged event writes, updating
rescheduled/final matches, removing unfavorited matches, and recreating an event deleted manually
from the device calendar. Also covers migration of stored event metadata and deletion of the
dedicated calendar when synchronization is cleared.
