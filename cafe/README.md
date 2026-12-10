# Campus Cafe

A small React Native app for a university cafe. Students can see the menu, tap an item to add it to their order, and see the running total.

Built for **CSI-513 Mobile Application Development, Assignment 1**.

**Author:** M. Arham Rehan (Roll No 241966)

## Features

- Menu shown in a `FlatList` with a live item count ("5 items on the menu")
- "No items found" message when the menu is empty
- Reusable `MenuCard` component with name, price (Rs.) and optional details ("No details yet" when missing)
- Tap a card to add it to the order, with `Items` and `Total` updating after every tap
- Clear Order button that resets both back to zero

## Tech Stack

- React Native with Expo
- Expo Router
- JavaScript
- `StyleSheet.create` for styling

## Project Structure

```
campuscafe/
├── cafe/                          Expo app
│   └── src/
│       ├── app/index.jsx          Menu screen, order state, handlers
│       └── components/MenuCard.jsx  Card used for each menu row
├── Q4_databases.md                Comparison of 4 databases
└── Q5_decisions.md                Database choices for the cafe
```

## Run the App

```bash
cd cafe
npm install
npx expo start
```

Press `w` to open it in the browser, or scan the QR code with Expo Go.

## Part B: Database Decisions

The app keeps its menu in code for now. Part B compares AsyncStorage, SQLite, Supabase and Firestore, and decides which one the cafe should use for each kind of data.

- [Q4: Know Your Databases](Q4_databases.md)
- [Q5: Decide for the Cafe](Q5_decisions.md)
