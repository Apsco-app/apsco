// Status2/statusMockData.js

export const mockApplicants = [
  {
    id: 'APP001',
    studentName: 'Nakato Sarah',
    classApplied: 'Senior One',
    applicationStatus: 'pending',
    applicationDate: '2024-12-15',
    guardianName: 'Mr. David Nakato',
    guardianPhone: '+256 700 123 456',
    guardianEmail: 'david.nakato@email.com',
    studentAge: 13,
    previousSchool: 'Kampala Primary School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'Primary Leaving Certificate', type: 'pdf', uploaded: true },
      { id: 'doc3', name: 'Immunization Card', type: 'pdf', uploaded: true },
      { id: 'doc4', name: 'Passport Photo', type: 'image', uploaded: true }
    ],
    admissionLetter: null
  },
  {
    id: 'APP002',
    studentName: 'Okello James',
    classApplied: 'Senior Two',
    applicationStatus: 'accepted',
    applicationDate: '2024-12-14',
    guardianName: 'Mrs. Grace Okello',
    guardianPhone: '+256 700 234 567',
    guardianEmail: 'grace.okello@email.com',
    studentAge: 14,
    previousSchool: 'Entebbe Secondary School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'Transfer Letter', type: 'pdf', uploaded: true },
      { id: 'doc3', name: 'Report Card', type: 'pdf', uploaded: true },
      { id: 'doc4', name: 'Passport Photo', type: 'image', uploaded: true }
    ],
    admissionLetter: null
  },
  {
    id: 'APP003',
    studentName: 'Namubiru Faith',
    classApplied: 'Senior One',
    applicationStatus: 'rejected',
    applicationDate: '2024-12-13',
    guardianName: 'Mr. Peter Namubiru',
    guardianPhone: '+256 700 345 678',
    guardianEmail: 'peter.namubiru@email.com',
    studentAge: 13,
    previousSchool: 'Jinja Primary School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'Primary Leaving Certificate', type: 'pdf', uploaded: false },
      { id: 'doc3', name: 'Immunization Card', type: 'pdf', uploaded: true }
    ],
    rejectionReason: 'Incomplete documentation',
    admissionLetter: null
  },
  {
    id: 'APP004',
    studentName: 'Mugisha Denis',
    classApplied: 'Senior Three',
    applicationStatus: 'pending',
    applicationDate: '2024-12-12',
    guardianName: 'Mrs. Joan Mugisha',
    guardianPhone: '+256 700 456 789',
    guardianEmail: 'joan.mugisha@email.com',
    studentAge: 15,
    previousSchool: 'Mbarara High School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'UCE Certificate', type: 'pdf', uploaded: true },
      { id: 'doc3', name: 'Recommendation Letter', type: 'pdf', uploaded: true },
      { id: 'doc4', name: 'Passport Photo', type: 'image', uploaded: true }
    ],
    admissionLetter: null
  },
  {
    id: 'APP005',
    studentName: 'Auma Patricia',
    classApplied: 'Senior One',
    applicationStatus: 'accepted',
    applicationDate: '2024-12-11',
    guardianName: 'Mr. John Auma',
    guardianPhone: '+256 700 567 890',
    guardianEmail: 'john.auma@email.com',
    studentAge: 13,
    previousSchool: 'Gulu Primary School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'Primary Leaving Certificate', type: 'pdf', uploaded: true },
      { id: 'doc3', name: 'Immunization Card', type: 'pdf', uploaded: true },
      { id: 'doc4', name: 'Passport Photo', type: 'image', uploaded: true }
    ],
    admissionLetter: { name: 'Admission_Letter_APP005.pdf', uploadedDate: '2024-12-16' }
  },
  {
    id: 'APP006',
    studentName: 'Kato Michael',
    classApplied: 'Senior Two',
    applicationStatus: 'pending',
    applicationDate: '2024-12-10',
    guardianName: 'Mrs. Sarah Kato',
    guardianPhone: '+256 700 678 901',
    guardianEmail: 'sarah.kato@email.com',
    studentAge: 14,
    previousSchool: 'Masaka Secondary School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'Transfer Letter', type: 'pdf', uploaded: true },
      { id: 'doc3', name: 'Report Card', type: 'pdf', uploaded: true }
    ],
    admissionLetter: null
  },
  {
    id: 'APP007',
    studentName: 'Nabirye Rebecca',
    classApplied: 'Senior Four',
    applicationStatus: 'rejected',
    applicationDate: '2024-12-09',
    guardianName: 'Mr. Robert Nabirye',
    guardianPhone: '+256 700 789 012',
    guardianEmail: 'robert.nabirye@email.com',
    studentAge: 16,
    previousSchool: 'Mbale Secondary School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'UCE Certificate', type: 'pdf', uploaded: true }
    ],
    rejectionReason: 'Class capacity reached',
    admissionLetter: null
  },
  {
    id: 'APP008',
    studentName: 'Ssemakula Ronald',
    classApplied: 'Senior One',
    applicationStatus: 'accepted',
    applicationDate: '2024-12-08',
    guardianName: 'Mrs. Mary Ssemakula',
    guardianPhone: '+256 700 890 123',
    guardianEmail: 'mary.ssemakula@email.com',
    studentAge: 13,
    previousSchool: 'Wakiso Primary School',
    documents: [
      { id: 'doc1', name: 'Birth Certificate', type: 'pdf', uploaded: true },
      { id: 'doc2', name: 'Primary Leaving Certificate', type: 'pdf', uploaded: true },
      { id: 'doc3', name: 'Immunization Card', type: 'pdf', uploaded: true },
      { id: 'doc4', name: 'Passport Photo', type: 'image', uploaded: true }
    ],
    admissionLetter: null
  }
];

export const getApplicantsByStatus = (status) => {
  return mockApplicants.filter(app => app.applicationStatus === status);
};

export const getApplicantById = (id) => {
  return mockApplicants.find(app => app.id === id);
};

export const updateApplicantStatus = (id, newStatus) => {
  // Backend API call would go here
  // PUT /api/applications/${id}/status
  console.log(`Updating applicant ${id} to status: ${newStatus}`);
  return Promise.resolve({ success: true });
};

export const uploadAdmissionLetter = (applicantId, file) => {
  // Backend API call would go here
  // POST /api/applications/${applicantId}/admission-letter
  console.log(`Uploading admission letter for applicant ${applicantId}:`, file);
  return Promise.resolve({ success: true, fileUrl: 'https://storage.example.com/admission-letters/...' });
};