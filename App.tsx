import React, { useState } from 'react';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';
import CurriculumTable from './components/CurriculumTable';
import DeanSpeech from './components/DeanSpeech';
import { UniversityData, InputFormData } from './types';
import { generateUniversityData } from './services/geminiService';
import { GraduationCap, LayoutDashboard, List, FileText, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<UniversityData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'curriculum' | 'structure'>('dashboard');

  const handleFormSubmit = async (formData: InputFormData) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await generateUniversityData(formData);
      setData(result);
    } catch (err) {
      setError("Đã xảy ra lỗi khi kết nối với Hệ thống Neural AI. Vui lòng kiểm tra API Key hoặc thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-blue-500 selection:text-white pb-20">
      
      {/* 1. Header Section - CENTERED & MASSIVE */}
      <header className="relative pt-16 pb-12 text-center overflow-hidden">
        {/* Background Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/20 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[150px] bg-purple-500/20 blur-[80px] rounded-full -z-10 mt-10 pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6 animate-fade-in-up">
            <Globe size={12} /> Powered by Gemini Neural Core
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight leading-tight">
            <span className="block text-white mb-2">EDU-ARCHITECT</span>
            <span className="vip-gradient-text drop-shadow-2xl">PRO 5.0</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-2xl mx-auto font-serif italic">
            "Hệ thống kiến tạo cấu trúc đại học & chương trình đào tạo chuẩn 5 năm"
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4">
        
        {/* Error Message */}
        {error && (
          <div className="max-w-4xl mx-auto mb-8 bg-red-900/20 border border-red-500/50 text-red-200 p-4 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Input Form - Show only if no data */}
        {!data && (
          <div className="animate-fade-in">
             <InputForm onSubmit={handleFormSubmit} isLoading={loading} />
          </div>
        )}

        {/* Results View */}
        {data && (
          <div className="animate-fade-in space-y-8">
            
            {/* Action Bar / Navigation */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-slate-800/50 backdrop-blur-md sticky top-4 z-50 p-2 rounded-2xl border border-slate-700 shadow-xl">
              <div className="flex items-center gap-4 px-4 py-2">
                 <GraduationCap className="text-yellow-400 w-8 h-8" />
                 <div>
                   <h2 className="font-bold text-white leading-none">{data.universityName}</h2>
                   <p className="text-xs text-gray-400 mt-1">Thành lập: {data.establishedDate}</p>
                 </div>
              </div>

              <div className="flex gap-1 bg-slate-900/50 p-1 rounded-xl mt-2 md:mt-0">
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                  <LayoutDashboard size={16} /> Tổng Quan
                </button>
                <button 
                  onClick={() => setActiveTab('curriculum')}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${activeTab === 'curriculum' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                  <FileText size={16} /> Chương Trình (5 Năm)
                </button>
                 <button 
                  onClick={() => setActiveTab('structure')}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${activeTab === 'structure' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                  <List size={16} /> Cơ Cấu Khoa
                </button>
              </div>
              
               <div className="px-4">
                 <button onClick={() => setData(null)} className="text-xs text-gray-500 hover:text-white underline">
                    Tạo Mới
                 </button>
               </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-[500px]">
              {activeTab === 'dashboard' && (
                <div className="space-y-8">
                  <div className="glass-panel p-6 rounded-xl text-center border border-blue-500/20">
                    <h3 className="text-lg font-serif italic text-blue-200 mb-2">Sứ Mệnh & Tầm Nhìn</h3>
                    <p className="text-2xl font-semibold text-white max-w-4xl mx-auto leading-relaxed">"{data.vision}"</p>
                  </div>
                  <Dashboard data={data} />
                  <DeanSpeech text={data.principalMessage} deanName="Nguyễn Văn A" />
                </div>
              )}

              {activeTab === 'curriculum' && (
                <CurriculumTable 
                  years={data.flagshipCurriculum.years} 
                  majorName={data.flagshipCurriculum.majorName} 
                />
              )}

              {activeTab === 'structure' && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.faculties.map((faculty, idx) => (
                      <div key={idx} className="glass-panel p-6 rounded-xl hover:border-blue-500/50 transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                             <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{faculty.name}</h3>
                             <p className="text-sm text-gray-400">Trưởng khoa: {faculty.deanName}</p>
                          </div>
                          <div className="bg-slate-800 p-2 rounded-lg">
                            <span className="font-mono text-xl text-blue-400 font-bold">{faculty.majors.length}</span>
                            <span className="text-xs block text-gray-500 uppercase">Ngành</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Các ngành đào tạo:</p>
                          <div className="flex flex-wrap gap-2">
                            {faculty.majors.map((major, mIdx) => (
                              <span key={mIdx} className="bg-slate-800 text-gray-300 text-xs px-2 py-1 rounded border border-slate-700">
                                {major}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                 </div>
              )}
            </div>

          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="mt-20 py-8 text-center text-slate-600 text-sm border-t border-slate-800/50">
        <p>&copy; 2024 EDU-ARCHITECT PRO. Designed by Thien Master AI.</p>
      </footer>
    </div>
  );
};

export default App;
