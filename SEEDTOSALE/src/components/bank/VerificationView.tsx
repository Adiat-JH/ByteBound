import React, { useState } from 'react';
import { Card, Badge, Button } from '../ui';
import type {
  BankVerificationStatus,
  VerificationTaskRecord,
} from '../../data/bankMockData';

interface VerificationViewProps {
  tasks: VerificationTaskRecord[];
  onUpdateTask: (
    taskId: string,
    updates: {
      assignedInspector?: string;
      notes?: string;
      status?: BankVerificationStatus;
    }
  ) => void;
}

const INSPECTORS_DEMO = [
  'Unassigned (Demo)',
  'Demo Inspector — M. Rahman',
  'Demo Inspector — S. Khatun',
  'Demo Inspector — A. Chowdhury',
];

export const VerificationView: React.FC<VerificationViewProps> = ({
  tasks,
  onUpdateTask,
}) => {
  const [selectedTaskId, setSelectedTaskId] = useState<string>(tasks[0]?.id ?? '');
  const activeTask = tasks.find((t) => t.id === selectedTaskId) ?? tasks[0] ?? null;

  const [inspector, setInspector] = useState<string>(
    activeTask?.assignedInspector ?? INSPECTORS_DEMO[0]
  );
  const [note, setNote] = useState<string>(activeTask?.notes ?? '');
  const [savedNotice, setSavedNotice] = useState<string>('');

  const handleSelectTask = (task: VerificationTaskRecord) => {
    setSelectedTaskId(task.id);
    setInspector(task.assignedInspector);
    setNote(task.notes);
    setSavedNotice('');
  };

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Verification Management</h1>
          <p className="text-sm text-[#737B73]">
            Review submitted demo farming evidence. No live GPS or automated image recognition is performed.
          </p>
        </div>
        <Badge tone="warning">Demo Verification Records</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => handleSelectTask(task)}
              className={[
                'p-4 rounded-[12px] border cursor-pointer bg-white transition-colors',
                activeTask?.id === task.id
                  ? 'border-[#245C42] ring-1 ring-[#245C42]'
                  : 'border-[#E6E9E3] hover:bg-[#F8F8F3]',
              ].join(' ')}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-[#252B26]">
                  {task.farmerName} ({task.farmerId})
                </span>
                <Badge
                  tone={
                    task.status === 'Verified'
                      ? 'success'
                      : task.status === 'Needs Review'
                      ? 'error'
                      : 'warning'
                  }
                >
                  {task.status}
                </Badge>
              </div>
              <p className="text-xs text-[#737B73]">
                {task.cropType} · {task.village}, {task.district} · Submitted: {task.submissionDate}
              </p>
              <p className="text-xs text-[#245C42] mt-1">
                Inspector: {task.assignedInspector}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6">
          {activeTask && (
            <Card padding="lg" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#252B26]">
                  Evidence Review — {activeTask.id}
                </h2>
                <Badge tone="soft-green">{activeTask.status}</Badge>
              </div>

              {savedNotice && (
                <p className="text-xs sm:text-sm font-medium text-[#245C42] bg-[#EAF2EB] p-2.5 rounded-[8px]">
                  {savedNotice}
                </p>
              )}

              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-1 text-sm">
                <p>
                  <strong className="text-[#737B73]">Submitted Photo (Demo):</strong> {activeTask.photoLabel}
                </p>
                <p>
                  <strong className="text-[#737B73]">Farmer Note:</strong> {activeTask.farmerDescription}
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#252B26] mb-1">
                  Assigned Demo Inspector
                </label>
                <select
                  value={inspector}
                  onChange={(e) => setInspector(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
                >
                  {INSPECTORS_DEMO.map((ins) => (
                    <option key={ins} value={ins}>
                      {ins}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#252B26] mb-1">
                  Verification Notes (Demo)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onUpdateTask(activeTask.id, {
                      assignedInspector: inspector,
                      notes: note,
                      status: 'Verified',
                    });
                    setSavedNotice('Marked as Verified (Demo).');
                  }}
                >
                  Mark Verification Completed
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onUpdateTask(activeTask.id, {
                      assignedInspector: inspector,
                      notes: note,
                      status: 'Needs Review',
                    });
                    setSavedNotice('Marked as Needs Review — additional evidence requested (Demo).');
                  }}
                >
                  Request Additional Evidence
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onUpdateTask(activeTask.id, {
                      assignedInspector: inspector,
                      notes: note,
                      status: 'In Progress',
                    });
                    setSavedNotice('Inspector & note updated (In Progress — Demo).');
                  }}
                >
                  Save Assignment
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};