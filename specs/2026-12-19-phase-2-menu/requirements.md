# Phase 2 Requirements: Menu and Dish Details

## Functional requirements
1. The Menu screen shows all seven specified dishes.
2. Menu items are grouped under Main dishes, Soups, Salads, and Sides.
3. Every menu item shows its name, short description, and exact UZS price:
   - Main dishes:
     - Plov — 45,000 UZS — Uzbek rice pilaf cooked with carrots, onions, and
       tender meat.
     - Manti — 35,000 UZS — Steamed dumplings filled with seasoned meat and
       onion.
     - Shashlik — 30,000 UZS — Grilled skewers of marinated meat, served hot.
   - Soups:
     - Lagman — 38,000 UZS — Hearty noodle soup with vegetables and tender
       meat.
   - Salads:
     - Achichuk salad — 18,000 UZS — Fresh tomato and onion salad with herbs.
   - Sides:
     - Samsa — 15,000 UZS — Golden baked pastry filled with seasoned meat and
       onion.
     - Uzbek bread — 8,000 UZS — Traditional round bread with a soft center
       and golden crust.
4. Each dish is an accessible, clickable control that opens the details for
   that dish.
5. The Dish Details screen shows the selected dish's name, description, and
   exact UZS price.
6. The Dish Details screen has a clearly labeled `Back to Menu` button that
   returns to the Menu screen.
7. The selected dish remains correct when opening different menu items.
8. Home, Menu, and My Bookings tabs remain available and navigable.
9. Each of the seven dishes has a suitable real food photograph stored locally
   in the project assets folder.
10. Every menu card and dish details screen displays its dish's local
    photograph without loading an external URL.
11. The image attribution file records each photograph's source, creator, and
    license.

## Usability and design requirements
- Retain the existing Silk Road Kitchen design, including its established
  colors, typography, and approachable layout.
- Present names, descriptions, and prices in a readable, scannable way.
- Use comfortable touch targets and accessibility labels for dish controls.
- Format prices with comma thousands separators and the `UZS` currency label.
- Use local photographs for all seven dishes. Do not load menu photographs
  from external URLs.

## Technical constraints
- Use the existing Expo Router, React Native, TypeScript, and `StyleSheet`
  setup.
- Keep menu data fixed and typed in TypeScript.
- Do not add dependencies.
- Do not add booking, availability, pre-order, payment, or booking storage
  behavior.
