// PayFees/ReceiptGenerator.js

import { Share, Alert, Platform } from 'react-native';
// Note: Install react-native-fs and react-native-share for full functionality
// import RNFS from 'react-native-fs';
// import RNShare from 'react-native-share';

class ReceiptGenerator {
  static currentReceiptData = null;

  /**
   * Generates PDF receipt structure
   * In production: Use library like react-native-pdf or generate server-side
   */
  static async generateReceipt(paymentData) {
    const { schoolName, payCode, amount, transactionId, timestamp, paymentMethod } = paymentData;

    // Store receipt data for download/share
    this.currentReceiptData = {
      schoolName,
      payCode,
      amount,
      transactionId,
      timestamp,
      paymentMethod,
      generatedAt: new Date().toISOString()
    };

    // Generate receipt content (HTML structure for PDF conversion)
    const receiptHTML = this.generateReceiptHTML(this.currentReceiptData);

    // In production: Convert HTML to PDF
    // const pdfPath = await this.convertHTMLToPDF(receiptHTML, transactionId);
    
    console.log('Receipt generated:', this.currentReceiptData);
    return receiptHTML;
  }

  /**
   * Generates HTML structure for receipt
   */
  static generateReceiptHTML(data) {
    const formattedDate = new Date(data.timestamp).toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const formattedAmount = this.formatCurrency(data.amount);

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; }
    .header { text-align: center; margin-bottom: 30px; }
    .logo { font-size: 24px; font-weight: bold; color: #1E88E5; }
    .title { font-size: 18px; margin-top: 10px; }
    .section { margin: 20px 0; }
    .label { color: #666; font-size: 12px; }
    .value { font-size: 16px; font-weight: bold; margin-top: 5px; }
    .amount { font-size: 24px; color: #1E88E5; }
    .divider { border-top: 1px solid #ddd; margin: 20px 0; }
    .footer { text-align: center; color: #999; font-size: 11px; margin-top: 40px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">APSCO</div>
    <div class="title">School Fees Payment Receipt</div>
  </div>

  <div class="section">
    <div class="label">School Name</div>
    <div class="value">${data.schoolName}</div>
  </div>

  <div class="section">
    <div class="label">School Pay Code</div>
    <div class="value">${data.payCode}</div>
  </div>

  <div class="divider"></div>

  <div class="section">
    <div class="label">Amount Paid</div>
    <div class="value amount">UGX ${formattedAmount}</div>
  </div>

  <div class="divider"></div>

  <div class="section">
    <div class="label">Transaction ID</div>
    <div class="value">${data.transactionId}</div>
  </div>

  <div class="section">
    <div class="label">Payment Method</div>
    <div class="value">${this.getPaymentMethodName(data.paymentMethod)}</div>
  </div>

  <div class="section">
    <div class="label">Date & Time</div>
    <div class="value">${formattedDate}</div>
  </div>

  <div class="footer">
    <p>This is a computer-generated receipt and requires no signature.</p>
    <p>For inquiries, contact support@apsco.ug</p>
  </div>
</body>
</html>
    `;
  }

  /**
   * Downloads receipt to device
   */
  static async downloadReceipt() {
    if (!this.currentReceiptData) {
      Alert.alert('Error', 'No receipt available');
      return;
    }

    try {
      // In production: Convert to PDF and save to device
      // const html = this.generateReceiptHTML(this.currentReceiptData);
      // const pdfPath = `${RNFS.DocumentDirectoryPath}/receipt_${this.currentReceiptData.transactionId}.pdf`;
      // await this.savePDF(html, pdfPath);
      
      Alert.alert(
        'Receipt Ready',
        `Receipt for ${this.currentReceiptData.transactionId} is ready for download.`,
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to download receipt');
      console.error('Download error:', error);
    }
  }

  /**
   * Shares receipt via WhatsApp or other apps
   */
  static async shareReceipt() {
    if (!this.currentReceiptData) {
      Alert.alert('Error', 'No receipt available');
      return;
    }

    try {
      const shareMessage = this.generateShareMessage(this.currentReceiptData);

      // In production: Share PDF file
      // await RNShare.open({
      //   title: 'Share Receipt',
      //   message: shareMessage,
      //   url: `file://${pdfPath}`,
      //   type: 'application/pdf',
      //   social: RNShare.Social.WHATSAPP
      // });

      // Fallback: Share text
      await Share.share({
        message: shareMessage,
        title: 'School Fees Receipt'
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  }

  /**
   * Generates share message
   */
  static generateShareMessage(data) {
    const formattedAmount = this.formatCurrency(data.amount);
    const formattedDate = new Date(data.timestamp).toLocaleDateString('en-GB');

    return `
APSCO School Fees Payment Receipt

School: ${data.schoolName}
Pay Code: ${data.payCode}
Amount: UGX ${formattedAmount}
Transaction ID: ${data.transactionId}
Date: ${formattedDate}

Paid via ${this.getPaymentMethodName(data.paymentMethod)}
    `.trim();
  }

  /**
   * Formats currency with thousand separators
   */
  static formatCurrency(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  /**
   * Gets full payment method name
   */
  static getPaymentMethodName(method) {
    const methods = {
      mtn: 'MTN Mobile Money',
      airtel: 'Airtel Money',
      visa: 'Visa Card',
      mastercard: 'Mastercard'
    };
    return methods[method] || method;
  }
}

export default ReceiptGenerator;