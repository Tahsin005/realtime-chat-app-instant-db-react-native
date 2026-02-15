# Realtime Chat App

A real-time messaging application built with **React Native**, **Expo**, and **InstantDB**.

## Key Features

- **Real-time Messaging**: Instant message delivery and updates powered by InstantDB.
- **Channel-based Chat**: Organize conversations into multiple dedicated channels.
- **User Presence**: See who's online with real-time presence indicators.
- **Cross-Platform**: Designed for seamless performance on both Android and iOS.

## Tech Stack

- **Framework**: [Expo](https://expo.dev) / [React Native](https://reactnative.dev)
- **Database/Backend**: [InstantDB](https://www.instantdb.com) (Graph-based real-time database)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction) (File-based routing)
- **Styling**: Vanilla CSS-in-JS with a centralized [theme system](file:///home/tahsin005/Downloads/Codes/bits-and-pieces/react-native/real-time-chat-app/realtime-chat-app/src/theme.ts)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS)
- [Bun](https://bun.sh/) (Recommended) or npm/yarn
- Expo Go (for mobile preview)

### 2. Installation

Clone the repository and install dependencies:

```bash
bun install
```

### 3. Setup Environment

Create a `.env.local` file in the root directory and add your InstantDB App ID:

```env
EXPO_PUBLIC_INSTANT_APP_ID=your_app_id_here
```

### 4. Running the App

Start the development server:

```bash
bunx expo start
```

Use the Expo Go app or an emulator to preview the application.

## Learn More

- [InstantDB Documentation](https://www.instantdb.com/docs)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)

