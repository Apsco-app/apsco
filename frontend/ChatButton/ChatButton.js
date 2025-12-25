// ChatButton/ChatButton.js
import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { MessageCircle } from 'lucide-react-native';
import ChatModal from './ChatModal';

const ChatButton = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  return (
    <>
      <TouchableOpacity
        onPress={() => setIsModalVisible(true)}
        style={styles.chatButton}
        activeOpacity={0.8}
      >
        <MessageCircle size={28} color="#FFFFFF" />
      </TouchableOpacity>

      <ChatModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  chatButton: {
    position: 'absolute',
    bottom: 60,
    right: 24,
    width: 56,
    height: 56,
    backgroundColor: '#1E88E5',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    // Shadow properties from the original inline style
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
    zIndex: 1000,
  },
});

export default ChatButton;