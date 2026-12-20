# Phase 2 Validation: Menu and Dish Details

## Before you start
- Run the app with `npx expo start` and open the web app or Expo Go.
- Open the Menu tab.

## Manual checks
1. Confirm the Menu screen shows the categories Main dishes, Soups, Salads,
   and Sides.
2. Confirm all seven dishes appear in the expected category:
   - Main dishes: Plov, Manti, Shashlik.
   - Soups: Lagman.
   - Salads: Achichuk salad.
   - Sides: Samsa, Uzbek bread.
3. Confirm each dish has the correct exact price:
   - Plov — 45,000 UZS.
   - Samsa — 15,000 UZS.
   - Manti — 35,000 UZS.
   - Lagman — 38,000 UZS.
   - Shashlik — 30,000 UZS.
   - Achichuk salad — 18,000 UZS.
   - Uzbek bread — 8,000 UZS.
4. Confirm every dish has a readable short description.
5. Open multiple dishes, including one from a different category. Confirm each
   Dish Details screen matches the selected dish's name, description, and
   price.
6. Tap `Back to Menu`. Confirm Menu returns and all categories remain
   accessible.
7. Confirm Home, Menu, and My Bookings tabs still navigate to their matching
   screens.
8. Confirm the established Silk Road Kitchen look is retained on Menu and Dish
   Details, with readable text and comfortable touch targets.
9. Confirm no booking or pre-order flow has been added.
10. Confirm all seven dish photographs exist in the project assets folder and
    match their dishes.
11. Confirm every menu card and each dish details screen displays its local
    photograph while offline.
12. Confirm the image attribution file lists each image's creator, source, and
    license.

## Type check
Run:

```sh
npx tsc --noEmit
```

The command should complete without TypeScript errors. If existing project
errors prevent a clean result, record the exact errors and report them
separately from the Phase 2 behavior checks.

## Completion checklist
- [ ] All seven dishes, categories, descriptions, and exact prices are shown.
- [ ] Dish Details opens with the selected dish's information.
- [ ] `Back to Menu` returns to Menu.
- [ ] Existing tabs and visual design remain intact.
- [ ] Seven local dish photographs appear on cards and details screens.
- [ ] Image sources and licenses are recorded.
- [ ] Type check result is recorded.
- [ ] No booking or pre-order behavior was added.
