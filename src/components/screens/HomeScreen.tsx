import { db } from "@/utils";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../theme";
import ChannelsList from "../ui/ChannelsList";

export function HomeScreen() {
    const { user } = db.useAuth();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Hello,</Text>
                    <Text style={styles.userName}>
                        {user?.isGuest ? "Guest Explorer" : user?.email?.split('@')[0]}
                    </Text>
                </View>
                <Pressable
                    onPress={() => db.auth.signOut()}
                    style={styles.signOutButton}
                >
                    <Ionicons name="log-out-outline" size={24} color={theme.colors.error} />
                </Pressable>
            </View>

            <View style={styles.content}>
                <ChannelsList />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: theme.spacing.lg,
        paddingTop: theme.spacing.xl,
        paddingBottom: theme.spacing.lg,
    },
    title: {
        fontSize: 16,
        color: theme.colors.textMuted,
        fontWeight: "500",
    },
    userName: {
        fontSize: 28,
        fontWeight: "bold",
        color: theme.colors.text,
    },
    signOutButton: {
        padding: theme.spacing.sm,
        borderRadius: theme.radius.md,
        backgroundColor: theme.colors.surface,
    },
    content: {
        flex: 1,
        paddingHorizontal: theme.spacing.lg,
    },
});
