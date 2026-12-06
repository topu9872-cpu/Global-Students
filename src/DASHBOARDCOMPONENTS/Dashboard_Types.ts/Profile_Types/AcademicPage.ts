export interface AcademicInfo {
  educationLevel: string;
  fieldOfStudy: string;
  institution: string;
  department: string;
  studentId: string;
  academicPeriod: string;
  gpa: string;
}

export interface AcademicHistoryItem {
  id: string;
  year: string;
  degree: string;
  institution: string;
  status: "Completed" | "In Progress";
}

export interface AcademicInformationCardProps {
  info: AcademicInfo;
}

export interface AcademicHistoryCardProps {
  history: AcademicHistoryItem[];
}
