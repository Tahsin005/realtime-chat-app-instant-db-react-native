import { db } from "@/utils";
import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { theme } from "../../theme";

export default function AuthScreen() {
    const [sentEmail, setSentEmail] = useState("");
    const [loading, setLoading] = useState(false);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Welcome to Aura</Text>
                <Text style={styles.subtitle}>
                    {sentEmail
                        ? `We've sent a code to ${sentEmail}`
                        : "Sign in to start chatting with your friends in real-time."
                    }
                </Text>
            </View>

            <View style={styles.formCard}>
                {!sentEmail ? (
                    <EmailStep loading={loading} setLoading={setLoading} onSendEmail={setSentEmail} />
                ) : (
                    <CodeStep loading={loading} setLoading={setLoading} sentEmail={sentEmail} />
                )}
            </View>

            {!sentEmail && !loading && (
                <Pressable
                    onPress={() => db.auth.signInAsGuest()}
                    style={styles.guestButton}
                >
                    <Text style={styles.guestButtonText}>Continue as Guest</Text>
                </Pressable>
            )}
        </View>
    )
}

interface StepProps {
    loading: boolean;
    setLoading: (loading: boolean) => void;
}

interface EmailStepProps extends StepProps {
    onSendEmail: React.Dispatch<React.SetStateAction<string>>;
}

function EmailStep({ onSendEmail, loading, setLoading }: EmailStepProps) {
    const [email, setEmail] = useState("");

    function handleSubmit() {
        if (!email) {
            alert("Please enter an email");
            return;
        }

        setLoading(true);
        db.auth.sendMagicCode({ email })
            .then(() => {
                onSendEmail(email);
            })
            .catch((err) => {
                alert("Uh oh :" + (err.body?.message || "Something went wrong"));
            })
            .finally(() => {
                setLoading(false);
            });
    }

    return (
        <>
            <TextInput
                placeholder="email@example.com"
                placeholderTextColor={theme.colors.textMuted}
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={setEmail}
                value={email}
            />
            <Pressable
                onPress={handleSubmit}
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && { opacity: 0.8 },
                    loading && { opacity: 0.7 }
                ]}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text style={styles.primaryButtonText}>Send Sign-in Link</Text>
                )}
            </Pressable>
        </>
    );
}

function CodeStep({ sentEmail, loading, setLoading }: { sentEmail: string } & StepProps) {
    const [code, setCode] = useState("");

    function handleSubmitCode() {
        if (!code) {
            alert("No code provided!!!");
            return;
        }

        setLoading(true);
        db.auth.signInWithMagicCode({ email: sentEmail, code })
            .catch((err) => {
                alert("Uh oh :" + (err.body?.message || "Invalid code"));
            })
            .finally(() => {
                setLoading(false);
            });
    }

    return (
        <>
            <TextInput
                placeholder="123456"
                placeholderTextColor={theme.colors.textMuted}
                style={styles.input}
                keyboardType="number-pad"
                onChangeText={setCode}
                value={code}
            />
            <Pressable
                onPress={handleSubmitCode}
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && { opacity: 0.8 },
                    loading && { opacity: 0.7 }
                ]}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text style={styles.primaryButtonText}>Confirm Code</Text>
                )}
            </Pressable>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.xl,
        justifyContent: "center",
        backgroundColor: theme.colors.background,
    },
    header: {
        marginBottom: theme.spacing.xl * 1.5,
    },
    title: {
        fontSize: 36,
        fontWeight: "800",
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.textMuted,
        lineHeight: 24,
    },
    formCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.lg,
        gap: theme.spacing.md,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    input: {
        fontSize: 16,
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        borderRadius: theme.radius.md,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    primaryButton: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.radius.md,
        paddingVertical: theme.spacing.md,
        alignItems: "center",
        justifyContent: "center",
        marginTop: theme.spacing.sm,
    },
    primaryButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
    guestButton: {
        marginTop: theme.spacing.xl,
        paddingVertical: theme.spacing.sm,
        alignItems: "center",
    },
    guestButtonText: {
        color: theme.colors.primary,
        fontSize: 15,
        fontWeight: "500",
    },
});
