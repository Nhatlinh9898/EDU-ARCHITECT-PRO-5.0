import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UniversityData } from "../types";

// Define the response schema for strict JSON output
const universitySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    universityName: { type: Type.STRING, description: "Tên đầy đủ của trường đại học" },
    vision: { type: Type.STRING, description: "Tầm nhìn và sứ mệnh ngắn gọn (dưới 50 từ)" },
    establishedDate: { type: Type.STRING, description: "Ngày thành lập dự kiến (năm hiện tại)" },
    stats: {
      type: Type.OBJECT,
      properties: {
        totalStudents: { type: Type.NUMBER },
        totalFaculties: { type: Type.NUMBER },
        totalMajors: { type: Type.NUMBER },
      },
      required: ["totalStudents", "totalFaculties", "totalMajors"]
    },
    faculties: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          deanName: { type: Type.STRING, description: "Tên giả định của trưởng khoa" },
          majorCount: { type: Type.NUMBER },
          majors: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["name", "deanName", "majorCount", "majors"]
      }
    },
    principalMessage: { type: Type.STRING, description: "Thông điệp truyền cảm hứng từ hiệu trưởng gửi tân sinh viên (khoảng 150 từ), phù hợp để chuyển thành giọng nói." },
    flagshipCurriculum: {
      type: Type.OBJECT,
      description: "Chương trình đào tạo chi tiết 5 năm cho ngành học tiêu biểu nhất của trường.",
      properties: {
        majorName: { type: Type.STRING },
        overview: { type: Type.STRING },
        years: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              yearNumber: { type: Type.NUMBER },
              semesters: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    semesterNumber: { type: Type.NUMBER },
                    totalCredits: { type: Type.NUMBER },
                    subjects: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          credits: { type: Type.NUMBER },
                          type: { type: Type.STRING, enum: ["Cơ Bản", "Chuyên Ngành", "Tự Chọn", "Thực Tập"] },
                          description: { type: Type.STRING }
                        },
                        required: ["name", "credits", "type", "description"]
                      }
                    }
                  },
                  required: ["semesterNumber", "totalCredits", "subjects"]
                }
              }
            },
            required: ["yearNumber", "semesters"]
          }
        }
      },
      required: ["majorName", "overview", "years"]
    }
  },
  required: ["universityName", "vision", "stats", "faculties", "flagshipCurriculum", "principalMessage"]
};

export const generateUniversityData = async (
  formData: any
): Promise<UniversityData> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key chưa được cấu hình.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Đóng vai một Kiến trúc sư giáo dục và Hiệu trưởng danh dự.
    Hãy thiết kế một hệ thống đại học chi tiết dựa trên các tham số sau:
    - Tên trường dự kiến: ${formData.schoolName}
    - Lĩnh vực trọng tâm: ${formData.field}
    - Số lượng khoa mong muốn: ${formData.facultyCount}
    - Số lượng ngành mong muốn: ${formData.majorCount}
    - Chỉ tiêu tuyển sinh: ${formData.studentIntake} sinh viên/năm
    - Tiêu chuẩn đào tạo: ${formData.standard}
    - Ghi chú thêm: ${formData.notes}

    Yêu cầu:
    1. Tạo ra danh sách các Khoa và Ngành học hợp lý, hiện đại.
    2. Viết một thông điệp hiệu trưởng đầy cảm hứng.
    3. Quan trọng nhất: Xây dựng một KHUNG CHƯƠNG TRÌNH ĐÀO TẠO 5 NĂM (10 Học kỳ) chi tiết cho ngành học tiêu biểu nhất (Flagship Major) của trường này. Chương trình phải bao gồm tên môn học, số tín chỉ, và loại môn (Cơ bản/Chuyên ngành).
    4. Đảm bảo tổng số tín chỉ khoảng 150-160 cho 5 năm.
    5. Ngôn ngữ phản hồi: Tiếng Việt 100%.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Use flash for speed with large structured data
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: universitySchema,
        temperature: 0.7, // Creativity balanced with structure
      },
    });

    const text = response.text;
    if (!text) throw new Error("Không nhận được dữ liệu từ AI.");
    
    return JSON.parse(text) as UniversityData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
