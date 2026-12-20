# Phase 2 Plan: Menu and Dish Details

## Goal
Replace the Menu placeholder with a browsable Uzbek restaurant menu and let
guests open a detail screen for any dish. Keep the existing Silk Road Kitchen
look and working Home, Menu, and My Bookings navigation.

## Scope
- Add fixed, typed menu data for the seven specified dishes.
- Group menu cards under Main dishes, Soups, Salads, and Sides.
- Show each dish name, short description, and exact price in UZS on Menu.
- Make each dish card open a Dish Details screen for the selected dish.
- Show the selected dish's name, description, and price on the detail screen.
- Provide a Back to Menu button on Dish Details.
- Add one suitable, real local food photograph for each of the seven dishes.
- Show each photograph on its menu card and its dish details screen.
- Record each photograph's source, creator, and license in an asset attribution
  file. Do not depend on external image URLs.
- Preserve the existing Silk Road Kitchen colors, typography, and tabs.

## Menu data

| Category | Dish | Price | Short description |
|---|---|---:|---|
| Main dishes | Plov | 45,000 UZS | Uzbek rice pilaf cooked with carrots, onions, and tender meat. |
| Sides | Samsa | 15,000 UZS | Golden baked pastry filled with seasoned meat and onion. |
| Main dishes | Manti | 35,000 UZS | Steamed dumplings filled with seasoned meat and onion. |
| Soups | Lagman | 38,000 UZS | Hearty noodle soup with vegetables and tender meat. |
| Main dishes | Shashlik | 30,000 UZS | Grilled skewers of marinated meat, served hot. |
| Salads | Achichuk salad | 18,000 UZS | Fresh tomato and onion salad with herbs. |
| Sides | Uzbek bread | 8,000 UZS | Traditional round bread with a soft center and golden crust. |

Descriptions are short menu copy for the mock menu and do not imply specific
ingredients beyond the descriptions listed here.

## Implementation notes
- Use a simple TypeScript data structure following the existing `MenuItem`
  shape in `specs/tech-stack.md`.
- Use Expo Router route parameters or another existing Expo Router pattern to
  identify the selected dish; do not add dependencies.
- Format all prices consistently with UZS and thousands separators.
- Keep layout and styling in React Native `StyleSheet` and use the current
  Silk Road Kitchen visual language.
- Check the relevant wireframes and UML if they are added under `docs/` before
  implementation.

## Out of scope
- Booking, table availability, pre-order, confirmation, payment, or saved
  booking behavior.
- A backend, external menu service, or adding dependencies.
- External image URLs or fabricated image assets.
