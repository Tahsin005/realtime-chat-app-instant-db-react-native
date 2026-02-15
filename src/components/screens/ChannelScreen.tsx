import { AppSchema } from "@/src/instant.schema"; 
import { id, InstaQLEntity } from "@instantdb/react-native";
import { View, Text, FlatList, Keyboard, Pressable, TextInput } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { db, useProfile } from "@/utils";
import { KeyboardStickyView } from "react-native-keyboard-controller";
import { Ionicons } from "@expo/vector-icons";

interface ChannelScreenProps {
    channel: string;
}

type Message = InstaQLEntity<AppSchema, "messages">;
type Author = InstaQLEntity<AppSchema, "$users">;

export default function ChannelScreen({ channel }: ChannelScreenProps) {
    const { bottom } = useSafeAreaInsets();
    const [message, setMessage] = useState("");
    const { id: userId } = db.useUser();
    const { profile } = useProfile();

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

    if (isLoading) return <Text>Loading...</Text>;
    if (error) return <Text>Error...</Text>;

    function handleSendMessage() {
        setMessage("");
        Keyboard.dismiss();

        const messageId = id();

        const messageTx = db.tx.messages[messageId]
            .create({
                content: message,
                timestamp: Date.now(),
            })
            .link({ author: profile?.id })
            .link({ channel: channel });

        db.transact(messageTx);
    }

    return (
        <>
            <KeyboardStickyView
                offset={{ closed: -bottom, opened: -3 }}
                style={{ flex: 1 }}
            >
                <FlatList
                    data={data.messages}
                    contentContainerStyle={{ padding: 16, gap: 16 }}
                    keyExtractor={({ id }) => id}
                    renderItem={({ item }) => <MessageContainer {...item} />}
                />

                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        paddingHorizontal: 16,
                        gap: 16,
                    }}
                >
                    <TextInput
                        placeholder="Enter your email!!!"
                        autoFocus
                        onChangeText={setMessage}
                        value={message}
                        onSubmitEditing={handleSendMessage}
                        style={{
                            flexGrow: 1,
                            flexShrink: 1,
                            fontSize: 20,
                            borderWidth: 1,
                            borderColor: "gray",
                            borderRadius: 50,
                            paddingHorizontal: 16,
                            paddingVertical: 12,
                            backgroundColor: "white",
                        }}
                    />

                    <Pressable
                        onPress={handleSendMessage}
                        style={{
                            backgroundColor: "black",
                            padding: 6,
                            borderRadius: 50,
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Ionicons name="send" size={18} color="white" />
                    </Pressable>
                </View>
            </KeyboardStickyView>
        </>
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
    id,
    timestamp,
    author,
}: MessageContainerProps) {
    const { id: userId } = db.useUser();
    const isMyMessage = author?.user?.id === userId;

    return (
        <View
            style={{
                padding: 16,
                backgroundColor: isMyMessage ? "orange" : "lightblue",
                borderRadius: 16,
            }}
        >
            <Text>{content}</Text>
            <Text>{author?.user?.email ?? "Guest"}</Text>
        </View>
    );
}