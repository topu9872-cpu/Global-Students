'use client';

import React, { useEffect } from 'react';
import { StudentItem } from './Types/messages';

interface RemoveStudentModalProps {
  student: StudentItem | null;
  onCancel: () => void;
  onConfirm: (studentId: string) => void;
}

export function RemoveStudentModal({
  student,
  onCancel,
  onConfirm,
}: RemoveStudentModalProps) {
  useEffect(() => {
    if (!student) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onCancel]);

  if (!student) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 backdrop-blur-[1px] p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="remove-student-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-xl bg-white border border-slate-200/90 p-6 shadow-xl"
      >
        <h2
          id="remove-student-title"
          className="text-base font-bold text-slate-900 mb-2"
        >
          Remove Student?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
          Are you sure you want to remove this student from your list?
        </p>

        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-1.5 rounded-lg text-xs font-medium bg-[#EEF2F6] text-slate-700 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(student.id)}
            className="px-4 py-1.5 rounded-lg text-xs font-medium bg-[#F7E3E3] text-[#C96A6A] hover:bg-[#F2D3D3] hover:text-[#B34B4B] transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}