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
        width: 58,
        height: 58,
        backgroundColor: '#2563EB',
        borderRadius: 29,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.22,
        shadowRadius: 14,
        zIndex: 999,
    },
});

export default ChatButton;