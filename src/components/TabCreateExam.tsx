import React, { useState } from 'react';
import { saveAs } from 'file-saver';
import { Document, Packer, Paragraph, TextRun, AlignmentType } from 'docx';

interface Question {
  id: number | string;
  topic: string;
  content: string;
  options?: string[];
  subQuestions?: string[];
}

interface ExamQuestions {
  p1: Question[];
  p2: Question[];
  p3: Question[];
}

const TabCreateExam = ({ matrixData }: { matrixData?: any }) => {
  const [examQuestions, setExamQuestions] = useState<ExamQuestions | null>(null);

  // Ngân hàng câu hỏi trích xuất từ đề 1201 & 1202
  const questionBank = {
    part1: [
      { id: 1, topic: "Nguyên hàm", content: "Hàm số F(x) được gọi là nguyên hàm của f(x) trên K nếu F'(x) = f(x).", options: ["A. F'(x)=f(x)", "B. f'(x)=F(x)", "C. F(x)=f(x)", "D. F'(x)=k.f(x)"] },
      { id: 6, topic: "Oxyz", content: "Vectơ nào sau đây là vectơ pháp tuyến của mặt phẳng (P): 2x - 3y + z - 1 = 0?", options: ["A. (2;-3;1)", "B. (2;3;1)", "C. (2;-3;-1)", "D. (-2;3;1)"] },
      { id: 12, topic: "Oxyz", content: "Đường thẳng d: (x-1)/2 = (y+2)/1 = z/(-3) có một vectơ chỉ phương là:", options: ["A. (2;1;-3)", "B. (1;-2;0)", "C. (2;1;3)", "D. (-1;2;0)"] },
    ],
    part2: [
      { id: '2.1', topic: "Chuyển động", content: "Một chất điểm chuyển động với vận tốc v(t) có đồ thị là một đường Parabol...", subQuestions: ["a) Vận tốc tại t=5 là 3m/s", "b) Quãng đường đi được trong 3s đầu là 33m"] },
      { id: '2.4', topic: "Oxyz", content: "Trong không gian Oxyz, cho mặt phẳng (P): x + 2y - 2z + 1 = 0 và điểm A(1;2;-1)...", subQuestions: ["a) Vectơ pháp tuyến là (1;2;-2)", "b) Điểm A thuộc mặt phẳng (P)"] }
    ],
    part3: [
      { id: '3.2', topic: "Ứng dụng", content: "Sự sản sinh vi rút Zika ngày thứ t có số lượng N(t). Biết N'(t) = 400/(t+1) và N(0)=1000. Tính số lượng vi rút sau 10 ngày." },
      { id: '3.4', topic: "Ứng dụng", content: "Bác Vinh làm cửa sắt hình Parabol. Chiều rộng 6m, chiều cao biên 1.5m, đỉnh cao 2m. Giá 0.7 triệu/m2. Tính tổng tiền." }
    ]
  };

  const handleGenerateExam = () => {
    // Logic: Lọc câu hỏi từ questionBank dựa trên matrixData
    // Ở đây demo bốc ngẫu nhiên các câu có sẵn trong ngân hàng
    setExamQuestions({
      p1: [...questionBank.part1].sort(() => 0.5 - Math.random()).slice(0, 3),
      p2: [questionBank.part2[Math.floor(Math.random() * questionBank.part2.length)]],
      p3: [...questionBank.part3].sort(() => 0.5 - Math.random()).slice(0, 2)
    });
  };

  const exportWord = async () => {
    if (!examQuestions) return;

    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ 
            children: [new TextRun({ text: "ĐỀ KIỂM TRA GIỮA HỌC KỲ II - TOÁN 12", bold: true })],
            alignment: AlignmentType.CENTER 
          }),
          new Paragraph({ text: "" }),
          new Paragraph({ 
            children: [new TextRun({ text: "PHẦN I. Câu trắc nghiệm nhiều phương án chọn", bold: true })] 
          }),
          ...examQuestions.p1.flatMap((q, i) => [
            new Paragraph({ text: `Câu ${i + 1}: ${q.content}` }),
            ...(q.options ? [new Paragraph({ text: q.options.join("    ") })] : [])
          ]),
          new Paragraph({ text: "" }),
          new Paragraph({ 
            children: [new TextRun({ text: "PHẦN II. Trắc nghiệm Đúng - Sai", bold: true })] 
          }),
          ...examQuestions.p2.flatMap((q, i) => [
            new Paragraph({ text: `Câu ${i + 1}: ${q.content}` }),
            ...(q.subQuestions ? q.subQuestions.map(sq => new Paragraph({ text: sq })) : [])
          ]),
          new Paragraph({ text: "" }),
          new Paragraph({ 
            children: [new TextRun({ text: "PHẦN III. Câu hỏi trả lời ngắn", bold: true })] 
          }),
          ...examQuestions.p3.map((q, i) => new Paragraph({ text: `Câu ${i + 1}: ${q.content}` }))
        ]
      }]
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, "De_Thi_Toan_12.docx");
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Tạo Đề Thi Theo Ma Trận</h2>
        <div className="space-x-2">
          <button onClick={handleGenerateExam} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            🎲 Bốc Câu Hỏi Tự Động
          </button>
          <button 
            onClick={exportWord} 
            disabled={!examQuestions}
            className={`px-4 py-2 text-white rounded-lg transition-colors ${!examQuestions ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
          >
            📄 Xuất File Word
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {examQuestions && (
          <>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-indigo-700 mb-3 underline">PHẦN I. Câu trắc nghiệm nhiều phương án chọn</h3>
              {examQuestions.p1.map((q, idx) => (
                <div key={idx} className="mb-4 text-sm">
                  <p className="font-medium">Câu {idx + 1}: {q.content}</p>
                  <div className="grid grid-cols-2 gap-2 mt-2 ml-4 italic">
                    {q.options?.map((opt, i) => <span key={i}>{opt}</span>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-indigo-700 mb-3 underline">PHẦN II. Trắc nghiệm Đúng - Sai</h3>
              {examQuestions.p2.map((q, idx) => (
                <div key={idx} className="mb-4 text-sm">
                  <p className="font-medium">Câu {idx + 1}: {q.content}</p>
                  <div className="mt-2 ml-4 space-y-1">
                    {q.subQuestions?.map((sq, i) => <p key={i} className="italic">{sq}</p>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-indigo-700 mb-3 underline">PHẦN III. Câu hỏi trả lời ngắn</h3>
              {examQuestions.p3.map((q, idx) => (
                <div key={idx} className="mb-4 text-sm">
                  <p className="font-medium">Câu {idx + 1}: {q.content}</p>
                </div>
              ))}
            </div>
          </>
        )}
        
        {!examQuestions && (
          <div className="text-center py-12 text-gray-500 italic">
            Nhấn "Bốc Câu Hỏi Tự Động" để bắt đầu tạo đề thi.
          </div>
        )}
      </div>
    </div>
  );
};

export default TabCreateExam;
