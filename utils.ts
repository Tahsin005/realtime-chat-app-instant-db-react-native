import { init } from "@instantdb/react-native";
import schema from "./src/instant.schema";

const APP_ID = process.env.EXPO_PUBLIC_INSTANT_APP_ID;

// ID for app: my-temp-app
if (!APP_ID) {
  throw new Error("You need to set your app id");
}

export const db = init({ appId: APP_ID, schema: schema });