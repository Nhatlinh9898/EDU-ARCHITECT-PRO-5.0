import React from 'react';
import { UniversityData } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Users, BookOpen, GraduationCap, Building2 } from 'lucide-react';

interface DashboardProps {
  data: UniversityData;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  // Process Data for Charts
  const facultyData = data.faculties.map((f, index) => ({
    name: f.name.replace('Khoa ', ''),
    value: f.majorCount,
    students: Math.round(data.stats.totalStudents / data.faculties.length) // Simulated distribution
  }));

  const creditDistribution = data.flagshipCurriculum.years.map(y => ({
    name: `Năm ${y.yearNumber}`,
    credits: y.semesters.reduce((acc, s) => acc + s.totalCredits, 0)
  }));

  return (
    <div className="space-y-6">
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl border-l-4 border-blue-500">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Tổng Sinh Viên</p>
              <p className="text-2xl font-bold text-white">{data.stats.totalStudents.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-4 rounded-xl border-l-4 border-green-500">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
              <Building2 size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Tổng Số Khoa</p>
              <p className="text-2xl font-bold text-white">{data.stats.totalFaculties}</p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-4 rounded-xl border-l-4 border-yellow-500">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-400">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Tổng Số Ngành</p>
              <p className="text-2xl font-bold text-white">{data.stats.totalMajors}</p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-4 rounded-xl border-l-4 border-purple-500">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
              <GraduationCap size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Chương Trình Mẫu</p>
              <p className="text-lg font-bold text-white truncate max-w-[150px]" title={data.flagshipCurriculum.majorName}>
                {data.flagshipCurriculum.majorName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Chart 1: Majors per Faculty */}
        <div className="glass-panel p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Phân Bổ Ngành Học Theo Khoa</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={facultyData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {facultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Credits per Year */}
        <div className="glass-panel p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Lộ Trình Tín Chỉ (5 Năm)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={creditDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                   cursor={{fill: 'transparent'}}
                   contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff' }}
                />
                <Bar dataKey="credits" fill="#0ea5e9" name="Số tín chỉ" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
