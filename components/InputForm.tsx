import React, { useState } from 'react';
import { InputFormData } from '../types';
import { Send, Sparkles } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: InputFormData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<InputFormData>({
    schoolName: '',
    field: 'Công Nghệ Thông Tin & AI',
    facultyCount: 5,
    majorCount: 12,
    studentIntake: 2000,
    standard: 'Quốc tế (ABET/AACSB)',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'facultyCount' || name === 'majorCount' || name === 'studentIntake' 
        ? parseInt(value) || 0 
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-4xl mx-auto glass-panel p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-yellow-400" />
        <span className="vip-gradient-text">Thiết Lập Thông Số Kiến Tạo</span>
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* School Name */}
        <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">Tên Trường Đại Học / Học Viện</label>
          <input
            type="text"
            name="schoolName"
            required
            placeholder="Ví dụ: Đại Học Công Nghệ Tương Lai..."
            value={formData.schoolName}
            onChange={handleChange}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all placeholder-gray-500"
          />
        </div>

        {/* Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Lĩnh Vực Trọng Tâm</label>
          <select
            name="field"
            value={formData.field}
            onChange={handleChange}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none"
          >
            <option>Công Nghệ Thông Tin & AI</option>
            <option>Kinh Tế & Quản Trị Kinh Doanh</option>
            <option>Y Dược & Sức Khỏe</option>
            <option>Khoa Học Xã Hội & Nhân Văn</option>
            <option>Kiến Trúc & Nghệ Thuật</option>
            <option>Đa Ngành (Tổng Hợp)</option>
            <option>Nông Nghiệp Công Nghệ Cao</option>
          </select>
        </div>

        {/* Standard */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Tiêu Chuẩn Đào Tạo</label>
          <select
            name="standard"
            value={formData.standard}
            onChange={handleChange}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none"
          >
            <option>Quốc tế (ABET/AACSB)</option>
            <option>Bộ Giáo Dục & Đào Tạo (Việt Nam)</option>
            <option>AUN-QA (Đông Nam Á)</option>
            <option>Chất lượng cao / Tiên tiến</option>
            <option>Nghiên cứu (Research Oriented)</option>
          </select>
        </div>

        {/* Number Inputs */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Số Lượng Khoa Dự Kiến</label>
          <input
            type="number"
            name="facultyCount"
            min="1"
            max="20"
            value={formData.facultyCount}
            onChange={handleChange}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Số Lượng Ngành Đào Tạo</label>
          <input
            type="number"
            name="majorCount"
            min="1"
            max="50"
            value={formData.majorCount}
            onChange={handleChange}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Chỉ Tiêu Tuyển Sinh (Hàng năm)</label>
          <input
            type="number"
            name="studentIntake"
            min="100"
            step="50"
            value={formData.studentIntake}
            onChange={handleChange}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Notes */}
        <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">Yêu Cầu Đặc Biệt / Ghi Chú (Tùy chọn)</label>
          <textarea
            name="notes"
            rows={3}
            placeholder="Ví dụ: Tập trung vào thực hành, liên kết doanh nghiệp, mô hình đại học số..."
            value={formData.notes}
            onChange={handleChange}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all placeholder-gray-500"
          />
        </div>

        {/* Submit Button */}
        <div className="col-span-1 md:col-span-2 flex justify-center mt-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`
              relative overflow-hidden group px-10 py-4 rounded-full font-bold text-lg tracking-wider shadow-[0_0_20px_rgba(14,165,233,0.5)]
              ${isLoading ? 'bg-slate-700 cursor-not-allowed text-gray-400' : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:scale-105 transition-transform duration-300'}
            `}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                ĐANG KHỞI TẠO HỆ THỐNG NEURAL...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                KÍCH HOẠT KIẾN TẠO <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
