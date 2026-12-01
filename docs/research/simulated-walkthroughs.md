# Trace scenario review — synthetic roles, not participant research

December 1, 2026. No human users were recruited or observed for this review. The roles below are design assumptions. Results refer to automated software checks, not comprehension, satisfaction, adoption, or retention. All 213 portfolio software tests passed in this local run; 213 is not a participant count.

| Synthetic review context | Task | Existing executable evidence | What remains unknown |
| --- | --- | --- | --- |
| New reviewer | Follow a decision to original observations | trace-domain.test.ts: valid sample references; trace-app.test.tsx: selected evidence forms a ready insight | Whether a new person understands the record types without help |
| Researcher revising a finding | Change source evidence and identify review work | Domain and UI checks flag affected accepted decisions while unrelated edits stay unaffected | Whether the status explanation helps someone make a sound review decision |
| Reviewer with insufficient evidence | Attempt to accept an unsupported decision | Domain and UI checks block acceptance without ready supporting insights | Whether the error and recovery route are understandable |
| Researcher losing a dependency | Delete support for a decision | Domain check cleans references and reopens the decision | Whether the consequence is clear before deletion |
| Researcher with a storage problem | Encounter a failed read or save | UI checks avoid overwriting unreadable data and retry saves without discarding edits | Whether recovery copy reassures someone accurately |

## Findings to take to real sessions
- The source-change boundary is implemented and regression-tested. Test comprehension separately.
- Record types and readiness rules may require explanation; this is a hypothesis to investigate.
- The new optional challenge makes one review task explicit without resetting the visitor's data.
- A browser preview connection timed out during this update. No new visual or browser-based usability pass is claimed.

## Reporting rule
Do not convert these synthetic contexts into participant quotes, success percentages, time saved, five users, five interviews, or a completed pilot. Real-session measurements belong in the pilot session sheet and need consent and observations.
