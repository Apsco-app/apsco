import React, { useState, useRef, useEffect } from 'react';
import {
    Modal, View, Text, TextInput, TouchableOpacity, ScrollView,
    KeyboardAvoidingView, Platform, Animated, StyleSheet,
    useColorScheme, Dimensions, ActivityIndicator
} from 'react-native';
import { ChevronLeft, Send, Bot, Sparkles } from 'lucide-react-native';

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const DEFAULT_MODEL = process.env.EXPO_PUBLIC_GEMINI_MODEL || 'gemini-1.5-flash';
const API_BASE = 'https://generativelanguage.googleapis.com/v1';

// Debug: Log env var status (remove in production)
if (__DEV__) {
    console.log('[ChatModal] GEMINI_API_KEY present:', !!GEMINI_API_KEY);
    console.log('[ChatModal] GEMINI_API_KEY length:', GEMINI_API_KEY?.length || 0);
    console.log('[ChatModal] DEFAULT_MODEL:', DEFAULT_MODEL);
}

const SYSTEM_INSTRUCTIONS = `
You are the APSCO Assistant, a helpful guide for a school application platform in Uganda.
Your goal is to help users who are lost or confused about app features.

Key Features of APSCO:
1. Schools Tab: Users can browse schools and tap "Apply Now".
2. Applications: Users can track status (Pending, Approved, Rejected).
3. Payments: Use Mobile Money (MTN/Airtel) or cards in the Payments section.
4. Verification: Requires a phone number and OTP.

Style Guide:
- Be concise and professional.
- If a user is lost, give step-by-step navigation instructions.
- Do not use emojis in your responses.
`.trim();

