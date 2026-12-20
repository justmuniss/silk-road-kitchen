# Phase 1 Requirements: Guest App Shell and Home

## Functional requirements
1. The app opens to the Home screen.
2. The app provides three reachable tabs labeled `Home`, `Menu`, and
   `My Bookings`.
3. The Home screen displays the restaurant name `Silk Road Kitchen`.
4. The Home screen displays opening hours `10:00 AM - 10:00 PM`. These are
   placeholder hours and must be easy to update later.
5. The Home screen provides a `Book a table` button that opens the booking
   section or its Phase 1 placeholder.
6. The Home screen provides a `View menu` button that opens the Menu tab.
7. The user can move among the three tabs and see which tab is selected.

## Usability requirements
- Use clear labels and a simple layout suitable for guests who may not be
  comfortable with mobile apps.
- Use readable text and touch targets large enough to tap comfortably.
- Keep the Home content understandable without requiring the user to explore
  multiple screens.

## Technical constraints
- Use the existing Expo, Expo Router, React Native, and TypeScript setup.
- Use React Native `StyleSheet` for styling.
- Do not add dependencies in this phase.
- Do not implement booking, menu, or saved-booking features beyond the
  navigation destinations needed to demonstrate the app shell.
