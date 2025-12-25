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
import { X, Send, Maximize, ChevronsDownUp } from 'lucide-react-native';
import ChatMessage from './ChatMessage';
import { getAIResponse } from './mockResponses';

const ChatModal = ({ visible, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: "Hello! I'm the APSCO Assistant. How can I help you today?",
      sender: 'ai',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [windowState, setWindowState] = useState('normal'); // 'normal' | 'maximized'

  const scrollViewRef = useRef(null);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const heightAnim = useRef(new Animated.Value(Dimensions.get('window').height * 0.85)).current;

  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const styles = getStyles(isDark, windowState);

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 1,
        useNativeDriver: false,
        tension: 65,
        friction: 10,
      }).start();
    } else {
      slideAnim.setValue(0);
    }
  }, [visible]);

  useEffect(() => {
    const targetHeight = windowState === 'maximized' 
      ? Dimensions.get('window').height
      : Dimensions.get('window').height * 0.85;
    
    Animated.spring(heightAnim, {
      toValue: targetHeight,
      useNativeDriver: false,
      bounciness: 2,
    }).start();
  }, [windowState]);

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const userMessage = { id: Date.now().toString(), text: inputText.trim(), sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = { id: (Date.now() + 1).toString(), text: getAIResponse(inputText.trim()), sender: 'ai' };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1200);
  };
  
  const toggleMaximize = () => {
      setWindowState(prev => prev === 'normal' ? 'maximized' : 'normal');
  }

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Dimensions.get('window').height, 0],
  });

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={onClose} />
        
        <Animated.View style={[styles.modalContainer, { transform: [{ translateY }], height: heightAnim }]}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardAvoidingView}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerTitleContainer}>
                <View style={styles.statusIndicator} />
                <Text style={styles.headerTitle}>APSCO Assistant</Text>
              </View>
              <View style={styles.headerControls}>
                  <TouchableOpacity onPress={toggleMaximize} style={styles.controlButton}>
                      {windowState === 'normal' 
                        ? <Maximize size={18} color={isDark ? '#9E9E9E' : '#424242'} />
                        : <ChevronsDownUp size={18} color={isDark ? '#9E9E9E' : '#424242'} />
                      }
                  </TouchableOpacity>
                  <TouchableOpacity onPress={onClose} style={styles.controlButton}>
                    <X size={20} color={isDark ? '#9E9E9E' : '#424242'} />
                  </TouchableOpacity>
              </View>
            </View>

            {/* Messages */}
            <ScrollView
              ref={scrollViewRef}
              style={styles.messagesScrollView}
              contentContainerStyle={styles.messagesContentContainer}
              onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            >
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isTyping && (
                <View style={styles.typingContainer}>
                    <ActivityIndicator size="small" color={isDark ? '#9E9E9E' : '#424242'}/>
                    <Text style={styles.typingText}>APSCO is thinking...</Text>
                </View>
              )}
            </ScrollView>

            {/* Input */}
            <View style={styles.inputContainer}>
              <TextInput
                value={inputText}
                onChangeText={setInputText}
                placeholder="Type your message..."
                placeholderTextColor={isDark ? '#757575' : '#9E9E9E'}
                style={styles.textInput}
                onSubmitEditing={handleSend}
                returnKeyType="send"
              />
              <TouchableOpacity
                onPress={handleSend}
                disabled={!inputText.trim()}
                style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
                activeOpacity={0.8}
              >
                <Send size={20} color={'#FFFFFF'} />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </Animated.View>
      </View>
    </Modal>
  );
};

const getStyles = (isDark, windowState) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalBackdrop: {
      flex: 1,
    },
    modalContainer: {
      backgroundColor: isDark ? '#121212' : '#FFFFFF',
      borderTopLeftRadius: windowState === 'normal' ? 24 : 0,
      borderTopRightRadius: windowState === 'normal' ? 24 : 0,
      overflow: 'hidden',
    },
    keyboardAvoidingView: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#2C2C2C' : '#F0F0F0',
    },
    headerTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    statusIndicator: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#4CAF50',
      marginRight: 10,
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#000000',
    },
    headerControls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    controlButton: {
        padding: 8,
    },
    messagesScrollView: {
      flex: 1,
    },
    messagesContentContainer: {
      padding: 16,
    },
    typingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: isDark ? '#2C2C2C' : '#F0F0F0',
        borderRadius: 20,
        alignSelf: 'flex-start'
    },
    typingText: {
        marginLeft: 8,
        color: isDark ? '#9E9E9E' : '#424242',
        fontSize: 14,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderTopWidth: 1,
      borderTopColor: isDark ? '#2C2C2C' : '#F0F0F0',
      backgroundColor: isDark ? '#121212' : '#FFFFFF',
    },
    textInput: {
      flex: 1,
      backgroundColor: isDark ? '#2C2C2C' : '#F0F0F0',
      borderRadius: 24,
      paddingHorizontal: 18,
      paddingVertical: Platform.OS === 'ios' ? 14 : 10,
      fontSize: 16,
      color: isDark ? '#FFFFFF' : '#000000',
      marginRight: 8,
    },
    sendButton: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: '#1E88E5',
      alignItems: 'center',
      justifyContent: 'center',
    },
    sendButtonDisabled: {
      backgroundColor: isDark ? '#424242' : '#B0BEC5',
    },
  });

export default ChatModal;