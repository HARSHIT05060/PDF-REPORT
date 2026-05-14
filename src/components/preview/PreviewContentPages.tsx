import React from 'react';
import { ReportData } from '../../lib/schema';
import { PageBreak } from './PageBreak';

interface PreviewContentPagesProps {
  data: ReportData;
  totalPages: number;
}

export const PreviewContentPages: React.FC<PreviewContentPagesProps> = ({
  data,
  totalPages,
}) => {
  const hasStandards = !!data.standardsContent;
  const standardsStart = 3;
  const standardsPages = hasStandards ? 2 : 0;
  const summaryStart = standardsStart + standardsPages;
  const detailedStart = summaryStart + 1;

  const renderHeader = (title: string) => (
    <div className="pb-3 border-b border-gray-300 flex items-center justify-between text-[10px] font-sans text-gray-500 uppercase tracking-wider shrink-0">
      <span>{title}</span>
      <span>{data.customerName || 'Supreme Nonwoven'}</span>
    </div>
  );

  const renderFooter = (pageNum: number) => (
    <div className="pt-3 border-t border-gray-300 flex justify-between items-center text-[10px] font-sans text-gray-400 shrink-0 mt-auto">
      <span>ISO Diagnostic Protocols</span>
      <span>
        Page {pageNum} of {totalPages}
      </span>
    </div>
  );

  return (
    <div className="space-y-0">
      {/* Standards Pages Block */}
      {hasStandards && (
        <>
          {/* Standards Page Part 1 */}
          <PageBreak pageNumber={standardsStart} />
          <div className="w-full bg-white text-black p-10 min-h-[792px] flex flex-col justify-between relative shadow-paper box-border font-serif select-text transition-all">
            {renderHeader('Vibration Diagnostic Standards (Part I)')}
            <div className="py-6 flex-1 space-y-4">
              <h2 className="text-lg font-title font-bold text-gray-900 border-b border-gray-200 pb-2">
                ISO 10816 / ISO 20816 Diagnostic Thresholds
              </h2>
              <div className="bg-white p-4 border border-gray-300 rounded font-sans text-xs whitespace-pre-wrap leading-relaxed text-gray-800">
                {data.standardsContent}
              </div>
            </div>
            {renderFooter(standardsStart)}
          </div>

          {/* Standards Page Part 2 */}
          <PageBreak pageNumber={standardsStart + 1} />
          <div className="w-full bg-white text-black p-10 min-h-[792px] flex flex-col justify-between relative shadow-paper box-border font-serif select-text transition-all">
            {renderHeader('Vibration Diagnostic Standards (Part II)')}
            <div className="py-6 flex-1 space-y-4">
              <h2 className="text-lg font-title font-bold text-gray-900 border-b border-gray-200 pb-2">
                Spectral Frequency Band Excitation Orders
              </h2>
              <div className="p-4 bg-gray-50 border border-gray-300 rounded text-xs font-sans space-y-3">
                <p className="font-semibold text-gray-800">
                  Standard High-Resolution Baseline Definitions:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>
                    <strong className="text-gray-900">1X RPM (Synchronous):</strong>{' '}
                    Direct indication of unbalance, eccentricity, or bent shafts.
                  </li>
                  <li>
                    <strong className="text-gray-900">2X / 3X RPM (Harmonics):</strong>{' '}
                    Classic identifiers for angular or parallel shaft misalignments
                    and internal mechanical looseness.
                  </li>
                  <li>
                    <strong className="text-gray-900">Sub-Synchronous:</strong> Focuses
                    on oil whirl instability, cage defects, and flow turbulence.
                  </li>
                  <li>
                    <strong className="text-gray-900">Non-Harmonic Bands:</strong>{' '}
                    Dedicated to roller bearing outer/inner race defects (BPFO/BPFI).
                  </li>
                </ul>
              </div>
            </div>
            {renderFooter(standardsStart + 1)}
          </div>
        </>
      )}

      {/* Summary Report Page Block */}
      <PageBreak pageNumber={summaryStart} />
      <div className="w-full bg-white text-black p-10 min-h-[792px] flex flex-col justify-between relative shadow-paper box-border font-serif select-text transition-all">
        {renderHeader('Summary Report of Evaluated Machinery')}

        <div className="py-6 flex-1 space-y-4">
          <h2 className="text-lg font-title font-bold text-gray-900">
            Executive Summary Observations
          </h2>

          {(!data.summaryRows || data.summaryRows.length === 0) ? (
            <div className="text-center py-12 border border-dashed border-gray-300 rounded text-gray-400 text-xs font-sans">
              No executive summary observations compiled in matrix.
            </div>
          ) : (
            <div className="overflow-hidden border border-gray-300 rounded">
              <table className="w-full text-xs font-sans border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-300 text-left text-gray-700">
                    <th className="p-2.5 font-bold border-r border-gray-200 w-2/5">
                      Equipment Name
                    </th>
                    <th className="p-2.5 font-bold border-r border-gray-200 w-1/5">
                      Vibration
                    </th>
                    <th className="p-2.5 font-bold border-r border-gray-200 w-1/6 text-center">
                      Status
                    </th>
                    <th className="p-2.5 font-bold">Recommendations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {data.summaryRows.map((row) => {
                    const statusColors = {
                      NORMAL: 'bg-green-100 text-green-800 border-green-300',
                      ALERT: 'bg-amber-100 text-amber-800 border-amber-300',
                      DANGER: 'bg-red-100 text-red-800 border-red-300',
                    }[row.status] || 'bg-gray-100 text-gray-800 border-gray-300';

                    return (
                      <tr key={row.id} className="hover:bg-white/60">
                        <td className="p-2.5 font-semibold text-gray-900 border-r border-gray-200 align-top">
                          {row.equipmentName || 'Unnamed Machine'}
                        </td>
                        <td className="p-2.5 font-mono text-gray-700 border-r border-gray-200 align-top whitespace-nowrap">
                          {row.vibrationReading || 'N/A'}
                        </td>
                        <td className="p-2.5 border-r border-gray-200 align-top text-center">
                          <span
                            className={`inline-block px-2 py-0.5 text-[9px] font-bold rounded border ${statusColors}`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="p-2.5 text-gray-700 align-top leading-tight">
                          {row.recommendation || 'None defined.'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {renderFooter(summaryStart)}
      </div>

      {/* Detailed Report Pages Block */}
      {data.detailedRows?.map((row, index) => {
        const pageNum = detailedStart + index;

        return (
          <React.Fragment key={row.id}>
            <PageBreak pageNumber={pageNum} />
            <div className="w-full bg-white text-black p-10 min-h-[792px] flex flex-col justify-between relative shadow-paper box-border font-serif select-text transition-all">
              {renderHeader(`Machinery Diagnostic Sheet • Page ${pageNum}`)}

              <div className="py-4 flex-1 space-y-5">
                {/* Equipment Sheet Master Header */}
                <div className="border-b-2 border-gray-800 pb-2 flex items-baseline justify-between">
                  <h2 className="text-xl font-title font-bold text-gray-900 tracking-wide truncate max-w-lg">
                    {row.equipmentName || `Equipment Unit #${index + 1}`}
                  </h2>
                  <span className="text-xs font-sans text-gray-500 font-mono">
                    ID: OBS-{pageNum.toString().padStart(3, '0')}
                  </span>
                </div>

                {/* Technical Parameters Matrix */}
                <div className="grid grid-cols-2 gap-4 bg-white p-3 border border-gray-300 rounded text-xs font-sans">
                  <div className="border-r border-gray-200 pr-3 space-y-2">
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase font-bold tracking-wider">
                        Measurement Point:
                      </span>
                      <span className="font-semibold text-gray-900 block truncate">
                        {row.measurementPoint || 'Standard Test End (DE/NDE)'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase font-bold tracking-wider">
                        Bearing Condition Health:
                      </span>
                      <span className="font-medium text-gray-800 block">
                        {row.bearingCondition || 'Unverified state'}
                      </span>
                    </div>
                  </div>

                  <div className="pl-1 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold tracking-wider">
                          Velocity (RMS):
                        </span>
                        <span className="font-mono font-bold text-primary block text-sm">
                          {row.velocity || '0.0 mm/s'}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold tracking-wider">
                          Peak Acceleration:
                        </span>
                        <span className="font-mono font-bold text-gray-900 block text-sm">
                          {row.acceleration || '0.0 g'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spectrum Chart Waveform Container */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-primary block">
                    FFT Spectrum Waveform Analysis
                  </span>
                  {row.spectrumImage ? (
                    <div className="border border-gray-300 rounded p-1 bg-white">
                      <img
                        src={row.spectrumImage}
                        alt="FFT Spectrum Waveform Capture"
                        className="w-full h-44 object-contain rounded"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-36 bg-gray-100/80 border border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 font-sans italic text-xs space-y-1">
                      <span>[ Live Spectrum Chart / FFT Graph Area ]</span>
                      <span className="text-[10px] text-gray-400 normal-case">
                        Upload custom graphs directly via Left Input Form
                      </span>
                    </div>
                  )}
                </div>

                {/* Diagnostic Observations Block */}
                <div className="space-y-1">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-primary block">
                    Diagnostic Spectral Observations
                  </span>
                  <div className="p-3 bg-white border border-gray-300 rounded text-xs font-serif leading-relaxed text-gray-800 whitespace-pre-wrap min-h-[64px]">
                    {row.observations ||
                      'No specialized spectral metrics compiled for this test node.'}
                  </div>
                </div>

                {/* Actionable Recommendations Block */}
                <div className="space-y-1">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-secondary block">
                    Mandatory Maintenance Directives
                  </span>
                  <div className="p-3 bg-amber-50/50 border border-amber-200 rounded text-xs font-sans leading-relaxed text-gray-900 whitespace-pre-wrap font-medium">
                    {row.recommendations || 'No prioritized direct action recorded.'}
                  </div>
                </div>
              </div>

              {renderFooter(pageNum)}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
