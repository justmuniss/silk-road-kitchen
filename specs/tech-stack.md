# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and make the data model clear. |
| Framework | React Native with **Expo** | One codebase supports Android and iPhone. |
| Navigation | Expo Router (file-based, tabs) | Included in the project and supports the app's screens. |
| Data | Fixed mock menu and table data in TypeScript files | The first version has no server; mock data keeps the menu and availability predictable. |
| Saving bookings | `@react-native-async-storage/async-storage` | Keep guest bookings on the device between app launches without a backend. |
| Styling | React Native `StyleSheet` | Use simple, accessible defaults with a modern Silk Road / Uzbek-inspired look, large readable text and touch targets, and clear UZS prices. |

## Data model

Define these types in TypeScript, following the class diagram when it is
available. The UML class diagram has not yet been added to `docs/uml/`, so this
initial model is based on the stakeholder README and confirmed requirements.

- `Customer`: `id: string`, `name: string`, `phone: string`.
- `Table`: `id: string`, `capacity: number`.
- `MenuItem`: `id: string`, `name: string`, `description: string`,
  `category: string`, `photoUri: string`, `priceUZS: number`, `isAvailable: boolean`.
- `Booking`: `id: string`, `customer: Customer`, `table: Table`,
  `dateTime: string`, `partySize: number`, `status: 'confirmed' | 'cancelled'`,
  `preOrder?: PreOrder`.
- `PreOrder`: `id: string`, `bookingId: string`, `items: OrderItem[]`,
  `status: 'confirmed' | 'sentToKitchen'`.
- `OrderItem`: `menuItemId: string`, `quantity: number`.

Each Booking may have zero or one PreOrder. Every PreOrder must reference an
existing Booking through `bookingId`; an order is created only as part of a
booking flow. A booking confirmation simulates the kitchen handoff by marking
its pre-order as sent. Menu and table availability are mock data, not a live
reservation system.

All displayed and stored menu prices use Uzbekistani soʻm (UZS).

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version.
- No online payment service or live restaurant-system integration.
- No additional state management, UI component, or styling libraries; use the
  existing Expo and React Native packages and AsyncStorage for local bookings.
