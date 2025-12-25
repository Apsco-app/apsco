import { auth } from '../src/config/firebase';

class PaymentProcessor {
  /**
   * Initiates payment via the FastAPI backend using Beyonic
   */
  static async initiatePayment(paymentData) {
    const { studentId, schoolId, amount, paymentMethod, phoneNumber } = paymentData;

    try {
      const user = auth.currentUser;
      if (!user) throw new Error("User not authenticated");
      
      const token = await user.getIdToken();
      
      // Use your local machine IP for testing on physical devices
      const API_BASE = "http://192.168.177.2:8000"; 

      const response = await fetch(`${API_BASE}/payments/initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          student_id: studentId,
          school_id: schoolId,
          amount: parseFloat(amount),
          phone_number: phoneNumber,
          network: paymentMethod
        })
      });

      const result = await response.json();

      if (response.ok) {
        return {
          status: 'success',
          transactionId: result.id, // Beyonic Collection Request ID
          timestamp: new Date().toISOString(),
          message: 'Check your phone for the PIN prompt to complete payment.'
        };
      } else {
        throw new Error(result.detail || 'Failed to initiate payment');
      }
    } catch (error) {
      console.error('Payment Error:', error);
      throw error;
    }
  }

  /**
   * Status check - retrieves the current status of a Beyonic request
   */
  static async verifyPaymentStatus(transactionId) {
    try {
      const user = auth.currentUser;
      const token = await user.getIdToken();
      
      const response = await fetch(`http://192.168.177.2:8000/payments/status/${transactionId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      return await response.json();
    } catch (error) {
      console.error('Status check error:', error);
      return { status: 'error' };
    }
  }
}

export default PaymentProcessor;