// Status2/PdfUploadModal.js

import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { uploadAdmissionLetter } from './statusMockData';

const PdfUploadModal = ({ visible, onClose, onUpload, applicantId, applicantName }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleSelectFile = () => {
    // Mock file selection - in production this would use DocumentPicker
    const mockFile = {
      name: `Admission_Letter_${applicantId}.pdf`,
      type: 'application/pdf',
      size: 245000,
      uri: 'file:///mock/path/admission-letter.pdf'
    };
    setSelectedFile(mockFile);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert('No File Selected', 'Please select a PDF file to upload');
      return;
    }

    setUploading(true);
    
    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Backend API call would go here
      await uploadAdmissionLetter(applicantId, selectedFile);
      
      onUpload({
        name: selectedFile.name,
        uploadedDate: new Date().toISOString()
      });
      
      setSelectedFile(null);
      onClose();
    } catch (error) {
      Alert.alert('Upload Failed', 'Failed to upload admission letter. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    if (!uploading) {
      setSelectedFile(null);
      onClose();
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Upload Admission Letter</Text>
            {!uploading && (
              <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.modalBody}>
            <Text style={styles.applicantName}>{applicantName}</Text>
            <Text style={styles.modalDescription}>
              Upload the admission letter or school details document for this applicant. Only PDF files are accepted.
            </Text>

            {selectedFile ? (
              <View style={styles.filePreview}>
                <View style={styles.fileIcon}>
                  <Text style={styles.fileIconText}>PDF</Text>
                </View>
                <View style={styles.fileDetails}>
                  <Text style={styles.fileName}>{selectedFile.name}</Text>
                  <Text style={styles.fileSize}>{formatFileSize(selectedFile.size)}</Text>
                </View>
                {!uploading && (
                  <TouchableOpacity onPress={() => setSelectedFile(null)} style={styles.removeFileButton}>
                    <Text style={styles.removeFileText}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.selectFileButton} 
                onPress={handleSelectFile}
                disabled={uploading}
              >
                <Text style={styles.selectFileIcon}>📄</Text>
                <Text style={styles.selectFileText}>Select PDF File</Text>
                <Text style={styles.selectFileHint}>Maximum file size: 10 MB</Text>
              </TouchableOpacity>
            )}

            {uploading && (
              <View style={styles.uploadingContainer}>
                <ActivityIndicator size="large" color="#1E88E5" />
                <Text style={styles.uploadingText}>Uploading...</Text>
              </View>
            )}
          </View>

          <View style={styles.modalFooter}>
            <TouchableOpacity 
              style={[styles.cancelButton, uploading && styles.buttonDisabled]} 
              onPress={handleClose}
              disabled={uploading}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.uploadButtonMain, 
                (!selectedFile || uploading) && styles.buttonDisabled
                ]} 
          onPress={handleUpload}
          disabled={!selectedFile || uploading}
        >
          <Text style={styles.uploadButtonMainText}>
            {uploading ? 'Uploading...' : 'Upload'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
</Modal>
);
};
const styles = StyleSheet.create({
modalOverlay: {
flex: 1,
backgroundColor: 'rgba(0, 0, 0, 0.5)',
justifyContent: 'center',
alignItems: 'center',
padding: 20
},
modalContent: {
backgroundColor: '#FFFFFF',
borderRadius: 16,
width: '100%',
maxWidth: 500,
maxHeight: '80%'
},
modalHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
padding: 20,
borderBottomWidth: 1,
borderBottomColor: '#E0E0E0'
},
modalTitle: {
fontSize: 20,
fontWeight: '700',
color: '#212121',
flex: 1
},
closeButton: {
width: 32,
height: 32,
borderRadius: 16,
backgroundColor: '#F5F5F5',
justifyContent: 'center',
alignItems: 'center'
},
closeButtonText: {
fontSize: 18,
color: '#757575',
fontWeight: '600'
},
modalBody: {
padding: 20
},
applicantName: {
fontSize: 16,
fontWeight: '700',
color: '#1E88E5',
marginBottom: 8
},
modalDescription: {
fontSize: 14,
color: '#757575',
lineHeight: 20,
marginBottom: 24
},
selectFileButton: {
borderWidth: 2,
borderColor: '#1E88E5',
borderStyle: 'dashed',
borderRadius: 12,
padding: 32,
alignItems: 'center',
backgroundColor: '#F5F9FF'
},
selectFileIcon: {
fontSize: 40,
marginBottom: 12
},
selectFileText: {
fontSize: 16,
fontWeight: '600',
color: '#1E88E5',
marginBottom: 8
},
selectFileHint: {
fontSize: 12,
color: '#9E9E9E'
},
filePreview: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: '#F5F5F5',
padding: 16,
borderRadius: 12,
borderWidth: 1,
borderColor: '#E0E0E0'
},
fileIcon: {
width: 48,
height: 48,
borderRadius: 8,
backgroundColor: '#EF5350',
justifyContent: 'center',
alignItems: 'center',
marginRight: 12
},
fileIconText: {
fontSize: 12,
fontWeight: '700',
color: '#FFFFFF'
},
fileDetails: {
flex: 1
},
fileName: {
fontSize: 14,
fontWeight: '600',
color: '#212121',
marginBottom: 4
},
fileSize: {
fontSize: 12,
color: '#757575'
},
removeFileButton: {
width: 28,
height: 28,
borderRadius: 14,
backgroundColor: '#FFFFFF',
justifyContent: 'center',
alignItems: 'center',
borderWidth: 1,
borderColor: '#E0E0E0'
},
removeFileText: {
fontSize: 14,
color: '#757575',
fontWeight: '600'
},
uploadingContainer: {
alignItems: 'center',
paddingVertical: 24
},
uploadingText: {
marginTop: 12,
fontSize: 14,
color: '#757575',
fontWeight: '500'
},
modalFooter: {
flexDirection: 'row',
padding: 20,
borderTopWidth: 1,
borderTopColor: '#E0E0E0',
gap: 12
},
cancelButton: {
flex: 1,
paddingVertical: 14,
borderRadius: 10,
backgroundColor: '#F5F5F5',
alignItems: 'center'
},
cancelButtonText: {
fontSize: 16,
fontWeight: '600',
color: '#757575'
},
uploadButtonMain: {
flex: 1,
paddingVertical: 14,
borderRadius: 10,
backgroundColor: '#1E88E5',
alignItems: 'center'
},
uploadButtonMainText: {
fontSize: 16,
fontWeight: '700',
color: '#FFFFFF'
},
buttonDisabled: {
opacity: 0.5
}
});
export default PdfUploadModal;