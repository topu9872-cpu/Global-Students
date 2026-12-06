"use client";

import React from "react";
import {
  FiBookOpen,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiLayers,
  FiStar,
} from "react-icons/fi";
import { FaGraduationCap, FaUniversity, FaIdCard } from "react-icons/fa";
import { GiAtom } from "react-icons/gi";
import type {
  AcademicHistoryCardProps,
  AcademicHistoryItem,
  AcademicInfo,
  AcademicInformationCardProps,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/AcademicPage";

const AcademicInformationCard: React.FC<AcademicInformationCardProps> = ({
  info,
}) => (
  <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-6 shadow-sm">
    {/* Header */}
    <div className="flex items-start gap-3.5 mb-5">
      <div className="mt-0.5 text-(--accent-color)">
        <FaGraduationCap className="w-6 h-6" />
      </div>
      <div>
        <h2 className="text-lg font-bold text-(--text-primary)">
          Academic Information
        </h2>
        <p className="text-sm text-(--text-secondary)">
          Your academic details and educational background
        </p>
      </div>
    </div>

    {/* Info Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      <div className="flex items-center gap-3.5 rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-3">
        <FiBookOpen className="w-5 h-5 shrink-0 text-(--accent-color)" />
        <div>
          <div className="text-xs text-(--text-secondary)">Education Level</div>
          <div className="text-sm font-semibold text-(--text-primary)">
            {info.educationLevel}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-3">
        <GiAtom className="w-5 h-5 shrink-0 text-(--accent-color)" />
        <div>
          <div className="text-xs text-(--text-secondary)">Field of Study</div>
          <div className="text-sm font-semibold text-(--text-primary)">
            {info.fieldOfStudy}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-3">
        <FaUniversity className="w-5 h-5 shrink-0 text-(--accent-color)" />
        <div>
          <div className="text-xs text-(--text-secondary)">University / Institution</div>
          <div className="text-sm font-semibold text-(--text-primary)">
            {info.institution}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-3">
        <FiLayers className="w-5 h-5 shrink-0 text-(--accent-color)" />
        <div>
          <div className="text-xs text-(--text-secondary)">Department</div>
          <div className="text-sm font-semibold text-(--text-primary)">
            {info.department}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-3">
        <FaIdCard className="w-5 h-5 shrink-0 text-(--accent-color)" />
        <div>
          <div className="text-xs text-(--text-secondary)">Student ID</div>
          <div className="text-sm font-semibold text-(--text-primary)">
            {info.studentId}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-3">
        <FiCalendar className="w-5 h-5 shrink-0 text-(--accent-color)" />
        <div>
          <div className="text-xs text-(--text-secondary)">Academic Year & Semester</div>
          <div className="text-sm font-semibold text-(--text-primary)">
            {info.academicPeriod}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-3">
        <FiStar className="w-5 h-5 shrink-0 text-(--accent-color)" />
        <div>
          <div className="text-xs text-(--text-secondary)">GPA / CGPA</div>
          <div className="text-sm font-semibold text-(--text-primary)">{info.gpa}</div>
        </div>
      </div>
    </div>
  </div>
);

const AcademicHistoryCard: React.FC<AcademicHistoryCardProps> = ({
  history,
}) => (
  <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-6 shadow-sm">
    {/* Header */}
    <div className="flex items-start gap-3.5 mb-5">
      <div className="mt-0.5 text-(--accent-color)">
        <FiClock className="w-6 h-6" />
      </div>
      <div>
        <h2 className="text-lg font-bold text-(--text-primary)">Academic History</h2>
        <p className="text-sm text-(--text-secondary)">Your educational journey</p>
      </div>
    </div>

    {/* Table */}
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-(--page-bg) text-xs font-semibold text-(--text-primary)">
            <th className="py-3 px-4 rounded-l-lg">Year</th>
            <th className="py-3 px-4">Degree / Level</th>
            <th className="py-3 px-4">Institution</th>
            <th className="py-3 px-4 rounded-r-lg">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-(--border-color) text-sm">
          {history.map((row) => (
            <tr key={row.id} className="transition hover:bg-(--page-bg)">
              <td className="py-3.5 px-4 text-(--text-primary) whitespace-nowrap">
                {row.year}
              </td>
              <td className="py-3.5 px-4 text-(--text-primary)">{row.degree}</td>
              <td className="py-3.5 px-4 text-(--text-primary)">{row.institution}</td>
              <td className="py-3.5 px-4 whitespace-nowrap">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                  <FiCheckCircle className="w-4 h-4 text-emerald-500" />
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AcademicSection: React.FC = () => {
  const academicInfo: AcademicInfo = {
    educationLevel: "Bachelor's Degree",
    fieldOfStudy: "Computer Science",
    institution: "Dhaka University",
    department: "Computer Science & Engineering",
    studentId: "DU-CS-2025-001234",
    academicPeriod: "2025 - Fall Semester",
    gpa: "3.87 / 4.00",
  };

  const academicHistory: AcademicHistoryItem[] = [
    {
      id: "1",
      year: "2021 - 2024",
      degree: "Bachelor's Degree",
      institution: "Dhaka University",
      status: "Completed",
    },
    {
      id: "2",
      year: "2019 - 2021",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Notre Dame College",
      status: "Completed",
    },
    {
      id: "3",
      year: "2016 - 2019",
      degree: "Secondary School Certificate (SSC)",
      institution: "Notre Dame College",
      status: "Completed",
    },
  ];

  return (
    <div className="min-h-screen bg-(--page-bg) p-4 text-(--text-primary) transition-colors md:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <AcademicInformationCard info={academicInfo} />
        <AcademicHistoryCard history={academicHistory} />
      </div>
    </div>
  );
};

export default AcademicSection;