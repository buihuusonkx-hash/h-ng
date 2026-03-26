/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import TabCreateExam from './components/TabCreateExam';

export default function App() {
  // Mock matrix data
  const matrixData = {
    topics: ["Nguyên hàm", "Oxyz", "Chuyển động", "Ứng dụng"],
    levels: ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"]
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Hệ Thống Quản Lý Đề Thi
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Tạo đề thi trắc nghiệm Toán 12 theo ma trận chuẩn
          </p>
        </header>

        <main>
          <TabCreateExam matrixData={matrixData} />
        </main>

        <footer className="mt-12 text-center text-gray-400 text-sm">
          &copy; 2026 Math Exam Generator. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

