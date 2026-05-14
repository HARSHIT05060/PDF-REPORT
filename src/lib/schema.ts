import { z } from 'zod';

export const summaryRowSchema = z.object({
  id: z.string(),
  equipmentName: z.string().min(1, 'Equipment name is required'),
  vibrationReading: z.string().min(1, 'Reading is required'),
  status: z.enum(['NORMAL', 'ALERT', 'DANGER']),
  recommendation: z.string().min(1, 'Recommendation is required'),
});

export const detailedRowSchema = z.object({
  id: z.string(),
  equipmentName: z.string().min(1, 'Equipment name is required'),
  measurementPoint: z.string().min(1, 'Measurement point required'),
  velocity: z.string().min(1, 'Velocity required'),
  acceleration: z.string().min(1, 'Acceleration required'),
  bearingCondition: z.string().min(1, 'Condition required'),
  spectrumImage: z.string().optional(),
  observations: z.string().min(1, 'Observations required'),
  recommendations: z.string().min(1, 'Recommendations required'),
});

export const reportSchema = z.object({
  // Section A: Header
  mainTitle: z.string().min(1, 'Main title is required'),
  subTitle: z.string().min(1, 'Subtitle is required'),

  // Section B: Image
  coverImage: z.string().optional(),

  // Section C: Dates
  dateOfVisit: z.string().min(1, 'Date of visit is required'),
  dateOfReport: z.string().min(1, 'Date of report is required'),

  // Section D: Customer Contact Block
  customerName: z.string().min(1, 'Customer name is required'),
  plantArea: z.string().optional(),
  customerAddress1: z.string().min(1, 'Address Line 1 is required'),
  customerAddress2: z.string().optional(),
  customerCityPin: z.string().min(1, 'City/PIN is required'),

  // Section E: Service Company Block
  companyName: z.string().min(1, 'Company name is required'),
  companyAddress1: z.string().min(1, 'Address Line 1 is required'),
  companyAddress2: z.string().optional(),
  companyCityPin: z.string().min(1, 'City/PIN is required'),

  // Section F: Data Collector Block
  collectedByName: z.string().min(1, 'Collector name is required'),
  collectorEmail: z.string().email('Invalid email address'),
  collectorMobile: z.string().min(1, 'Mobile number is required'),

  // Section H: Site Information Table
  siteCustomer: z.string().min(1, 'Site customer name is required'),
  siteAddress1: z.string().min(1, 'Site Address Line 1 is required'),
  siteAddress2: z.string().optional(),
  siteCityPin: z.string().min(1, 'Site City/PIN is required'),
  contactPerson: z.string().min(1, 'Contact person is required'),
  contactPhone: z.string().min(1, 'Contact phone is required'),
  contactEmail: z.string().email('Invalid email address'),

  // Section J: Vibration Analyst Block
  analystCertLabel: z.string().min(1, 'Certification label is required'),
  analyst1Name: z.string().min(1, 'Analyst 1 name is required'),
  analyst1Phone: z.string().min(1, 'Analyst 1 phone is required'),
  analyst2Name: z.string().optional(),
  analyst2Phone: z.string().optional(),
  analystEmail: z.string().email('Invalid email address'),
  analystWebsite: z.string().optional(),

  // Section K: Sensor Information Block
  sensorType: z.string().min(1, 'Sensor type is required'),
  sensorSensitivity: z.number().min(1, 'Sensitivity must be positive'),
  sensorSerialNumber: z.string().min(1, 'Serial number is required'),
  sensorNotes: z.string().optional(),

  // Standards Section
  standardsContent: z.string().optional(),

  // Summary Report Rows
  summaryRows: z.array(summaryRowSchema),

  // Detailed Report Rows
  detailedRows: z.array(detailedRowSchema),
});

export type ReportData = z.infer<typeof reportSchema>;
export type SummaryRow = z.infer<typeof summaryRowSchema>;
export type DetailedRow = z.infer<typeof detailedRowSchema>;

const { z: _z } = { z }; // keep lint happy
