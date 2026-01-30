export enum SubjectType {
  BASIC = 'Cơ Bản',
  SPECIALIZED = 'Chuyên Ngành',
  ELECTIVE = 'Tự Chọn',
  INTERNSHIP = 'Thực Tập'
}

export interface Subject {
  name: string;
  credits: number;
  type: string; // Using string to map from AI easily, or parse into Enum
  description: string;
}

export interface Semester {
  semesterNumber: number;
  subjects: Subject[];
  totalCredits: number;
}

export interface AcademicYear {
  yearNumber: number;
  semesters: Semester[];
}

export interface Faculty {
  name: string;
  deanName: string; // Suggested Dean name
  majorCount: number;
  majors: string[];
}

export interface UniversityData {
  universityName: string;
  vision: string;
  establishedDate: string; // Simulated
  stats: {
    totalStudents: number;
    totalFaculties: number;
    totalMajors: number;
  };
  faculties: Faculty[];
  flagshipCurriculum: {
    majorName: string;
    overview: string;
    years: AcademicYear[];
  };
  principalMessage: string; // For TTS
}

export interface InputFormData {
  schoolName: string;
  field: string;
  facultyCount: number;
  majorCount: number;
  studentIntake: number;
  standard: string;
  notes: string;
}
