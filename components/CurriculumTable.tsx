import React from 'react';
import { AcademicYear, SubjectType } from '../types';
import { Clock, Book, Target } from 'lucide-react';

interface CurriculumTableProps {
  years: AcademicYear[];
  majorName: string;
}

const CurriculumTable: React.FC<CurriculumTableProps> = ({ years, majorName }) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
          <Book className="text-blue-400" />
          Chương Trình Đào Tạo Chi Tiết: <span className="text-blue-400">{majorName}</span>
        </h3>
        <div className="text-sm text-gray-400 italic">
          *Chương trình chuẩn 5 năm (10 Học kỳ)
        </div>
      </div>

      <div className="space-y-8">
        {years.map((year) => (
          <div key={year.yearNumber} className="border border-slate-700 rounded-xl overflow-hidden bg-slate-900/50">
            <div className="bg-slate-800 px-6 py-4 border-b border-slate-700 flex justify-between items-center">
              <h4 className="text-xl font-bold text-white">Năm Thứ {year.yearNumber}</h4>
              <span className="text-sm bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full">
                Tổng tín chỉ: {year.semesters.reduce((acc, s) => acc + s.totalCredits, 0)}
              </span>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:divide-x divide-slate-700">
              {year.semesters.map((semester) => (
                <div key={semester.semesterNumber} className="p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h5 className="text-lg font-semibold text-blue-200">Học Kỳ {semester.semesterNumber}</h5>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock size={12} /> {semester.totalCredits} TC
                    </span>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-400">
                      <thead className="text-xs text-gray-300 uppercase bg-slate-800/50">
                        <tr>
                          <th scope="col" className="px-4 py-2 rounded-tl-lg">Môn Học</th>
                          <th scope="col" className="px-2 py-2 text-center">TC</th>
                          <th scope="col" className="px-2 py-2 rounded-tr-lg">Loại</th>
                        </tr>
                      </thead>
                      <tbody>
                        {semester.subjects.map((subject, idx) => (
                          <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                            <td className="px-4 py-3 font-medium text-white">
                              {subject.name}
                              <div className="text-xs text-gray-500 font-normal mt-1 line-clamp-1">{subject.description}</div>
                            </td>
                            <td className="px-2 py-3 text-center text-white">{subject.credits}</td>
                            <td className="px-2 py-3">
                              <span className={`px-2 py-1 rounded text-xs font-semibold
                                ${subject.type === 'Cơ Bản' || subject.type === 'Đại Cương' ? 'bg-gray-700 text-gray-300' : ''}
                                ${subject.type === 'Chuyên Ngành' ? 'bg-blue-900/50 text-blue-300' : ''}
                                ${subject.type === 'Thực Tập' || subject.type === 'Đồ Án' ? 'bg-purple-900/50 text-purple-300' : ''}
                                ${subject.type === 'Tự Chọn' ? 'bg-yellow-900/20 text-yellow-500' : ''}
                              `}>
                                {subject.type}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurriculumTable;
