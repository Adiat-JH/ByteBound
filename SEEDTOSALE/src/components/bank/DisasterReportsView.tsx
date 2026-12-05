import React, { useState } from 'react';
import { Card, Badge, Button } from '../ui';
import type { DisasterDamageReport, DisasterReviewState } from '../../data/bankMockData';

interface DisasterReportsViewProps {
  reports: DisasterDamageReport[];
  onUpdateReport: (id: string, reviewStatus: DisasterReviewState, officerNotes: string) => void;
}

export const DisasterReportsView: React.FC<DisasterReportsViewProps> = ({
  reports,
  onUpdateReport,
}) => {
  const [selectedId, setSelectedId] = useState<string>(reports[0]?.id ?? '');
  const activeReport = reports.find((r) => r.id === selectedId) ?? reports[0] ?? null;
  const [noteDraft, setNoteDraft] = useState<string>(activeReport?.officerNotes ?? '');
  const [statusMsg, setStatusMsg] = useState<string>('');

  const selectReport = (rep: DisasterDamageReport) => {
    setSelectedId(rep.id);
    setNoteDraft(rep.officerNotes);
    setStatusMsg('');
  };

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Disaster & Crop Damage Reports</h1>
          <p className="text-sm text-[#737B73]">
            Review demo hazard damage reports. Any repayment extension remains subject to authorized bank approval.
          </p>
        </div>
        <Badge tone="warning">Demo Hazard Reports</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-3">
          {reports.map((rep) => (
            <div
              key={rep.id}
              onClick={() => selectReport(rep)}
              className={[
                'p-4 rounded-[12px] border cursor-pointer bg-white',
                activeReport?.id === rep.id
                  ? 'border-[#245C42] ring-1 ring-[#245C42]'
                  : 'border-[#E6E9E3] hover:bg-[#F8F8F3]',
              ].join(' ')}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-[#252B26]">
                  {rep.farmerName} — {rep.hazardType}
                </span>
                <Badge tone="warning">{rep.reviewStatus}</Badge>
              </div>
              <p className="text-xs text-[#737B73]">
                {rep.district} · Affected: {rep.cropAffected}
              </p>
              <p className="text-xs text-[#252B26] mt-1">{rep.reportedDamage}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6">
          {activeReport && (
            <Card padding="lg" className="space-y-4">
              <h2 className="text-lg font-bold text-[#252B26]">
                Review Report — {activeReport.id}
              </h2>

              {statusMsg && (
                <p className="text-xs sm:text-sm font-medium text-[#245C42] bg-[#EAF2EB] p-2.5 rounded-[8px]">
                  {statusMsg}
                </p>
              )}

              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] text-sm space-y-1">
                <p>
                  <strong className="text-[#737B73]">Farmer & District:</strong> {activeReport.farmerName} ({activeReport.district})
                </p>
                <p>
                  <strong className="text-[#737B73]">Hazard & Crop:</strong> {activeReport.hazardType} · {activeReport.cropAffected}
                </p>
                <p>
                  <strong className="text-[#737B73]">Supporting Photo (Demo):</strong> {activeReport.photoLabel}
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Officer Review Notes (Demo)</label>
                <input
                  type="text"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onUpdateReport(activeReport.id, 'Reviewed', noteDraft);
                    setStatusMsg('Marked as Reviewed (Demo).');
                  }}
                >
                  Mark Reviewed
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onUpdateReport(activeReport.id, 'More Evidence Requested', noteDraft);
                    setStatusMsg('Requested additional evidence (Demo).');
                  }}
                >
                  Request Additional Evidence
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onUpdateReport(
                      activeReport.id,
                      'Extension Recommended (Demo)',
                      noteDraft || 'Recorded simulated repayment extension recommendation subject to bank approval.'
                    );
                    setStatusMsg('Recorded simulated repayment extension recommendation (Demo).');
                  }}
                >
                  Recommend Extension Review (Demo)
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};