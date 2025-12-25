import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Bot, User } from 'lucide-react-native';

const ChatMessage = ({ message }) => {
  const isAI = message.sender === 'ai';
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = getStyles(isAI, isDark);

  return (
    <View style={styles.messageContainer}>
      {isAI && (
        <View style={styles.avatar}>
          <Bot size={20} color={isDark ? '#9E9E9E' : '#424242'} />
        </View>
      )}
      <View style={styles.bubble}>
        <Text style={styles.messageText}>{message.text}</Text>
      </View>
      {!isAI && (
        <View style={[styles.avatar, styles.userAvatar]}>
          <User size={20} color={'#FFFFFF'} />
        </View>
      )}
    </View>
  );
};

const getStyles = (isAI, isDark) =>
  StyleSheet.create({
    messageContainer: {
      flexDirection: 'row',
      marginBottom: 16,
      justifyContent: isAI ? 'flex-start' : 'flex-end',
      alignItems: 'flex-end',
    },
    avatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: isDark ? '#2C2C2C' : '#F0F0F0',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: isAI ? 8 : 0,
      marginLeft: isAI ? 0 : 8,
    },
    userAvatar: {
        backgroundColor: '#1E88E5',
    },
    bubble: {
      maxWidth: '75%',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 20,
      backgroundColor: isAI
        ? (isDark ? '#2C2C2C' : '#F0F0F0')
        : '#1E88E5',
      ...(isAI
        ? { borderTopLeftRadius: 6 }
        : { borderTopRightRadius: 6 }),
    },
    messageText: {
      fontSize: 16,
      lineHeight: 22,
      color: isAI ? (isDark ? '#FFFFFF' : '#000000') : '#FFFFFF',
    },
  });

export default ChatMessage;