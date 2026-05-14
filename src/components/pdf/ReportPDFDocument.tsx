import React from 'react';
import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
} from '@react-pdf/renderer';
import { ReportData } from '../../lib/schema';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  // Top Header Line Decorator
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: '#2563EB',
  },
  // Running Header / Footer
  runningHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 8,
    marginBottom: 20,
  },
  runningHeaderText: {
    fontSize: 8,
    color: '#64748B',
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
  },
  runningFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 10,
    marginTop: 'auto',
  },
  runningFooterText: {
    fontSize: 8,
    color: '#94A3B8',
    fontFamily: 'Helvetica-Bold',
  },

  // Premium Highlights Block wrappers
  amberHighlightLg: {
    alignSelf: 'center',
    backgroundColor: '#FDE68A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  amberHighlightMd: {
    alignSelf: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  badgeTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    marginBottom: 6,
    marginTop: 12,
  },
  badgeTagText: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#1D4ED8',
    textTransform: 'uppercase',
  },
  titleLg: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    textAlign: 'center',
  },
  titleMd: {
    fontSize: 13,
    fontFamily: 'Helvetica-Bold',
    color: '#1E293B',
    textAlign: 'center',
  },

  // Cover Image Container
  coverImageContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  coverImage: {
    width: 440,
    maxHeight: 220,
    objectFit: 'contain',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 4,
    backgroundColor: '#F8FAFC',
  },
  coverImagePlaceholder: {
    width: 440,
    height: 160,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Modernized Grid Tables
  gridTable: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 15,
  },
  gridRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    alignItems: 'center',
  },
  gridRowLast: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridHeaderCell: {
    backgroundColor: '#F8FAFC',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
    justifyContent: 'center',
  },
  gridHeaderCellCenter: {
    backgroundColor: '#F8FAFC',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridDataCell: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  gridDataCellCenter: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridHeaderLabel: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: '#475569',
    textTransform: 'uppercase',
  },
  gridHeaderLabelCenter: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: '#475569',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  gridTextValBold: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    color: '#0F172A',
  },
  gridTextValAccent: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    color: '#2563EB',
  },
  gridTextValNormal: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#334155',
  },

  // Sub-Footer cards
  footerCard: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    borderRadius: 8,
    padding: 12,
    marginTop: 15,
  },
  footerColBlock: {
    width: '50%',
    paddingHorizontal: 10,
  },
});

interface ReportPDFDocumentProps {
  data: ReportData;
}

