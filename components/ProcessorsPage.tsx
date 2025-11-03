import React from 'react';

const ProcessorCard: React.FC<{ name: string, imgSrc: string, description: string }> = ({ name, imgSrc, description }) => (
    <div className="bg-slate-800/50 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-green-500/20 h-full flex flex-col">
        <img src={imgSrc} alt={name} className="w-full h-48 object-contain bg-slate-900 p-4" />
        <div className="p-6 flex-grow">
            <h3 className="text-2xl font-bold text-green-400">{name}</h3>
            <p className="mt-2 text-slate-300">{description}</p>
        </div>
    </div>
);

const ResourceLink: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" 
       className="block bg-slate-700 p-4 rounded-md text-slate-200 font-semibold transition-all duration-300 hover:bg-green-500 hover:text-slate-900 hover:pl-6">
        &rarr; {children}
    </a>
);


const ProcessorsPage: React.FC = () => {
    return (
        <div className="space-y-12">
            <section className="text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white">من Intel إلى Apple Silicon</h2>
                <p className="mt-4 text-lg text-slate-400 max-w-3xl mx-auto">
                    شهد عالم المعالجات تطورًا هائلاً، من هيمنة معمارية x86 مع Intel و AMD إلى ثورة ARM التي قادتها Apple مع معالجات Silicon الخاصة بها، مما غير قواعد الأداء وكفاءة الطاقة.
                </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div id="intel" className="scroll-mt-24">
                                    <ProcessorCard name="Intel Core i9" imgSrc="/cori9.jpeg" description="رمز القوة والأداء العالي في عالم الحوسبة المكتبية والألعاب لسنوات عديدة." />
                                </div>
                                <div id="amd" className="scroll-mt-24">
                                    <ProcessorCard name="AMD Ryzen 9" imgSrc="/amd.jpeg" description="المنافس القوي الذي قدم أداءً متعدد النوى استثنائيًا وغير معادلات السوق." />
                                </div>
                                <div id="apple" className="scroll-mt-24">
                                    <ProcessorCard name="Apple M-Series" imgSrc="/apple.jpeg" description="نقلة نوعية في كفاءة الطاقة والأداء بفضل بنية ARM المخصصة في أجهزة Mac." />
                                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="h-auto bg-slate-800/50 p-4 md:p-6 rounded-lg shadow-xl">
                    <h3 className="text-3xl font-bold text-center text-white mb-6">تطور البنية المعمارية</h3>
                    <div className="rounded-lg overflow-hidden shadow-2xl">
                        <iframe
                            className="w-full aspect-[16/9]"
                            src="https://www.youtube.com/embed/u3Ln4IYdMzA?si=OT1q1MIkL4wVDN9j"
                            title="YouTube video player"
                            frameBorder={0}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-lg shadow-xl">
                     <h3 className="text-3xl font-bold text-center text-white mb-6">مصادر تعليمية</h3>
                     <div className="space-y-4">
                        <ResourceLink href="https://www.youtube.com">قنوات تقنية على YouTube</ResourceLink>
                        <ResourceLink href="https://www.intel.com/content/www/us/en/developer/overview.html">مركز مطوري Intel</ResourceLink>
                        <ResourceLink href="https://ar.wikipedia.org/wiki/%D9%85%D8%B9%D9%85%D8%A7%D8%B1%D9%8A%D8%A9_%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D9%88%D8%A8">مقالة ويكيبيديا</ResourceLink>
                     </div>
                </div>
            </section>
        </div>
    );
};

export default ProcessorsPage;