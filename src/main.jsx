import React from 'react';

export default function App() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F7F5F2] text-[#141414] flex items-center justify-center p-6 font-sans"
    >
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-2xl p-8 text-center shadow-sm space-y-4">
        <div className="w-12 h-12 rounded-xl bg-[#111111] text-white flex items-center justify-center font-bold text-lg mx-auto">
          N
        </div>
        <h1 className="text-xl font-bold">ملف التشغيل الرئيسي (src/main.jsx)</h1>
        <p className="text-sm text-zinc-600 leading-relaxed">
          هذا الملف مخصص فقط للرفع على <strong>Vercel</strong> أو <strong>GitHub</strong>.
          لمعاينة متجر <strong>NØVRA</strong> ولوحة تحكم المدير كاملة، افتح تبويب{' '}
          <strong className="text-[#111111]">NoirStoreApp.jsx</strong> في المحرر واضغط{' '}
          <strong>Preview</strong>.
        </p>
      </div>
    </div>
  );
}