export const ReportPDFDocument: React.FC<ReportPDFDocumentProps> = ({ data }) => {
  const displayTotal = 2;

  const formatDate = (dateStr?: string, defaultStr = '24.04.2026') => {
    if (!dateStr) return defaultStr;
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) return `${parts[2]}.${parts[1]}.${parts[0]}`;
      return dateStr;
    } catch {
      return defaultStr;
    }
  };

  const renderRunningFooter = (pageNum: number) => (
    <View style={styles.runningFooter}>
      <Text style={styles.runningFooterText}>CONFIDENTIAL DOCUMENT PROTOCOL</Text>
      <Text style={styles.runningFooterText}>
        Sheet {pageNum} of {displayTotal}
      </Text>
    </View>
  );

  return (
    <Document title={`${data.customerName || 'Client'}_Report`}>
      {/* Page 1: Cover Page Output */}
      <Page size="LETTER" style={styles.page}>
        <View style={styles.topBar} />
        
        <View style={{ paddingTop: 15 }}>
          {/* Titles with Premium Highlight Enclosures */}
          <View style={styles.amberHighlightLg}>
            <Text style={styles.titleLg}>
              {data.mainTitle || 'Predictive Maintenance Report'}
            </Text>
          </View>
          <View style={styles.amberHighlightMd}>
            <Text style={styles.titleMd}>
              {data.subTitle || 'Vibration Analysis Diagnostic Studies'}
            </Text>
          </View>
        </View>

        {/* Table 1: Customer Metadata Matrix */}
        <View style={{ ...styles.gridTable, marginTop: 15 }}>
          <View style={styles.gridRow}>
            <View style={{ ...styles.gridHeaderCell, width: '40%' }}>
              <Text style={styles.gridHeaderLabel}>Customer Name</Text>
            </View>
            <View style={{ ...styles.gridDataCell, width: '60%' }}>
              <Text style={styles.gridTextValBold}>
                {data.customerName || 'M/S. Supreme Nonwoven Ind Pvt Ltd'}
              </Text>
            </View>
          </View>

          <View style={styles.gridRow}>
            <View style={{ ...styles.gridHeaderCell, width: '40%' }}>
              <Text style={styles.gridHeaderLabel}>Plant / Area Designation</Text>
            </View>
            <View style={{ ...styles.gridDataCell, width: '60%' }}>
              <Text style={styles.gridTextValAccent}>
                {data.plantArea || 'BHILAD PLANT'}
              </Text>
            </View>
          </View>

          <View style={styles.gridRow}>
            <View style={{ ...styles.gridHeaderCell, width: '40%' }}>
              <Text style={styles.gridHeaderLabel}>Date of Field Visit</Text>
            </View>
            <View style={{ ...styles.gridDataCell, width: '60%' }}>
              <Text style={styles.gridTextValNormal}>
                {formatDate(data.dateOfVisit, '24.04.2026')}
              </Text>
            </View>
          </View>

          <View style={styles.gridRowLast}>
            <View style={{ ...styles.gridHeaderCell, width: '40%' }}>
              <Text style={styles.gridHeaderLabel}>Date of Report Synthesis</Text>
            </View>
            <View style={{ ...styles.gridDataCell, width: '60%' }}>
              <Text style={styles.gridTextValNormal}>
                {formatDate(data.dateOfReport, '25.04.2026')}
              </Text>
            </View>
          </View>
        </View>

        {/* Cover Image Block */}
        <View style={styles.coverImageContainer}>
          {data.coverImage ? (
            <Image src={data.coverImage} style={styles.coverImage} />
          ) : (
            <View style={styles.coverImagePlaceholder}>
              <Text style={{ fontSize: 9, color: '#94A3B8', fontStyle: 'italic' }}>
                [ Premium Cover Asset / Area Overview Render Target ]
              </Text>
            </View>
          )}
        </View>

        {/* Table 2: Dual Contact Matrix */}
        <View style={styles.gridTable}>
          <View style={{ ...styles.gridRow, backgroundColor: '#F8FAFC' }}>
            <View style={{ width: '50%', paddingVertical: 6, borderRightWidth: 1, borderRightColor: '#E2E8F0', alignItems: 'center' }}>
              <Text style={styles.gridHeaderLabelCenter}>Authorized Customer Anchor</Text>
            </View>
            <View style={{ width: '50%', paddingVertical: 6, alignItems: 'center' }}>
              <Text style={styles.gridHeaderLabelCenter}>Diagnostic Engineering Body</Text>
            </View>
          </View>

          <View style={styles.gridRowLast}>
            <View style={{ width: '50%', padding: 12, borderRightWidth: 1, borderRightColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ ...styles.gridTextValBold, marginBottom: 4, textAlign: 'center' }}>
                {data.customerName || 'M/S. Supreme Nonwoven Ind Pvt Ltd'}
              </Text>
              <Text style={{ fontSize: 9, color: '#64748B', textAlign: 'center', lineHeight: 1.4 }}>
                {[
                  data.customerAddress1 || 'Plot no. 17,18, 22 to 45',
                  data.customerAddress2 || 'Survey no. 46/2, NH 48,Bhilad',
                  data.customerCityPin || 'Valsad- 396195',
                ]
                  .filter(Boolean)
                  .join(', ')}
              </Text>
            </View>

            <View style={{ width: '50%', padding: 12, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ ...styles.gridTextValAccent, marginBottom: 4, textAlign: 'center' }}>
                {data.companyName || 'M/S. Utility Group'}
              </Text>
              <Text style={{ fontSize: 9, color: '#64748B', textAlign: 'center', lineHeight: 1.4 }}>
                {[
                  data.companyAddress1 || '206, Hakimji Business Centre Opposite Ashopalav Hotel',
                  data.companyAddress2 || 'GIDC Vapi',
                  data.companyCityPin || 'Pin - 396195, Gujarat',
                ]
                  .filter(Boolean)
                  .join(', ')}
              </Text>
            </View>
          </View>
        </View>

        {/* Data Collector Footnote Card */}
        <View style={{ ...styles.footerCard, alignItems: 'center', marginTop: 10 }}>
          <Text style={{ fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#94A3B8', textTransform: 'uppercase', marginBottom: 2 }}>
            Field Assessment Conductor
          </Text>
          <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 11, color: '#0F172A', marginBottom: 4 }}>
            {data.collectedByName || 'Babu Paikaray'}
          </Text>
          <Text style={{ fontSize: 9, color: '#475569' }}>
            <Text style={{ fontFamily: 'Helvetica-Bold' }}>Email: </Text>
            {data.collectorEmail || 'services@utilitygroup.co.in'}   •   
            <Text style={{ fontFamily: 'Helvetica-Bold' }}> Mobile: </Text>
            {data.collectorMobile || '+9196646 56171'}
          </Text>
        </View>

        {renderRunningFooter(1)}
      </Page>

      {/* Page 2: Site Information Sheet Output */}
      <Page size="LETTER" style={styles.page}>
        <View style={styles.topBar} />

        <View style={{ flex: 1, paddingTop: 10 }}>
          {/* Title Header */}
          <View style={styles.amberHighlightLg}>
            <Text style={styles.titleLg}>Vibration Analysis Site Information</Text>
          </View>

          {/* Table 1: Parameter mappings */}
          <View style={{ ...styles.gridTable, marginTop: 15 }}>
            <View style={styles.gridRow}>
              <View style={{ ...styles.gridHeaderCell, width: '30%' }}>
                <Text style={styles.gridHeaderLabel}>Customer Anchor</Text>
              </View>
              <View style={{ ...styles.gridDataCell, width: '70%' }}>
                <Text style={styles.gridTextValBold}>
                  {data.siteCustomer || 'M/S. Supreme Nonwoven Ind Pvt Ltd'}
                </Text>
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={{ ...styles.gridHeaderCell, width: '30%' }}>
                <Text style={styles.gridHeaderLabel}>Address Location</Text>
              </View>
              <View style={{ ...styles.gridDataCell, width: '70%' }}>
                <Text style={styles.gridTextValNormal}>
                  {[data.siteAddress1, data.siteAddress2, data.siteCityPin]
                    .filter(Boolean)
                    .join(', ') ||
                    'Plot no. 17,18, 22 to 45, Survey no. 46/2, NH 48,Bhilad, Valsad- 396195'}
                </Text>
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={{ ...styles.gridHeaderCell, width: '30%' }}>
                <Text style={styles.gridHeaderLabel}>Contact Authority</Text>
              </View>
              <View style={{ ...styles.gridDataCell, width: '70%' }}>
                <Text style={styles.gridTextValBold}>
                  {data.contactPerson || 'Mr. Mahendra Dhodi'}
                </Text>
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={{ ...styles.gridHeaderCell, width: '30%' }}>
                <Text style={styles.gridHeaderLabel}>Direct Phone</Text>
              </View>
              <View style={{ ...styles.gridDataCell, width: '70%' }}>
                <Text style={styles.gridTextValNormal}>
                  {data.contactPhone || '+91 9909963022'}
                </Text>
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={{ ...styles.gridHeaderCell, width: '30%' }}>
                <Text style={styles.gridHeaderLabel}>Electronic Mail</Text>
              </View>
              <View style={{ ...styles.gridDataCell, width: '70%' }}>
                <Text style={styles.gridTextValAccent}>
                  {data.contactEmail || 'mahendra.dhodi@supremegroup.co.in'}
                </Text>
              </View>
            </View>

            <View style={styles.gridRowLast}>
              <View style={{ ...styles.gridHeaderCell, width: '30%' }}>
                <Text style={styles.gridHeaderLabel}>Date Of Visit</Text>
              </View>
              <View style={{ ...styles.gridDataCell, width: '70%' }}>
                <Text style={styles.gridTextValBold}>
                  {formatDate(data.dateOfVisit, '24.04.2026')}
                </Text>
              </View>
            </View>
          </View>

          {/* Outline Structure Header */}
          <View style={{ ...styles.amberHighlightMd, marginTop: 10 }}>
            <Text style={styles.titleMd}>Document Structure Outline</Text>
          </View>

          {/* Table 2: Index Matrix Optimized */}
          <View style={styles.gridTable}>
            <View style={{ ...styles.gridRow, backgroundColor: '#F8FAFC' }}>
              <View style={{ width: '15%', paddingVertical: 6, borderRightWidth: 1, borderRightColor: '#E2E8F0', alignItems: 'center' }}>
                <Text style={styles.gridHeaderLabelCenter}>Sr No.</Text>
              </View>
              <View style={{ width: '65%', paddingVertical: 6, paddingHorizontal: 10, borderRightWidth: 1, borderRightColor: '#E2E8F0', justifyContent: 'center' }}>
                <Text style={styles.gridHeaderLabel}>Section Description</Text>
              </View>
              <View style={{ width: '20%', paddingVertical: 6, alignItems: 'center' }}>
                <Text style={styles.gridHeaderLabelCenter}>Sheet</Text>
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={{ width: '15%', paddingVertical: 8, borderRightWidth: 1, borderRightColor: '#E2E8F0', alignItems: 'center' }}>
                <Text style={{ fontSize: 10, color: '#64748B', fontFamily: 'Helvetica-Bold' }}>I.</Text>
              </View>
              <View style={{ width: '65%', paddingVertical: 8, paddingHorizontal: 10, borderRightWidth: 1, borderRightColor: '#E2E8F0', justifyContent: 'center' }}>
                <Text style={styles.gridTextValBold}>Primary Document Profile & Executive Overview</Text>
              </View>
              <View style={{ width: '20%', paddingVertical: 8, alignItems: 'center' }}>
                <Text style={styles.gridTextValAccent}>Sheet 01</Text>
              </View>
            </View>

            <View style={styles.gridRowLast}>
              <View style={{ width: '15%', paddingVertical: 8, borderRightWidth: 1, borderRightColor: '#E2E8F0', alignItems: 'center' }}>
                <Text style={{ fontSize: 10, color: '#64748B', fontFamily: 'Helvetica-Bold' }}>II.</Text>
              </View>
              <View style={{ width: '65%', paddingVertical: 8, paddingHorizontal: 10, borderRightWidth: 1, borderRightColor: '#E2E8F0', justifyContent: 'center' }}>
                <Text style={styles.gridTextValBold}>Site Parameters & Core Telemetry Protocols</Text>
              </View>
              <View style={{ width: '20%', paddingVertical: 8, alignItems: 'center' }}>
                <Text style={styles.gridTextValAccent}>Sheet 02</Text>
              </View>
            </View>
          </View>

          {/* Sub-Panel Footnote Layouts */}
          <View style={{ flexDirection: 'row', marginTop: 10, justifyContent: 'space-between' }}>
            {/* Left Box: Analyst Info */}
            <View style={{ width: '48%', backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, padding: 10 }}>
              <View style={{ ...styles.badgeTag, marginTop: 0 }}>
                <Text style={styles.badgeTagText}>Vibration Analyst Body</Text>
              </View>
              <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9, color: '#0F172A', marginTop: 4, marginBottom: 6 }}>
                {data.analystCertLabel || 'CATEGORY II - VIBRATION INSTITUTE USA'}
              </Text>
              <Text style={{ fontSize: 9, color: '#334155', marginBottom: 2 }}>
                <Text style={{ fontFamily: 'Helvetica-Bold' }}>{data.analyst1Name || 'Pawan Gupta'}</Text> • {data.analyst1Phone || '+91 9033174194'}
              </Text>
              {data.analyst2Name ? (
                <Text style={{ fontSize: 9, color: '#334155', marginBottom: 4 }}>
                  <Text style={{ fontFamily: 'Helvetica-Bold' }}>{data.analyst2Name}</Text> • {data.analyst2Phone || '+91 7904549064'}
                </Text>
              ) : null}
              <View style={{ height: 1, backgroundColor: '#E2E8F0', marginVertical: 4 }} />
              <Text style={{ fontSize: 8, color: '#64748B' }}>
                Email: {data.analystEmail || 'services@utilitygroup.co.in'}
              </Text>
            </View>

            {/* Right Box: Sensor Info */}
            <View style={{ width: '48%', backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, padding: 10 }}>
              <View style={{ ...styles.badgeTag, marginTop: 0, backgroundColor: '#FEF3C7', borderColor: '#FDE68A' }}>
                <Text style={{ ...styles.badgeTagText, color: '#B45309' }}>Telemetry Hardware</Text>
              </View>
              <Text style={{ fontSize: 8, color: '#475569', lineHeight: 1.3, marginTop: 4, marginBottom: 6 }}>
                {data.sensorNotes || 'Standard calibrated transducers configured to sample raw multi-axis vibration domains.'}
              </Text>
              <View style={{ height: 1, backgroundColor: '#E2E8F0', marginBottom: 4 }} />
              <Text style={{ fontSize: 9, color: '#0F172A', marginBottom: 2 }}>
                <Text style={{ color: '#64748B' }}>Type: </Text>
                <Text style={{ fontFamily: 'Helvetica-Bold' }}>{data.sensorType || 'Accelerometer'}</Text> ({data.sensorSensitivity || 100} mV/g)
              </Text>
              <Text style={{ fontSize: 9, color: '#0F172A' }}>
                <Text style={{ color: '#64748B' }}>S/N: </Text>
                <Text style={{ fontFamily: 'Helvetica-Bold' }}>{data.sensorSerialNumber || '25291564'}</Text>
              </Text>
            </View>
          </View>
        </View>

        {renderRunningFooter(2)}
      </Page>
    </Document>
  );
};
