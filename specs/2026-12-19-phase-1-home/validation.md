# Phase 1 Validation: Guest App Shell and Home

## Before you start
- Start the app with `npx expo start`.
- Open it in Expo Go on a phone or in a web browser with `w`.

## Manual checks
1. Confirm the first screen is Home.
2. Confirm `Silk Road Kitchen` appears on Home.
3. Confirm Home shows the placeholder hours `10:00 AM - 10:00 PM`.
4. Tap `View menu`. Confirm the Menu tab or its Phase 1 placeholder opens.
5. Tap `My Bookings`. Confirm its tab or Phase 1 placeholder opens.
6. Tap `Home`. Confirm Home returns and the selected tab is clear.
7. From Home, tap `Book a table`. Confirm the booking section or its Phase 1
   placeholder opens.
8. Use the tabs to return to Home and confirm the app remains easy to navigate.
9. Try the buttons and tabs at normal phone size. Confirm text is readable and
   buttons are comfortable to tap.

## Type check
Run:

```sh
npx tsc --noEmit
```

The command should complete without TypeScript errors. If existing project
errors prevent a clean result, record the exact errors and report them
separately from Phase 1 behavior checks.

## Completion checklist
- [ ] All manual checks pass.
- [ ] Type check result is recorded.
- [ ] No application features beyond the Phase 1 shell and navigation were
      added.
