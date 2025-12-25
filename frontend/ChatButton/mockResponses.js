// ChatButton/mockResponses.js
const responses = {
  application: [
    'To apply for a school, go to the Schools tab, select your preferred school, and tap "Apply Now". You\'ll need to provide student details and upload required documents.',
    'You can track your application status in the Applications section. We\'ll notify you of any updates.',
    'Required documents typically include birth certificate, passport photo, and previous school records. Check the specific school requirements before applying.',
  ],
  payment: [
    'You can pay school fees using Mobile Money (MTN or Airtel) or by card. Go to the Payments section and select your payment method.',
    'Application fees are typically processed within 24 hours. If your payment is pending, please check your transaction status in the Payments tab.',
    'Having trouble with payment? Make sure you have sufficient funds and a stable internet connection. You can also contact your mobile money provider.',
  ],
  status: [
    'Application statuses include: Pending (under review), Approved (accepted), Rejected (not accepted), or Payment Required. Check the Applications tab for details.',
    'If your application is approved, you\'ll receive a notification with next steps for fee payment and enrollment.',
  ],
  verification: [
    'Account verification requires a valid phone number. We\'ll send you an OTP code to verify your account.',
    'If you didn\'t receive the verification code, check your SMS inbox or request a new code after 60 seconds.',
  ],
  error: [
    'If you\'re experiencing an error, please try closing and reopening the app. Make sure you have a stable internet connection.',
    'Upload errors usually occur due to file size or format issues. Ensure your documents are in PDF or JPG format and under 5MB.',
  ],
  general: [
    'I can help you with school applications, fee payments, application status, account verification, and troubleshooting. What do you need assistance with?',
    'APSCO connects students with schools across Uganda. You can browse schools, apply online, and pay fees all in one place.',
  ],
};

export const getAIResponse = (userMessage) => {
  const message = userMessage.toLowerCase();

  if (
    message.includes('apply') ||
    message.includes('application') ||
    message.includes('school')
  ) {
    return responses.application[
      Math.floor(Math.random() * responses.application.length)
    ];
  }

  if (
    message.includes('pay') ||
    message.includes('payment') ||
    message.includes('fee') ||
    message.includes('money')
  ) {
    return responses.payment[
      Math.floor(Math.random() * responses.payment.length)
    ];
  }

  if (message.includes('status') || message.includes('track')) {
    return responses.status[
      Math.floor(Math.random() * responses.status.length)
    ];
  }

  if (
    message.includes('verify') ||
    message.includes('verification') ||
    message.includes('otp') ||
    message.includes('code')
  ) {
    return responses.verification[
      Math.floor(Math.random() * responses.verification.length)
    ];
  }

  if (
    message.includes('error') ||
    message.includes('problem') ||
    message.includes('issue') ||
    message.includes('not working')
  ) {
    return responses.error[
      Math.floor(Math.random() * responses.error.length)
    ];
  }

  if (
    message.includes('hello') ||
    message.includes('hi') ||
    message.includes('hey')
  ) {
    return 'Hello! How can I assist you with APSCO today?';
  }

  if (message.includes('thank')) {
    return 'You\'re welcome! Feel free to ask if you need any more help.';
  }

  return responses.general[
    Math.floor(Math.random() * responses.general.length)
  ];
};