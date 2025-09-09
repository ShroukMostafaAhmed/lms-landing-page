import { ArrowRight } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

export default function EducationStages() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.2, // Trigger when 20% of the section is visible
                rootMargin: '0px 0px -100px 0px' // Trigger slightly before the section is fully visible
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section ref={sectionRef} className="bg-[#F8F8F8] rounded-lg shadow-md mx-auto bg-center p-12 md:p-12 overflow-hidden">
            {/* Left Section: Image with Yellow Background */}
            <div className="flex flex-col max-w-7xl mx-auto md:flex-row items-center justify-between">
                <div className={`relative transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}>
                    <div className={`absolute -z-10 w-44 h-44 bg-yellow-400 rounded-lg top-12 left-6 transition-all duration-1000 ${
                        isVisible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-12'
                    }`} style={{ transitionDelay: isVisible ? '0.3s' : '0s' }}></div>
                    <img
                        src="/edu-student.svg"
                        alt="Student"
                        className="relative w-[280px] md:w-[320px] h-auto"
                    />
                </div>
                 
                {/* Right Section: Text and Buttons */}
                <div dir="rtl" className="text-center md:text-right mt-6 md:mt-0 md:w-2/3">
                    <h2 className={`text-4xl text-center md:text-right font-bold text-blue-600 flex items-center gap-2 transition-all duration-1000 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`} style={{ transitionDelay: isVisible ? '0.2s' : '0s' }}>
                        المراحل <span className={`text-yellow-300 transition-all duration-500 ${
                            isVisible ? 'animate-gentle-bounce' : ''
                        }`} style={{ animationDelay: isVisible ? '1s' : '0s' }}>التعليمية</span>
                        <img src="/stars.png" alt="Stars" className={`w-9 h-9 mb-6 md:block transition-all duration-1000 ${
                            isVisible ? 'opacity-100 rotate-0 animate-twinkle' : 'opacity-0 rotate-180'
                        }`} style={{ transitionDelay: isVisible ? '0.5s' : '0s', animationDelay: isVisible ? '1.2s' : '0s' }}/>
                    </h2>
                    <p dir="rtl" className={`text-gray-600 text-lg mt-2 leading-relaxed transition-all duration-1000 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                    }`} style={{ transitionDelay: isVisible ? '0.4s' : '0s' }}>
                        انضم إلينا اليوم واستفد من محتوى حصري، دعم مباشر، وموارد تعليمية متنوعة. التسجيل سهل وسريع!
                    </p>
                     
                    {/* Stages */}
                    <div className="mt-6 space-y-3">
                        <div className={`bg-red-500 max-w-[500px] mr-4 text-white px-6 py-4 rounded-lg flex items-center justify-start gap-4 shadow-md text-lg font-medium transition-all duration-700 transform ${
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-95'
                        }`} style={{ transitionDelay: isVisible ? '0.6s' : '0s' }}>
                            <img src="/true.png" alt="True" className={`w-6 h-6 transition-all duration-500 ${
                                isVisible ? 'animate-check-bounce' : ''
                            }`} style={{ animationDelay: isVisible ? '1.1s' : '0s' }}/>
                            <span>المرحلة الابتدائية</span>
                        </div>
                         
                        <div className={`bg-blue-600 mr-8 md:mr-24 max-w-[500px] text-white px-6 py-4 rounded-lg flex items-center justify-start shadow-md text-lg font-medium gap-4 transition-all duration-700 transform ${
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-95'
                        }`} style={{ transitionDelay: isVisible ? '0.9s' : '0s' }}>
                            <img src="/true.png" alt="True" className={`w-6 h-6 transition-all duration-500 ${
                                isVisible ? 'animate-check-bounce' : ''
                            }`} style={{ animationDelay: isVisible ? '1.4s' : '0s' }}/>
                            <span>المرحلة الاعدادية</span>
                        </div>
                         
                        <div className={`bg-yellow-400 text-white mr-16 md:mr-40 max-w-[500px] px-6 py-4 rounded-lg flex items-center justify-start gap-4 shadow-md text-lg font-medium transition-all duration-700 transform ${
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-95'
                        }`} style={{ transitionDelay: isVisible ? '1.2s' : '0s' }}>
                            <img src="/true.png" alt="True" className={`w-6 h-6 transition-all duration-500 ${
                                isVisible ? 'animate-check-bounce' : ''
                            }`} style={{ animationDelay: isVisible ? '1.7s' : '0s' }}/>
                            <span>المرحلة الثانوية</span>
                        </div>
                    </div>
                     
                    {/* Register Button */}
                    <button className={`mt-8 flex items-center justify-center bg-blue-600 text-white px-8 py-3 rounded-full shadow-md hover:bg-blue-700 transition-all duration-500 text-lg font-medium mx-auto md:mx-0 cursor-pointer group transform hover:scale-105 hover:shadow-lg ${
                        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-90'
                    }`} style={{ transitionDelay: isVisible ? '1.5s' : '0s' }}>
                        سجل الآن <ArrowRight className={`mr-2 w-6 h-6 transition-transform duration-300 ${
                            isVisible ? 'group-hover:animate-arrow-pulse' : ''
                        }`} />
                    </button>
                </div>
            </div>

            <style jsx>{`
                @keyframes gentleBounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-5px); }
                }

                @keyframes twinkle {
                    0%, 100% { transform: rotate(0deg) scale(1); opacity: 1; }
                    25% { transform: rotate(90deg) scale(1.05); opacity: 0.8; }
                    50% { transform: rotate(180deg) scale(1.1); opacity: 0.6; }
                    75% { transform: rotate(270deg) scale(1.05); opacity: 0.8; }
                }

                @keyframes checkBounce {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.2); }
                    100% { transform: scale(1); }
                }

                @keyframes arrowPulse {
                    0%, 100% { transform: translateX(0); }
                    50% { transform: translateX(5px); }
                }

                .animate-gentle-bounce {
                    animation: gentleBounce 2s ease-in-out infinite;
                }

                .animate-twinkle {
                    animation: twinkle 3s ease-in-out infinite;
                }

                .animate-check-bounce {
                    animation: checkBounce 0.6s ease-out;
                }

                .animate-arrow-pulse {
                    animation: arrowPulse 0.5s ease-in-out;
                }
            `}</style>
        </section>
    );
}