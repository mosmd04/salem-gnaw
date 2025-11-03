
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900/50 border-t border-slate-700 mt-16">
      <div className="container mx-auto px-4 py-6 text-center text-slate-400">
        <p>
          مشروع تقنيات الوسائط المتعددة &copy; {currentYear}. 
          تم إنشاؤه لأغراض تعليمية.
        </p>
        <p className="text-sm mt-2">
            كلية تقنية المعلومات
        </p>
      </div>
    </footer>
  );
};

export default Footer;
