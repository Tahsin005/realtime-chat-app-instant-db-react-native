import { AppSchema } from "@/src/instant.schema";
import { db, useProfile } from "@/utils";
import { Ionicons } from "@expo/vector-icons";
import { id, InstaQLEntity } from "@instantdb/react-native";
import React, { useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardStickyView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "../../theme";

interface ChannelScreenProps {
    channel: string;
}

type Message = InstaQLEntity<AppSchema, "messages">;
type Author = InstaQLEntity<AppSchema, "$users">;

export default function ChannelScreen({ channel }: ChannelScreenProps) {
    const { bottom } = useSafeAreaInsets();
    const [message, setMessage] = useState("");
    const { profile } = useProfile();
    const flatListRef = useRef<FlatList>(null);

    const { data, isLoading, error } = db.useQuery({
        messages: {
            $: {
                where: { "channel.id": channel as string },
                order: { timestamp: "asc" },
            },
            author: {
                user: {},
            },
        },
    });

    if (isLoading) return <View style={styles.center}><Text style={styles.mutedText}>Loading messages...</Text></View>;
    if (error) return <View style={styles.center}><Text style={styles.errorText}>Error loading chat</Text></View>;

    function handleSendMessage() {
        if (!message.trim()) return;

        const content = message.trim();
        setMessage("");

        const messageId = id();
        const messageTx = db.tx.messages[messageId]
            .create({
                content: content,
                timestamp: Date.now(),
            })
            .link({ author: profile?.id })
            .link({ channel: channel });

        db.transact(messageTx);
    }

    return (
        <View style={styles.container}>
            <KeyboardStickyView
                offset={{ closed: -bottom, opened: -3 }}
                style={{ flex: 1 }}
            >
                <FlatList
                    ref={flatListRef}
                    data={data.messages}
                    contentContainerStyle={styles.listContent}
                    keyExtractor={({ id }) => id}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                    renderItem={({ item }) => <MessageContainer {...item} />}
                />

                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder="Type a message..."
                        placeholderTextColor={theme.colors.textMuted}
                        onChangeText={setMessage}
                        value={message}
                        onSubmitEditing={handleSendMessage}
                        style={styles.input}
                        multiline
                    />

                    <Pressable
                        onPress={handleSendMessage}
                        disabled={!message.trim()}
                        style={({ pressed }) => [
                            styles.sendButton,
                            (!message.trim()) && { opacity: 0.5 },
                            pressed && { opacity: 0.8, transform: [{ scale: 0.95 }] }
                        ]}
                    >
                        <Ionicons name="send" size={20} color="white" />
                    </Pressable>
                </View>
            </KeyboardStickyView>
        </View>
    )
}

interface MessageContainerProps {
    id: Message["id"];
    timestamp: Message["timestamp"];
    content: Message["content"];
    author?: {
        id: string;
        displayName: string;
        user?: Author;
    };
}

function MessageContainer({
    content,
    author,
}: MessageContainerProps) {
    const { id: userId } = db.useUser();
    const isMyMessage = author?.user?.id === userId;

    return (
        <View style={[
            styles.messageRow,
            isMyMessage ? styles.myMessageRow : styles.theirMessageRow
        ]}>
            {!isMyMessage && (
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {(author?.displayName || "G").charAt(0).toUpperCase()}
                    </Text>
                </View>
            )}
            <View style={[
                styles.bubble,
                isMyMessage ? styles.myBubble : styles.theirBubble
            ]}>
                {!isMyMessage && (
                    <Text style={styles.authorName}>{author?.displayName || "Guest"}</Text>
                )}
                <Text style={[
                    styles.messageText,
                    isMyMessage ? styles.myMessageText : styles.theirMessageText
                ]}>
                    {content}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.colors.background,
    },
    mutedText: {
        color: theme.colors.textMuted,
    },
    errorText: {
        color: theme.colors.error,
    },
    listContent: {
        padding: theme.spacing.md,
        gap: theme.spacing.md,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "flex-end",
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        gap: theme.spacing.sm,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: theme.colors.text,
        maxHeight: 100,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        backgroundColor: theme.colors.background,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    sendButton: {
        width: 44,
        height: 44,
        backgroundColor: theme.colors.primary,
        borderRadius: theme.radius.full,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 2,
    },
    messageRow: {
        flexDirection: "row",
        alignItems: "flex-end",
        marginVertical: 2,
    },
    myMessageRow: {
        justifyContent: "flex-end",
    },
    theirMessageRow: {
        justifyContent: "flex-start",
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: theme.radius.full,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 8,
    },
    avatarText: {
        color: theme.colors.primary,
        fontSize: 12,
        fontWeight: "bold",
    },
    bubble: {
        maxWidth: "80%",
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.radius.lg,
    },
    myBubble: {
        backgroundColor: theme.colors.primary,
        borderBottomRightRadius: 4,
    },
    theirBubble: {
        backgroundColor: theme.colors.surface,
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    authorName: {
        fontSize: 11,
        fontWeight: "bold",
        color: theme.colors.primary,
        marginBottom: 2,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 20,
    },
    myMessageText: {
        color: "white",
    },
    theirMessageText: {
        color: theme.colors.text,
    },
});