async function listModels(apiKey) {
    const res = await fetch(`${API_BASE}/models?key=${encodeURIComponent(apiKey)}`);
    const data = await res.json();
    if (!res.ok) {
        const message = data?.error?.message || 'Failed to list models.';
        throw new Error(message);
    }

    const models = Array.isArray(data?.models) ? data.models : [];
    const preferred = ['gemini-1.5-flash', 'gemini-1.5-flash-latest', 'gemini-1.5-pro', 'gemini-1.0-pro'];
    const preferredHits = [];
    const otherHits = [];

    for (const m of models) {
        const name = m?.name; // e.g. "models/gemini-1.5-flash"
        const supported = m?.supportedGenerationMethods || [];
        if (!name || !supported.includes('generateContent')) continue;
        const short = name.replace(/^models\//, '');
        if (preferred.includes(short)) preferredHits.push(short);
        else otherHits.push(short);
    }

    return [...preferredHits, ...otherHits];
}

async function generateContent({ apiKey, model, userText }) {
    const url = `${API_BASE}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [
                {
                    role: 'user',
                    parts: [{ text: `${SYSTEM_INSTRUCTIONS}\n\nUser question: ${userText}` }],
                },
            ],
            generationConfig: {
                temperature: 0.4,
                maxOutputTokens: 600,
            },
        }),
    });

    const data = await res.json();
    if (!res.ok) {
        const message = data?.error?.message || 'Request failed.';
        throw new Error(message);
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof text === 'string' && text.trim()) return text.trim();

    const reason = data?.promptFeedback?.blockReason || 'Response blocked or empty.';
    throw new Error(`I can’t answer that: ${reason}`);
}

// RENAME THIS TO MATCH FILE NAME
const ChatModal = ({ visible, onClose }) => {
    const [messages, setMessages] = useState([
        { id: '1', text: "Good morning.\n\nI’m APSCO’s AI assistant. How can I help you today?", sender: 'ai' },
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [sessionId, setSessionId] = useState(Date.now().toString());

    const scrollViewRef = useRef(null);
    const slideAnim = useRef(new Animated.Value(0)).current;
    const heightAnim = useRef(new Animated.Value(Dimensions.get('window').height * 0.85)).current;

    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    useEffect(() => {
        if (visible) {
            Animated.spring(slideAnim, { toValue: 1, useNativeDriver: false }).start();
        } else {
            slideAnim.setValue(0);
        }
    }, [visible]);

    const handleSend = async () => {
        if (inputText.trim() === '' || isTyping) return;

        if (!GEMINI_API_KEY) {
            console.warn('[ChatModal] GEMINI_API_KEY is missing or undefined');
            setMessages(prev => [...prev, {
                id: Date.now().toString(),
                text: "Missing Gemini API key.\n\nPlease:\n1. Add `EXPO_PUBLIC_GEMINI_API_KEY=your_key_here` to `frontend/.env` (no quotes)\n2. Stop Expo (Ctrl+C)\n3. Restart with `npx expo start --clear`\n\nNote: Environment variables only load when Expo starts.",
                sender: 'ai'
            }]);
            return;
        }

        const userMsgText = inputText.trim();
        setMessages(prev => [...prev, { id: Date.now().toString(), text: userMsgText, sender: 'user' }]);
        setInputText('');
        setIsTyping(true);

        try {
            let aiText;
            try {
                aiText = await generateContent({ apiKey: GEMINI_API_KEY, model: DEFAULT_MODEL, userText: userMsgText });
            } catch (e) {
                const msg = String(e?.message || '').toLowerCase();
                if (msg.includes('not found') || msg.includes('not supported') || msg.includes('models/')) {
                    const models = await listModels(GEMINI_API_KEY);
                    const fallback = models[0];
                    if (!fallback) throw e;
                    aiText = await generateContent({ apiKey: GEMINI_API_KEY, model: fallback, userText: userMsgText });
                } else {
                    throw e;
                }
            }

            setMessages(prev => [...prev, { id: Date.now().toString(), text: aiText, sender: 'ai' }]);
        } catch (error) {
            console.error("Gemini Error:", error);
            setMessages(prev => [...prev, {
                id: Date.now().toString(),
                text: `API Error: ${error?.message || 'Request failed.'}`,
                sender: 'ai'
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const translateY = slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [Dimensions.get('window').height, 0],
    });

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
                <Animated.View style={[styles.container, { transform: [{ translateY }], height: heightAnim, backgroundColor: isDark ? '#0B0F17' : '#FFFFFF' }]}>
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                        {/* Header */}
                        <View style={[styles.header, { borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }]}>
                            <TouchableOpacity onPress={onClose} style={styles.headerIconBtn} accessibilityLabel="Back">
                                <ChevronLeft size={22} color={isDark ? '#E5E7EB' : '#0F172A'} />
                            </TouchableOpacity>

                            <View style={styles.headerCenter}>
                                <View style={[styles.brandAvatar, { backgroundColor: isDark ? 'rgba(124,58,237,0.18)' : 'rgba(124,58,237,0.14)' }]}>
                                    <Sparkles size={16} color={isDark ? '#C4B5FD' : '#7C3AED'} />
                                </View>
                                <View>
                                    <Text style={[styles.headerTitle, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>Chat Assistant</Text>
                                    <Text style={[styles.headerSubtitle, { color: isDark ? 'rgba(229,231,235,0.75)' : 'rgba(15,23,42,0.55)' }]}>Online</Text>
                                </View>
                            </View>

                            <TouchableOpacity
                                onPress={() => {
                                    setSessionId(Date.now().toString());
                                    setMessages([{ id: '1', text: "Good morning.\n\nI’m APSCO’s AI assistant. How can I help you today?", sender: 'ai' }]);
                                    onClose?.();
                                }}
                                style={[styles.endChatBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)' }]}
                                accessibilityLabel="End Chat"
                            >
                                <Text style={[styles.endChatText, { color: isDark ? '#E5E7EB' : '#0F172A' }]}>End Chat</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Messages */}
                        <ScrollView
                            key={sessionId}
                            ref={scrollViewRef}
                            contentContainerStyle={styles.scrollContent}
                            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                            keyboardShouldPersistTaps="handled"
                        >
                            {messages.length <= 1 ? (
                                <View style={styles.emptyState}>
                                    <View style={[styles.emptyLogo, { backgroundColor: isDark ? 'rgba(124,58,237,0.18)' : 'rgba(124,58,237,0.12)' }]}>
                                        <Bot size={24} color={isDark ? '#C4B5FD' : '#7C3AED'} />
                                    </View>
                                    <Text style={[styles.emptyTitle, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>Ask me anything about APSCO</Text>
                                    <Text style={[styles.emptySubtitle, { color: isDark ? 'rgba(229,231,235,0.75)' : 'rgba(15,23,42,0.55)' }]}>
                                        Payments, application status, verification, and how to navigate the app.
                                    </Text>
                                </View>
                            ) : null}

                            {messages.map((m) => {
                                const isAI = m.sender === 'ai';
                                return (
                                    <View key={m.id} style={[styles.msgRow, { justifyContent: isAI ? 'flex-start' : 'flex-end' }]}>
                                        {isAI ? (
                                            <View style={[styles.aiMiniAvatar, { backgroundColor: isDark ? 'rgba(124,58,237,0.18)' : 'rgba(124,58,237,0.12)' }]}>
                                                <Bot size={14} color={isDark ? '#C4B5FD' : '#7C3AED'} />
                                            </View>
                                        ) : null}

                                        <View
                                            style={[
                                                styles.bubble,
                                                isAI ? styles.bubbleAI : styles.bubbleUser,
                                                {
                                                    backgroundColor: isAI
                                                        ? (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)')
                                                        : '#2563EB',
                                                    borderColor: isAI
                                                        ? (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)')
                                                        : 'rgba(255,255,255,0.0)',
                                                },
                                            ]}
                                        >
                                            <Text style={[styles.msgText, { color: isAI ? (isDark ? '#E5E7EB' : '#0F172A') : '#FFFFFF' }]}>{m.text}</Text>
                                        </View>
                                    </View>
                                );
                            })}

                            {isTyping ? (
                                <View style={[styles.msgRow, { justifyContent: 'flex-start' }]}>
                                    <View style={[styles.aiMiniAvatar, { backgroundColor: isDark ? 'rgba(124,58,237,0.18)' : 'rgba(124,58,237,0.12)' }]}>
                                        <Bot size={14} color={isDark ? '#C4B5FD' : '#7C3AED'} />
                                    </View>
                                    <View
                                        style={[
                                            styles.bubble,
                                            styles.bubbleAI,
                                            {
                                                backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)',
                                                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
                                            },
                                        ]}
                                    >
                                        <ActivityIndicator size="small" color={isDark ? '#C4B5FD' : '#2563EB'} />
                                    </View>
                                </View>
                            ) : null}
                        </ScrollView>

                        {/* Input */}
                        <View style={[styles.footer, { borderTopColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }]}>
                            <View
                                style={[
                                    styles.inputShell,
                                    {
                                        backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)',
                                        borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
                                    },
                                ]}
                            >
                                <TextInput
                                    value={inputText}
                                    onChangeText={setInputText}
                                    placeholder="Message…"
                                    placeholderTextColor={isDark ? 'rgba(229,231,235,0.55)' : 'rgba(15,23,42,0.45)'}
                                    style={[styles.input, { color: isDark ? '#FFFFFF' : '#0F172A' }]}
                                    multiline
                                    maxLength={800}
                                    returnKeyType="send"
                                    onSubmitEditing={() => {
                                        if (Platform.OS === 'ios') return;
                                        handleSend();
                                    }}
                                />
                                <TouchableOpacity
                                    onPress={handleSend}
                                    style={[styles.sendBtn, { opacity: inputText.trim() ? 1 : 0.55 }]}
                                    disabled={!inputText.trim()}
                                >
                                    <Send size={18} color="#FFFFFF" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: { flex: 1, justifyContent: 'flex-end' },
    backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
    container: { borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden' },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderBottomWidth: 1,
    },
    headerIconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerCenter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
        marginLeft: 6,
    },
    brandAvatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(124,58,237,0.22)',
    },
    headerTitle: { fontSize: 16, fontWeight: '700' },
    headerSubtitle: { fontSize: 12, marginTop: 1 },
    endChatBtn: {
        paddingHorizontal: 12,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    endChatText: { fontSize: 12, fontWeight: '600' },

    scrollContent: { paddingHorizontal: 14, paddingTop: 14, paddingBottom: 10 },
    emptyState: { paddingVertical: 22, alignItems: 'center' },
    emptyLogo: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(124,58,237,0.22)',
        marginBottom: 12,
    },
    emptyTitle: { fontSize: 18, fontWeight: '800', textAlign: 'center' },
    emptySubtitle: { fontSize: 13, textAlign: 'center', marginTop: 6, maxWidth: 280, lineHeight: 18 },

    msgRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 10, gap: 8 },
    aiMiniAvatar: {
        width: 26,
        height: 26,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(124,58,237,0.22)',
    },
    bubble: {
        maxWidth: '82%',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 18,
        borderWidth: 1,
    },
    bubbleAI: { borderTopLeftRadius: 8 },
    bubbleUser: { borderTopRightRadius: 8 },
    msgText: { fontSize: 14, lineHeight: 20 },

    footer: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 12, borderTopWidth: 1 },
    inputShell: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        borderWidth: 1,
        borderRadius: 18,
        paddingLeft: 12,
        paddingRight: 6,
        paddingVertical: 6,
        gap: 10,
    },
    input: {
        flex: 1,
        minHeight: 36,
        maxHeight: 110,
        paddingVertical: 8,
        paddingRight: 4,
        fontSize: 14,
        lineHeight: 20,
    },
    sendBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
    }
});

export default ChatModal;