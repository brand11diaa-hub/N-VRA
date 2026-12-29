import React from 'react';
import ReactDOM from 'react-dom/client';

// Preview-safe entry component so the bundler does not fail on missing ../NoirStoreApp.jsx
function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F5F2] text-[#141414] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-2xl p-6 text-center space-y-3 shadow-sm">
        <h1 className="text-xl font-bold tracking-wider">NØVRA</h1>
        <p className="text-sm text-zinc-600">
          تم تحديث ملف <code className="px-1.5 py-0.5 bg-zinc-100 rounded">src/main.jsx</code> ليعمل بدون خطأ استيراد في المعاينة.
        </p>
        <p className="text-xs text-zinc-500">
          عند الرفع على GitHub / Vercel تأكد من وجود ملف <code className="px-1.5 py-0.5 bg-zinc-100 rounded">NoirStoreApp.jsx</code> في الجذر.
        </p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);