// PayFees/payFeesStyles.js

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main Container
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  scrollView: {
    flex: 1
  },
  content: {
    padding: 20
  },

  // Header
  header: {
    marginBottom: 30
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E88E5',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 15,
    color: '#666'
  },

  // Input Groups
  inputGroup: {
    marginBottom: 24
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: '#333'
  },
  helperText: {
    fontSize: 13,
    color: '#666',
    marginTop: 6,
    fontStyle: 'italic'
  },

  // Amount Input
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 14
  },
  currencyPrefix: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
    marginRight: 8
  },
  amountInput: {
    flex: 1,
    padding: 14,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E88E5'
  },

  // Loading State
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20
  },
  loadingText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#666'
  },

  // School Card
  schoolCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#1E88E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  schoolHeader: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  schoolIcon: {
    fontSize: 40,
    marginRight: 12
  },
  schoolInfo: {
    flex: 1
  },
  schoolName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4
  },
  schoolAccount: {
    fontSize: 13,
    color: '#666'
  },

  // Payment Methods
  methodsContainer: {
    gap: 12
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 14
  },
  methodCardSelected: {
    borderColor: '#1E88E5',
    borderWidth: 2,
    backgroundColor: '#E3F2FD'
  },
  methodIcon: {
    fontSize: 24,
    marginRight: 12
  },
  methodName: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500'
  },
  methodNameSelected: {
    color: '#1E88E5',
    fontWeight: '600'
  },

  // Pay Button
  payButton: {
    backgroundColor: '#1E88E5',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#1E88E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5
  },
  payButtonDisabled: {
    backgroundColor: '#BDBDBD',
    shadowOpacity: 0
  },
  payButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold'
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center'
  },

  // Status Icons
  statusIconContainer: {
    marginBottom: 20
  },
  statusIconSuccess: {
    fontSize: 72,
    color: '#4CAF50'
  },
  statusIconFailed: {
    fontSize: 72,
    color: '#F44336'
  },

  // Status Text
  statusTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center'
  },
  statusMessage: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20
  },

  // Transaction ID
  transactionIdContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    width: '100%',
    marginBottom: 20
  },
  transactionIdLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4
  },
  transactionId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    fontFamily: 'monospace'
  },

  // Modal Actions
  modalActions: {
    width: '100%',
    gap: 12,
    marginBottom: 16
  },
  downloadButton: {
    backgroundColor: '#1E88E5',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center'
  },
  downloadButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600'
  },
  shareButton: {
    backgroundColor: '#25D366',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center'
  },
  shareButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600'
  },
  closeButton: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center'
  },
  closeButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600'
  }
});