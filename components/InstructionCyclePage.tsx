import React, { useState, useEffect } from 'react';

const stages = [
  {
    name: 'الجلب (Fetch)',
    description: 'يقوم المعالج بجلب التعليمة التالية من الذاكرة الرئيسية (RAM).',
  },
  {
    name: 'فك التشفير (Decode)',
    description: 'يتم تحليل التعليمة التي تم جلبها لفهم العملية المطلوب تنفيذها.',
  },
  {
    name: 'التنفيذ (Execute)',
    description: 'تقوم وحدة الحساب والمنطق (ALU) بتنفيذ العملية المطلوبة.',
  },
  {
    name: 'التخزين (Store)',
    description: 'يتم تخزين نتيجة العملية مرة أخرى في الذاكرة أو في سجلات المعالج.',
  },
];

const TimelineItem: React.FC<{
  stage: { name: string; description: string };
  isActive: boolean;
  isLast: boolean;
}> = ({ stage, isActive, isLast }) => (
    <div className="relative flex items-start">
        <div className="flex flex-col items-center mr-8">
            <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isActive ? 'bg-green-500 animate-pulse-glow' : 'bg-slate-600'
                }`}
            >
                <div className={`w-4 h-4 rounded-full ${isActive ? 'bg-green-200' : 'bg-slate-400'}`}></div>
            </div>
            {!isLast && <div className={`w-1 h-24 mt-2 transition-colors duration-500 ${isActive ? 'bg-green-400' : 'bg-slate-600'}`}></div>}
        </div>
        <div className={`pt-1 transform transition-all duration-500 ${isActive ? 'scale-105' : 'opacity-70'}`}>
            <h3 className={`text-xl font-bold mb-1 ${isActive ? 'text-green-400' : 'text-white'}`}>{stage.name}</h3>
            <p className="text-slate-300">{stage.description}</p>
        </div>
    </div>
);

const InstructionCyclePage: React.FC = () => {
    const [currentStage, setCurrentStage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStage((prev) => (prev + 1) % stages.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">دورة عمل المعالج</h2>
            <p className="text-slate-400 mb-12 max-w-2xl mx-auto">
              تتكرر هذه الدورة بشكل مستمر وبسرعة فائقة لتنفيذ ملايين التعليمات في الثانية.
            </p>

            <div className="p-6 md:p-10 bg-slate-800/50 rounded-lg shadow-xl max-w-2xl mx-auto">
                <div className="flex flex-col">
                    {stages.map((stage, index) => (
                        <TimelineItem
                            key={stage.name}
                            stage={stage}
                            isActive={currentStage === index}
                            isLast={index === stages.length - 1}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

// Add glow animation for the timeline dot
const style = document.createElement('style');
style.innerHTML = `
  @keyframes pulse-glow {
    0%, 100% { 
        box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7);
    }
    50% { 
        box-shadow: 0 0 10px 10px rgba(52, 211, 153, 0);
    }
  }
  .animate-pulse-glow {
    animation: pulse-glow 2.5s ease-out infinite;
  }
`;
document.head.appendChild(style);

export default InstructionCyclePage;