import React, { useState, useEffect } from 'react';

// --- SVG Icons for Components ---
const CpuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 21v-1.5M15.75 3v1.5M15.75 21v-1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.25h13.5v13.5H5.25z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75h4.5v4.5h-4.5z" />
    </svg>
);
const RamIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 6h-15v12h15V6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 6V5a1 1 0 011-1h7a1 1 0 011 1v1M7.5 18v1a1 1 0 001 1h7a1 1 0 001-1v-1" />
    </svg>
);
const IoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18" />
    </svg>
);
const StorageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5a.75.75 0 01.75-.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9h.008v.008H9.75V9z" />
    </svg>
);
const BusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);
const MotherboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v16.5h16.5V3.75H3.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5h7.5v7.5h-7.5zM8.25 3.75V.75M15.75 3.75V.75M8.25 20.25v3M15.75 20.25v3M3.75 8.25H.75M20.25 8.25h3M3.75 15.75H.75M20.25 15.75h3" />
    </svg>
);
// --- End Icons ---

interface ComponentData {
  id: string;
  name: string;
  Icon: React.FC;
  description: string;
  gifUrl: string;
}

const components: ComponentData[] = [
  {
    id: 'cpu',
    name: 'وحدة المعالجة المركزية (CPU)',
    Icon: CpuIcon,
    description: 'عقل الحاسوب، مسؤول عن تنفيذ التعليمات والعمليات الحسابية والمنطقية. سرعته تحدد الأداء العام للنظام.',
    gifUrl: '/cpu-i7.gif'
  },
  {
    id: 'ram',
    name: 'ذاكرة الوصول العشوائي (RAM)',
    Icon: RamIcon,
    description: 'الذاكرة المؤقتة التي يستخدمها الحاسوب لتخزين البيانات التي يعمل عليها حاليًا. سعتها وسرعتها تؤثران على تعدد المهام.',
    gifUrl: '/raam.gif'
  },
  {
    id: 'io',
    name: 'وحدات الإدخال/الإخراج (I/O)',
    Icon: IoIcon,
    description: 'الأجهزة التي تسمح بالتفاعل مع الحاسوب، مثل لوحة المفاتيح، الفأرة، الشاشة، والطابعة.',
    gifUrl: '/cio.gif'
  },
  {
    id: 'storage',
    name: 'وحدات التخزين',
    Icon: StorageIcon,
    description: 'المكان الذي يتم فيه تخزين البيانات بشكل دائم، مثل نظام التشغيل والبرامج والملفات (HDD, SSD).',
    gifUrl: '/st.jpeg'
  },
  {
    id: 'bus',
    name: 'نواقل النظام (System Bus)',
    Icon: BusIcon,
    description: 'مجموعة من الأسلاك والمسارات التي تنقل البيانات والإشارات بين مكونات الحاسوب المختلفة.',
    gifUrl: '/bus.png'
  },
  {
    id: 'motherboard',
    name: 'اللوحة الأم (Motherboard)',
    Icon: MotherboardIcon,
    description: 'اللوحة الرئيسية التي تربط جميع مكونات الحاسوب معًا وتسمح لها بالتواصل.',
    gifUrl: '/mb.jpeg'
  }
];

const ComponentButton: React.FC<{ component: ComponentData; onClick: () => void }> = ({ component, onClick }) => (
  <button
    onClick={onClick}
    className="group flex flex-col items-center justify-center p-6 bg-slate-800/50 rounded-lg shadow-lg text-slate-300 transform transition-all duration-300 hover:scale-110 hover:bg-green-500/20 hover:text-white hover:shadow-green-500/30"
    aria-label={`عرض تفاصيل ${component.name}`}
  >
    <component.Icon />
    <span className="mt-4 font-bold text-center">{component.name}</span>
  </button>
);

const ComponentModal: React.FC<{ component: ComponentData | null; onClose: () => void }> = ({ component, onClose }) => {
  if (!component) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="component-modal-title"
    >
      <div 
        className="bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-zoom-in overflow-hidden"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="p-4 sm:p-6 flex justify-between items-center border-b border-slate-700">
            <h2 id="component-modal-title" className="text-xl sm:text-2xl font-bold text-green-400">{component.name}</h2>
            <button 
              onClick={onClose} 
              className="text-slate-400 hover:text-white transition-colors p-1 rounded-full"
              aria-label="إغلاق"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
        
        <div className="p-4 sm:p-6 overflow-y-auto">
            <div className="aspect-w-16 aspect-h-9 mb-6 rounded-lg overflow-hidden bg-slate-900">
                <img src={component.gifUrl} alt={`رسم متحرك لـ ${component.name}`} className="w-full h-full object-contain" />
            </div>
            <p className="text-slate-300 leading-relaxed">{component.description}</p>
        </div>
      </div>
    </div>
  );
};


const ComponentsPage: React.FC = () => {
    const [selectedComponent, setSelectedComponent] = useState<ComponentData | null>(null);

    useEffect(() => {
        if (selectedComponent) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        // Cleanup function
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [selectedComponent]);


    return (
        <div>
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">المكونات الأساسية للحاسوب</h2>
                <p className="text-slate-400 max-w-3xl mx-auto">
                    تعرف على الأجزاء الرئيسية التي تشكل أي نظام حاسوبي. انقر على أي مكون لعرض تفاصيل أكثر.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                {components.map((comp) => (
                    <ComponentButton key={comp.id} component={comp} onClick={() => setSelectedComponent(comp)} />
                ))}
            </div>

            <ComponentModal component={selectedComponent} onClose={() => setSelectedComponent(null)} />
        </div>
    );
};

// Add animations for modal
const style = document.createElement('style');
style.innerHTML = `
  @keyframes zoom-in {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
  .animate-zoom-in {
    animation: zoom-in 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }
`;
document.head.appendChild(style);


export default ComponentsPage;