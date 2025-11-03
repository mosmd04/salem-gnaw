import React from 'react';

const AnimatedCard: React.FC<{imgSrc: string, title: string}> = ({imgSrc, title}) => (
    <div className="group relative overflow-hidden rounded-lg shadow-lg shadow-black/30 transform transition-all duration-500 hover:scale-105 hover:shadow-green-500/30">
        <img src={imgSrc} alt={title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"/>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <h3 className="text-white text-2xl font-bold opacity-100 transition-opacity duration-300 group-hover:opacity-0">{title}</h3>
        </div>
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
             <h3 className="text-green-400 text-2xl font-bold">{title}</h3>
        </div>
    </div>
);

const HomePage: React.FC = () => {
    return (
        <div className="space-y-12">
            <section className="text-center p-8 bg-slate-800/50 rounded-lg shadow-xl">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">ما هي معمارية الحاسوب؟</h2>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300">
                    معمارية الحاسوب هي العلم والفن الذي يختص بتصميم المكونات المادية والبرمجية للحاسوب، وتحديد كيفية تفاعلها معًا لتحقيق الأداء الأمثل. إنها المخطط الأساسي الذي يحدد بنية ووظائف نظام الحوسبة.
                </p>
            </section>

            <section>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <AnimatedCard imgSrc="/cpu.jpeg" title="المعالج (CPU)"/>
                    <AnimatedCard imgSrc="/ram.jpeg" title="الذاكرة (RAM)"/>
                    <AnimatedCard imgSrc="/bord.jpeg" title="اللوحة الأم"/>
                </div>
            </section>
            
            <section className="bg-slate-800/50 rounded-lg shadow-xl p-4 md:p-8">
                <h3 className="text-3xl font-bold text-center text-white mb-6">شرح مرئي: كيف تعمل وحدة المعالجة المركزية</h3>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-2xl">
                    <video 
                        className="w-full h-full bg-black"
                        src="/mm.mp4"
                        controls
                        preload="metadata"
                        playsInline
                        aria-label="شرح مرئي: كيف تعمل وحدة المعالجة المركزية"
                    >
                        متصفحك لا يدعم وسم الفيديو. يمكنك تحميل المقطع <a href="/mm.mp4">من هنا</a>.
                    </video>
                </div>
            </section>
        </div>
    );
};

export default HomePage;