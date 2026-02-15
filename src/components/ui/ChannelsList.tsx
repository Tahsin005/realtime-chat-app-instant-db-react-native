import { db } from "@/utils";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../theme";

export default function ChannelsList() {
    const { isLoading, error, data } = db.useQuery({ channels: {} });
    const router = useRouter();

    if (isLoading) {
        return <Text style={styles.loadingText}>Loading channels...</Text>;
    }
    if (error) {
        return <Text style={styles.errorText}>Error loading channels</Text>;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>
                Available Channels
            </Text>

            <FlatList
                data={data.channels}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => {
                            router.push({
                                pathname: "/[channel]",
                                params: { channel: item.id },
                            });
                        }}
                        style={({ pressed }) => [
                            styles.channelCard,
                            pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }
                        ]}
                    >
                        <View style={styles.channelIcon}>
                            <Ionicons name="chatbubbles-outline" size={24} color={theme.colors.primary} />
                        </View>
                        <View style={styles.channelInfo}>
                            <Text style={styles.channelName}>{item.name}</Text>
                            <Text style={styles.channelStatus}>Active now</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
                    </Pressable>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: theme.colors.primary,
        marginBottom: theme.spacing.md,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    listContent: {
        gap: theme.spacing.md,
        paddingBottom: theme.spacing.xl,
    },
    channelCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    channelIcon: {
        width: 48,
        height: 48,
        borderRadius: theme.radius.md,
        backgroundColor: theme.colors.background,
        alignItems: "center",
        justifyContent: "center",
        marginRight: theme.spacing.md,
    },
    channelInfo: {
        flex: 1,
    },
    channelName: {
        fontSize: 17,
        fontWeight: "600",
        color: theme.colors.text,
    },
    channelStatus: {
        fontSize: 13,
        color: theme.colors.textMuted,
        marginTop: 2,
    },
    loadingText: {
        color: theme.colors.textMuted,
        textAlign: "center",
        marginTop: theme.spacing.xl,
    },
    errorText: {
        color: theme.colors.error,
        textAlign: "center",
        marginTop: theme.spacing.xl,
    },
});
