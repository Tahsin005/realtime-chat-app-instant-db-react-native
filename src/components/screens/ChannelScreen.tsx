import { AppSchema } from "@/src/instant.schema"; 
import { id, InstaQLEntity } from "@instantdb/react-native";
import { View, Text, FlatList } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { db, useProfile } from "@/utils";
import { KeyboardStickyView } from "react-native-keyboard-controller";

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