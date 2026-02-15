import { useEffect } from "react";
import { id, init } from "@instantdb/react-native";
import schema from "./src/instant.schema";

const APP_ID = process.env.EXPO_PUBLIC_INSTANT_APP_ID;

if (!APP_ID) {
  throw new Error("You need to set your app id");
}

export const db = init({ appId: APP_ID, schema: schema });

export function useProfile() {
  const { user, error: userError } = db.useAuth();

  const { data, error, isLoading } = db.useQuery(
    user
      ? {
          profiles: {
            $: { where: { "user.id": user.id } },
          },
        }
      : null
  );

  const profile = data?.profiles?.[0];

  useEffect(() => {
    if (!user || isLoading || profile) return;

    const profileId = id();

    const profileTx = db.tx.profiles[profileId]
      .create({
        displayName: user.email?.split("@")[0] ?? "User",
      })
      .link({ user: user.id });

    db.transact(profileTx);
  }, [user, isLoading, profile]);

  if (userError) {
    return { profile: undefined, error: userError, loading: false };
  }

  if (!user) {
    return { profile: undefined, error: null, loading: false };
  }

  return {
    profile,
    error,
    loading: isLoading || !profile,
  };
}
