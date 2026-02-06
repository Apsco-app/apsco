import React, { useState, useRef, useEffect } from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Animated,
    StyleSheet,
    useColorScheme,
    Dimensions,
    ActivityIndicator,
} from 'react-native';
import { MessageCircle, X, Send, Maximize, ChevronsDownUp, Bot, User } from 'lucide-react-native';

// --- CONFIGURATION ---
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// --- SYSTEM PROMPT (The "Brain") ---
// Tweak this text to teach the AI about your app features.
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
`;

const AIAssistant = () => {
    const [visible, setVisible] = useState(false);
    const [messages, setMessages] = useState([
        { id: '1', text: "Hello. I am the APSCO Assistant. How can I help you navigate the app today?", sender: 'ai' },
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [windowState, setWindowState] = useState('normal');

    const scrollViewRef = useRef(null);
    const slideAnim = useRef(new Animated.Value(0)).current;
    const heightAnim = useRef(new Animated.Value(Dimensions.get('window').height * 0.85)).current;

    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    // Animation logic for opening/closing
    useEffect(() => {
        if (visible) {
            Animated.spring(slideAnim, { toValue: 1, useNativeDriver: false, tension: 65, friction: 10 }).start();
        } else {
            slideAnim.setValue(0);
        }
    }, [visible]);

    // Animation logic for Maximizing
    useEffect(() => {
        const targetHeight = windowState === 'maximized' ? Dimensions.get('window').height : Dimensions.get('window').height * 0.85;
        Animated.spring(heightAnim, { toValue: targetHeight, useNativeDriver: false, bounciness: 2 }).start();
    }, [windowState]);

    const handleSend = async () => {
        if (inputText.trim() === '' || isTyping) return;

        const userMsgText = inputText.trim();
        const userMessage = { id: Date.now().toString(), text: userMsgText, sender: 'user' };

        setMessages((prev) => [...prev, userMessage]);
        setInputText('');
        setIsTyping(true);

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: `${SYSTEM_INSTRUCTIONS}\n\nUser Question: ${userMsgText}` }]
                    }]
                })
            });

            const data = await response.json();
            const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I am having trouble connecting right now. Please try again.";

            const aiResponse = { id: (Date.now() + 1).toString(), text: aiText.trim(), sender: 'ai' };
            setMessages((prev) => [...prev, aiResponse]);
        } catch (error) {
            console.error("Gemini Error:", error);
        } finally {
            setIsTyping(false);
        }
    };

    const translateY = slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [Dimensions.get('window').height, 0],
    });

    return (
        <>
            {/* Floating Button */}
            <TouchableOpacity
                onPress={() => setVisible(true)}
                style={styles.floatingButton}
                activeOpacity={0.8}
            >
                <MessageCircle size={28} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Chat Interface */}
            <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
                <View style={styles.modalOverlay}>
                    <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={() => setVisible(false)} />

                    <Animated.View style={[styles.container, { transform: [{ translateY }], height: heightAnim, backgroundColor: isDark ? '#121212' : '#FFFFFF' }]}>
                        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>

                            {/* Header */}
                            <View style={[styles.header, { borderBottomColor: isDark ? '#2C2C2C' : '#F0F0F0' }]}>
                                <View style={styles.headerTitleRow}>
                                    <View style={styles.onlineStatus} />
                                    <Text style={[styles.headerText, { color: isDark ? '#FFFFFF' : '#000000' }]}>APSCO AI</Text>
                                </View>
                                <View style={styles.headerControls}>
                                    <TouchableOpacity onPress={() => setWindowState(windowState === 'normal' ? 'maximized' : 'normal')} style={styles.iconBtn}>
                                        {windowState === 'normal' ? <Maximize size={18} color="#9E9E9E" /> : <ChevronsDownUp size={18} color="#9E9E9E" />}
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => setVisible(false)} style={styles.iconBtn}>
                                        <X size={20} color="#9E9E9E" />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {/* Chat Content */}
                            <ScrollView
                                ref={scrollViewRef}
                                contentContainerStyle={styles.scrollContent}
                                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                            >
                                {messages.map((m) => (
                                    <View key={m.id} style={[styles.msgRow, { justifyContent: m.sender === 'ai' ? 'flex-start' : 'flex-end' }]}>
                                        {m.sender === 'ai' && <View style={styles.aiAvatar}><Bot size={16} color="#424242" /></View>}
                                        <View style={[styles.bubble, { backgroundColor: m.sender === 'ai' ? (isDark ? '#2C2C2C' : '#F0F0F0') : '#1E88E5' }]}>
                                            <Text style={{ color: m.sender === 'ai' ? (isDark ? '#FFFFFF' : '#000000') : '#FFFFFF', fontSize: 15 }}>{m.text}</Text>
                                        </View>
                                    </View>
                                ))}
                                {isTyping && <ActivityIndicator size="small" color="#1E88E5" style={{ alignSelf: 'flex-start', margin: 10 }} />}
                            </ScrollView>

                            {/* Footer Input */}
                            <View style={[styles.footer, { borderTopColor: isDark ? '#2C2C2C' : '#F0F0F0' }]}>
                                <TextInput
                                    value={inputText}
                                    onChangeText={setInputText}
                                    placeholder="Ask about app features..."
                                    placeholderTextColor="#757575"
                                    style={[styles.input, { backgroundColor: isDark ? '#2C2C2C' : '#F0F0F0', color: isDark ? '#FFFFFF' : '#000000' }]}
                                />
                                <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
                                    <Send size={20} color="#FFFFFF" />
                                </TouchableOpacity>
                            </View>

                        </KeyboardAvoidingView>
                    </Animated.View>
                </View>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    floatingButton: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        width: 60,
        height: 60,
        backgroundColor: '#1E88E5',
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        zIndex: 9999,
    },
    modalOverlay: { flex: 1, justifyContent: 'flex-end' },
    backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
    container: { borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: 'hidden' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1 },
    headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
    onlineStatus: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4CAF50', marginRight: 8 },
    headerText: { fontWeight: 'bold', fontSize: 16 },
    headerControls: { flexDirection: 'row' },
    iconBtn: { padding: 5, marginLeft: 10 },
    scrollContent: { padding: 15 },
    msgRow: { flexDirection: 'row', marginBottom: 15, alignItems: 'flex-end' },
    aiAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
    bubble: { maxWidth: '80%', padding: 12, borderRadius: 15 },
    footer: { flexDirection: 'row', padding: 12, borderTopWidth: 1, alignItems: 'center' },
    input: { flex: 1, borderRadius: 20, paddingHorizontal: 15, height: 45, marginRight: 10 },
    sendBtn: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#1E88E5', alignItems: 'center', justifyContent: 'center' },
});

export default AIAssistant;