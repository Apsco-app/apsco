// ==============================
// File: LegalSupport.js
// ==============================

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Linking,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const LegalSupport = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const isDarkMode = false; // Placeholder for dark mode
  const section = route?.params?.section || 'help';

  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [activeTab, setActiveTab] = useState(section);

  const theme = {
    background: isDarkMode ? '#121212' : '#F5F7FA',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#2C3E50',
    subtext: isDarkMode ? '#B0B0B0' : '#7F8C8D',
    border: isDarkMode ? '#333333' : '#E0E6ED',
    primary: '#1E88E5',
  };

  const faqs = [
    {
      category: 'Payments',
      questions: [
        {
          q: 'How do I pay school fees through APSCO?',
          a: 'Navigate to the "Pay Fees" section, select your school, enter the amount, and choose your payment method (Mobile Money, Bank Card, or Bank Transfer). Follow the prompts to complete your payment securely.',
        },
        {
          q: 'What payment methods are accepted?',
          a: 'APSCO accepts Mobile Money (MTN, Airtel), Visa/Mastercard, and direct bank transfers. All transactions are encrypted and secure.',
        },
        {
          q: 'How long does payment confirmation take?',
          a: 'Mobile Money payments are confirmed instantly. Bank transfers may take 1-3 business days. You will receive a notification once your payment is confirmed.',
        },
        {
          q: 'Can I get a receipt for my payment?',
          a: 'Yes! After successful payment, you can download or email your receipt from the transaction history in the "Status" section.',
        },
      ],
    },
    {
      category: 'Applications',
      questions: [
        {
          q: 'How do I apply to a school?',
          a: 'Go to "Home" > "Browse Schools", select your desired school, and tap "Apply Now". Fill in the required information and submit your application.',
        },
        {
          q: 'Can I track my application status?',
          a: 'Yes! Visit the "Status" section to view all your applications and their current status (Pending, Under Review, Accepted, or Rejected).',
        },
        {
          q: 'What documents do I need to apply?',
          a: 'Required documents vary by school but typically include birth certificate, previous academic records, passport photos, and parent/guardian ID.',
        },
      ],
    },
    {
      category: 'Account',
      questions: [
        {
          q: 'How do I reset my password?',
          a: 'Tap "Forgot Password" on the login screen. Enter your registered email or phone number, and we will send you a reset link.',
        },
        {
          q: 'Can I change my account type?',
          a: 'Account types (Student, Parent, School Admin) are set during registration. To change your account type, please contact support at support@apsco.ug.',
        },
        {
          q: 'How do I enable biometric login?',
          a: 'Go to Settings > Security Settings, and toggle on "Biometric Login". Your device must support fingerprint or face recognition.',
        },
      ],
    },
    {
      category: 'Schools',
      questions: [
        {
          q: 'How do schools join APSCO?',
          a: 'Schools can register by visiting our website at www.apsco.ug and completing the school registration form. Our team will verify and activate the account within 48 hours.',
        },
        {
          q: 'How can I contact a school directly?',
          a: 'Each school profile includes contact information (phone, email, website). You can reach out directly using these details.',
        },
      ],
    },
  ];

  const helpSections = [
    {
      icon: '💳',
      title: 'Payment Help',
      description: 'Learn how to pay fees, view receipts, and manage transactions',
      items: [
        'How to make a payment',
        'Supported payment methods',
        'Understanding payment status',
        'Downloading receipts',
        'Refund policies',
      ],
    },
    {
      icon: '📝',
      title: 'Application Assistance',
      description: 'Get help with school applications and admissions',
      items: [
        'How to apply to schools',
        'Tracking application status',
        'Required documents',
        'Application deadlines',
        'Editing submitted applications',
      ],
    },
    {
      icon: '👤',
      title: 'Account Management',
      description: 'Manage your profile, security, and preferences',
      items: [
        'Updating profile information',
        'Changing password',
        'Enabling biometric login',
        'Managing notifications',
        'Account security tips',
      ],
    },
    {
      icon: '🏫',
      title: 'School Information',
      description: 'Browse schools, compare options, and find the right fit',
      items: [
        'Searching for schools',
        'Understanding school profiles',
        'Fee structures',
        'School contact information',
        'Visiting schools',
      ],
    },
  ];

  const handleContactSupport = () => {
    const email = 'support@apsco.ug';
    const subject = 'APSCO Support Request';
    const body = 'Hello APSCO Support Team,\n\nI need assistance with:\n\n[Describe your issue here]';
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Contact Support', `Please email us at ${email}`, [{ text: 'OK' }]);
      }
    });
  };

  const handleCallSupport = () => {
    const phoneNumber = 'tel:+256700000000';
    Linking.canOpenURL(phoneNumber).then((supported) => {
      if (supported) {
        Linking.openURL(phoneNumber);
      } else {
        Alert.alert('Call Support', 'Phone: +256 700 000 000', [{ text: 'OK' }]);
      }
    });
  };

  const FAQItem = ({ question, answer, isExpanded, onToggle }) => (
    <TouchableOpacity
      style={[styles.faqItem, { borderBottomColor: theme.border }]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.faqHeader}>
        <Text style={[styles.faqQuestion, { color: theme.text }]}>{question}</Text>
        <Text style={[styles.faqIcon, { color: theme.primary }]}>{isExpanded ? '−' : '+'}</Text>
      </View>
      {isExpanded && (
        <Text style={[styles.faqAnswer, { color: theme.subtext }]}>{answer}</Text>
      )}
    </TouchableOpacity>
  );

  const HelpSection = ({ section }) => (
    <View style={[styles.helpCard, { backgroundColor: theme.card }]}>
      <View style={styles.helpHeader}>
        <View style={[styles.helpIcon, { backgroundColor: theme.primary + '15' }]}>
          <Text style={styles.helpEmoji}>{section.icon}</Text>
        </View>
        <View style={styles.helpContent}>
          <Text style={[styles.helpTitle, { color: theme.text }]}>{section.title}</Text>
          <Text style={[styles.helpDescription, { color: theme.subtext }]}>{section.description}</Text>
        </View>
      </View>
      <View style={styles.helpItems}>
        {section.items.map((item, index) => (
          <Text key={index} style={[styles.helpItem, { color: theme.subtext }]}>
            • {item}
          </Text>
        ))}
      </View>
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'help':
        return (
          <View>
            <View style={[styles.introCard, { backgroundColor: theme.card }]}>
              <Text style={[styles.introTitle, { color: theme.text }]}>How can we help you?</Text>
              <Text style={[styles.introText, { color: theme.subtext }]}>
                Browse our help guides or contact support for personalized assistance
              </Text>
            </View>

            {helpSections.map((section, index) => (
              <HelpSection key={index} section={section} />
            ))}

            <View style={[styles.contactCard, { backgroundColor: theme.card }]}>
              <Text style={[styles.contactTitle, { color: theme.text }]}>Still need help?</Text>
              <Text style={[styles.contactText, { color: theme.subtext }]}>
                Our support team is available Monday - Friday, 8am - 6pm EAT
              </Text>
              <View style={styles.contactButtons}>
                <TouchableOpacity
                  style={[styles.contactButton, { backgroundColor: theme.primary }]}
                  onPress={handleContactSupport}
                  activeOpacity={0.8}
                >
                  <Text style={styles.contactButtonText}>📧 Email Support</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.contactButton, { backgroundColor: theme.primary }]}
                  onPress={handleCallSupport}
                  activeOpacity={0.8}
                >
                  <Text style={styles.contactButtonText}>📞 Call Support</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );

      case 'faqs':
        return (
          <View>
            <View style={[styles.introCard, { backgroundColor: theme.card }]}>
              <Text style={[styles.introTitle, { color: theme.text }]}>Frequently Asked Questions</Text>
              <Text style={[styles.introText, { color: theme.subtext }]}>
                Find quick answers to common questions about APSCO
              </Text>
            </View>

            {faqs.map((category, catIndex) => (
              <View key={catIndex} style={[styles.faqCategory, { backgroundColor: theme.card }]}>
                <Text style={[styles.categoryTitle, { color: theme.text }]}>{category.category}</Text>
                {category.questions.map((item, qIndex) => (
                  <FAQItem
                    key={qIndex}
                    question={item.q}
                    answer={item.a}
                    isExpanded={expandedFAQ === `${catIndex}-${qIndex}`}
                    onToggle={() => setExpandedFAQ(expandedFAQ === `${catIndex}-${qIndex}` ? null : `${catIndex}-${qIndex}`)}
                  />
                ))}
              </View>
            ))}
          </View>
        );

      case 'privacy':
        return (
          <View style={[styles.legalCard, { backgroundColor: theme.card }]}>
            <Text style={[styles.legalTitle, { color: theme.text }]}>Privacy Policy</Text>
            <Text style={[styles.legalDate, { color: theme.subtext }]}>Last Updated: January 2025</Text>
            
            <Text style={[styles.legalSection, { color: theme.text }]}>1. Information We Collect</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              We collect information you provide directly to us, including name, email address, phone number, school information, and payment details. We also collect usage data to improve our services.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>2. How We Use Your Information</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              Your information is used to process applications, facilitate payments, provide customer support, send important notifications, and improve our platform. We never sell your personal data.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>3. Data Security</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              We implement industry-standard security measures including encryption, secure servers, and regular security audits to protect your data. All payment information is processed through PCI-compliant payment gateways.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>4. Information Sharing</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              We only share your information with schools you apply to, payment processors for transactions, and service providers who help operate our platform. All third parties are bound by strict confidentiality agreements.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>5. Your Rights</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              You have the right to access, correct, or delete your personal information. You can also opt out of marketing communications at any time. Contact us at privacy@apsco.ug to exercise these rights.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>6. Contact Us</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              For questions about this Privacy Policy, please contact us at privacy@apsco.ug or call +256 700 000 000.
            </Text>
          </View>
        );

      case 'terms':
        return (
          <View style={[styles.legalCard, { backgroundColor: theme.card }]}>
            <Text style={[styles.legalTitle, { color: theme.text }]}>Terms & Conditions</Text>
            <Text style={[styles.legalDate, { color: theme.subtext }]}>Last Updated: January 2025</Text>
            
            <Text style={[styles.legalSection, { color: theme.text }]}>1. Acceptance of Terms</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              By accessing and using APSCO, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>2. User Accounts</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              You are responsible for maintaining the confidentiality of your account credentials. You must be at least 13 years old to create an account. Parents or guardians must create accounts for younger students.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>3. Payment Terms</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              All payments made through APSCO are subject to verification. Transaction fees may apply. Refunds are processed according to the school's refund policy. APSCO acts as a payment facilitator and is not responsible for school refund decisions.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>4. Application Process</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              Applications submitted through APSCO are sent directly to schools. APSCO does not make admission decisions. Schools retain full discretion over their admission processes.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>5. Prohibited Activities</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              Users may not: submit false information, engage in fraudulent activity, attempt to circumvent security measures, harass other users, or use the platform for any illegal purpose.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>6. Limitation of Liability</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              APSCO is provided "as is" without warranties. We are not liable for any indirect, incidental, or consequential damages arising from your use of our services.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>7. Changes to Terms</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              We reserve the right to modify these terms at any time. Continued use of APSCO after changes constitutes acceptance of the modified terms.
            </Text>

            <Text style={[styles.legalSection, { color: theme.text }]}>8. Contact Information</Text>
            <Text style={[styles.legalText, { color: theme.subtext }]}>
              For questions about these Terms, contact us at legal@apsco.ug or call +256 700 000 000.
            </Text>
          </View>
        );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.backText, { color: theme.primary }]}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Help & Legal</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={[styles.tabBar, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'help' && { borderBottomColor: theme.primary }]}
          onPress={() => setActiveTab('help')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, { color: activeTab === 'help' ? theme.primary : theme.subtext }]}>
            Help Center
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'faqs' && { borderBottomColor: theme.primary }]}
          onPress={() => setActiveTab('faqs')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, { color: activeTab === 'faqs' ? theme.primary : theme.subtext }]}>
            FAQs
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'privacy' && { borderBottomColor: theme.primary }]}
          onPress={() => setActiveTab('privacy')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, { color: activeTab === 'privacy' ? theme.primary : theme.subtext }]}>
            Privacy
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'terms' && { borderBottomColor: theme.primary }]}
          onPress={() => setActiveTab('terms')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, { color: activeTab === 'terms' ? theme.primary : theme.subtext }]}>
            Terms
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderContent()}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  backButton: {
    paddingRight: 8,
  },
  backText: {
    fontSize: 32,
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  introCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  introTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  introText: {
    fontSize: 14,
    lineHeight: 20,
  },
  helpCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  helpHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  helpIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  helpEmoji: {
    fontSize: 24,
  },
  helpContent: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  helpDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  helpItems: {
    gap: 8,
  },
  helpItem: {
    fontSize: 14,
    lineHeight: 20,
  },
  contactCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  contactButtons: {
    gap: 12,
  },
  contactButton: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  faqCategory: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  faqItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
    marginRight: 12,
  },
  faqIcon: {
    fontSize: 24,
    fontWeight: '300',
  },
  faqAnswer: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  legalCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  legalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  legalDate: {
    fontSize: 13,
    marginBottom: 24,
  },
  legalSection: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 12,
  },
  legalText: {
    fontSize: 14,
    lineHeight: 22,
  },
  bottomPadding: {
    height: 40,
  },
});

export default LegalSupport;