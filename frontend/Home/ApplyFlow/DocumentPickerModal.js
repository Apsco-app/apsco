// frontend/ApplyFlow/DocumentPickerModal.js

import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../HomeStyles';
import styles from './ApplyFlowStyles'; // Use unified styles

const { height } = Dimensions.get('window');

// Mock functions for actual device operations
// In a real app, these would use 'react-native-image-picker' or 'expo-document-picker'
const mockCameraLaunch = () => new Promise(resolve => {
    // Simulate camera capture delay
    setTimeout(() => resolve({ success: true, uri: 'file://mock/camera/ple_slip.jpg' }), 500);
});

const mockFilePicker = () => new Promise(resolve => {
    // Simulate file picker selection delay
    setTimeout(() => resolve({ success: true, uri: 'file://mock/downloads/uce_slip.pdf' }), 500);
});


const DocumentPickerModal = ({ isVisible, onClose, onDocumentSelected }) => {
    
    // --- Handlers for selection options ---

    const handleCamera = async () => {
        onClose(); // Close the modal immediately
        try {
            // This mock represents launching the camera and getting a result URI
            const result = await mockCameraLaunch();
            if (result.success) {
                onDocumentSelected('Camera', result.uri);
            }
        } catch (error) {
            console.error("Camera failed:", error);
            onDocumentSelected('Camera', null, error);
        }
    };

    const handleFilePicker = async () => {
        onClose(); // Close the modal immediately
        try {
            // This mock represents opening the file picker and getting a result URI
            const result = await mockFilePicker();
            if (result.success) {
                onDocumentSelected('File Picker', result.uri);
            }
        } catch (error) {
            console.error("File picker failed:", error);
            onDocumentSelected('File Picker', null, error);
        }
    };

    const RenderOption = ({ icon, text, onPress }) => (
        <TouchableOpacity style={localStyles.optionButton} onPress={onPress}>
            <Ionicons name={icon} size={28} color={COLORS.primary} />
            <Text style={localStyles.optionText}>{text}</Text>
        </TouchableOpacity>
    );

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >
            <SafeAreaView style={localStyles.safeArea}>
                <View style={localStyles.modalOverlay}>
                    <View style={localStyles.modalContent}>
                        <Text style={localStyles.title}>Select Document Source</Text>
                        <Text style={localStyles.subtitle}>
                            Choose whether to take a photo of your slip or upload an existing file.
                        </Text>

                        <RenderOption 
                            icon="camera-outline" 
                            text="Take a Photo (Recommended)" 
                            onPress={handleCamera} 
                        />
                        <RenderOption 
                            icon="document-attach-outline" 
                            text="Select from Files" 
                            onPress={handleFilePicker} 
                        />
                        
                        <TouchableOpacity 
                            style={localStyles.cancelButton}
                            onPress={onClose}
                        >
                            <Text style={localStyles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    );
};

const localStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: COLORS.card,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        paddingBottom: 40, // Extra padding for safety on modern phones
        maxHeight: height * 0.7,
        ...styles.footer, // Reuse the border style
        borderTopWidth: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.textDark,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textGrey,
        marginBottom: 20,
    },
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        backgroundColor: COLORS.background, // Light background for options
        marginBottom: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    optionText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textDark,
        marginLeft: 15,
    },
    cancelButton: {
        marginTop: 15,
        padding: 15,
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textDark,
    },
});

export default DocumentPickerModal;