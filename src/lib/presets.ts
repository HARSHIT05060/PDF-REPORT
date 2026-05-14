import { ReportData } from './schema';

export const defaultPreset: ReportData = {
  // Section A: Header
  mainTitle: 'Predictive Maintenance Report',
  subTitle: 'Vibration Analysis Diagnostic Studies',

  // Section B: Image placeholder (high quality industrial cover illustration or generic equipment)
  coverImage: '',

  // Section C: Dates
  dateOfVisit: '2026-04-24',
  dateOfReport: '2026-04-25',

  // Section D: Customer Contact Block
  customerName: 'M/S. Supreme Nonwoven Ind Pvt Ltd',
  plantArea: 'BHILAD PLANT',
  customerAddress1: 'Plot no. 17, 18, 22 to 45',
  customerAddress2: 'Survey no. 46/2, NH 48, Bhilad',
  customerCityPin: 'Valsad - 396195',

  // Section E: Service Company Block
  companyName: 'M/S. Utility Group',
  companyAddress1: '206, Hakimji Business Centre',
  companyAddress2: 'Opposite Ashopalav Hotel, GIDC Vapi',
  companyCityPin: 'Pin - 396195, Gujarat',

  // Section F: Data Collector Block
  collectedByName: 'Babu Paikaray',
  collectorEmail: 'services@utilitygroup.co.in',
  collectorMobile: '+91 96646 56171',

  // Section H: Site Information Table
  siteCustomer: 'M/S. Supreme Nonwoven Ind Pvt Ltd',
  siteAddress1: 'Plot no. 17, 18, 22 to 45',
  siteAddress2: 'Survey no. 46/2, NH 48, Bhilad',
  siteCityPin: 'Valsad - 396195',
  contactPerson: 'Mr. Mahendra Dhodi',
  contactPhone: '+91 9909963022',
  contactEmail: 'mahendra.dhodi@supremegroup.co.in',

  // Section J: Vibration Analyst Block
  analystCertLabel: 'CATEGORY II - VIBRATION INSTITUTE USA',
  analyst1Name: 'Pawan Gupta',
  analyst1Phone: '+91 9033174194',
  analyst2Name: 'Babu Paikaray',
  analyst2Phone: '+91 7904549064',
  analystEmail: 'services@utilitygroup.co.in',
  analystWebsite: 'www.utilitygroup.co.in',

  // Section K: Sensor Information Block
  sensorType: 'Accelerometer',
  sensorSensitivity: 100,
  sensorSerialNumber: '25291564',
  sensorNotes: 'The following sensor were used to carry out the Vibration data collection.',

  // Standards Section
  standardsContent: `ISO 10816 / ISO 20816 Vibration Severity Standards Reference:
• Class I (Small machines < 15 kW): Good < 0.71 mm/s, Satisfactory < 1.8 mm/s
• Class II (Medium machines 15-75 kW): Good < 1.12 mm/s, Satisfactory < 2.8 mm/s
• Class III (Large rigid foundations): Good < 1.8 mm/s, Satisfactory < 4.5 mm/s
• Class IV (Large soft foundations): Good < 2.8 mm/s, Satisfactory < 7.1 mm/s

Data analysis is conducted using high-resolution FFT spectrum analysis focusing on sub-synchronous, synchronous, and non-harmonic excitation frequency bands.`,

  // Summary Report Rows
  summaryRows: [
    {
      id: '1',
      equipmentName: 'Carding Machine Blower - Line 1',
      vibrationReading: '4.2 mm/s RMS',
      status: 'ALERT',
      recommendation: 'Check drive belt tension and verify pulley axial alignment.',
    },
    {
      id: '2',
      equipmentName: 'Main Exhaust Fan M-402',
      vibrationReading: '1.8 mm/s RMS',
      status: 'NORMAL',
      recommendation: 'Continue regular condition monitoring.',
    },
    {
      id: '3',
      equipmentName: 'Chilled Water Pump P-05A',
      vibrationReading: '8.4 mm/s RMS',
      status: 'DANGER',
      recommendation: 'Immediate action required. High unbalance detected at 1X RPM. Re-balance impeller.',
    },
  ],

  // Detailed Report Rows
  detailedRows: [
    {
      id: '1',
      equipmentName: 'Carding Machine Blower - Line 1',
      measurementPoint: 'Motor Non-Drive End (H, V, A)',
      velocity: '4.2 mm/s',
      acceleration: '1.2 g',
      bearingCondition: 'Fair / Elevated High Frequency Noise',
      spectrumImage: '',
      observations: 'Spectrum indicates dominant peak at 2X line frequency alongside minor sidebands around gear mesh frequency. Motor framework exhibits mild structural resonance.',
      recommendations: '1. Inspect internal base anchor bolts for looseness.\n2. Re-grease bearing DE with multi-purpose lithium complex grease.\n3. Schedule laser alignment verification during upcoming scheduled shutdown.',
    },
    {
      id: '2',
      equipmentName: 'Chilled Water Pump P-05A',
      measurementPoint: 'Pump Outboard Bearing (Radial)',
      velocity: '8.4 mm/s',
      acceleration: '2.8 g',
      bearingCondition: 'Critical Wear / Looseness Phase',
      spectrumImage: '',
      observations: 'Highly dominant synchronous excitation at 1X RPM accompanied by strong harmonics at 2X and 3X. Sub-synchronous floor baseline significantly elevated.',
      recommendations: '1. Dismantle pump housing to check for severe impeller erosion or mechanical binding.\n2. Replace both inboard and outboard deep groove ball bearings.\n3. Verify structural rigidity of secondary baseplate mounting frame.',
    },
  ],
};

export const emptyPreset: ReportData = {
  mainTitle: '',
  subTitle: '',
  coverImage: '',
  dateOfVisit: '',
  dateOfReport: '',
  customerName: '',
  plantArea: '',
  customerAddress1: '',
  customerAddress2: '',
  customerCityPin: '',
  companyName: '',
  companyAddress1: '',
  companyAddress2: '',
  companyCityPin: '',
  collectedByName: '',
  collectorEmail: '',
  collectorMobile: '',
  siteCustomer: '',
  siteAddress1: '',
  siteAddress2: '',
  siteCityPin: '',
  contactPerson: '',
  contactPhone: '',
  contactEmail: '',
  analystCertLabel: '',
  analyst1Name: '',
  analyst1Phone: '',
  analyst2Name: '',
  analyst2Phone: '',
  analystEmail: '',
  analystWebsite: '',
  sensorType: 'Accelerometer',
  sensorSensitivity: 100,
  sensorSerialNumber: '',
  sensorNotes: '',
  standardsContent: '',
  summaryRows: [],
  detailedRows: [],
};
