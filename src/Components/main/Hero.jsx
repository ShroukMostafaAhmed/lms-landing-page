import React from 'react';
import {GoArrowUpLeft} from "react-icons/go";

function Hero() {
    return (
        <div className="bg-[#F8F8F8] min-h-[512px] py-8 md:py-16 px-4 md:px-8 lg:px-16 relative mx-auto flex items-center justify-center">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
                    {/* Left column with girl and ladder boy images */}
                    <div className="w-full md:w-1/4 flex flex-col items-center order-2 md:order-1 animate-fade-in-left">
                        {/* Ladder boy image - hidden on mobile, visible with adjusted spacing on larger screens */}
                        <img
                            src="/laderBoy.png"
                            alt="Education icon"
                            className="w-12 h-12 md:w-16 md:h-16 mb-4 hidden md:block animate-float-slow hover:animate-bounce"
                        />
                        {/* Large gap only on desktop */}
                        <div className="hidden md:block h-24 lg:h-32"></div>
                        <div className="relative justify-center mt-8 md:mt-0 hidden md:block">
                            <img
                                src="/girl.png"
                                alt="Student with books on head"
                                className="relative z-10 w-32 md:w-auto animate-gentle-sway hover:animate-pulse"
                            />
                        </div>
                    </div>

                    {/* Center content */}
                    <div className="w-full md:w-2/4 text-center order-1 md:order-2 mb-6 md:mb-0 animate-fade-in-up">
                        {/* Main heading - Arabic - INCREASED SIZE FOR MOBILE */}
                        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 animate-text-slide-in">
                            <span className="text-blue-500 animate-color-pulse-blue">أدرس</span> 
                            <span className="text-gray-800 animate-gentle-bounce"> و</span> 
                            <span className="text-yellow-400 animate-color-pulse-yellow">تعلم</span>
                        </h1>

                        {/* Yellow and blue underlines - INCREASED WIDTH FOR MOBILE */}
                        <div className="flex justify-center items-center gap-3 md:gap-4 mb-4 md:mb-6">
                            <div className="h-1 w-20 md:w-24 bg-yellow-400 rounded-full animate-expand-width-yellow"></div>
                            <div className="h-1 w-20 md:w-24 bg-blue-500 rounded-full animate-expand-width-blue"></div>
                        </div>

                        {/* Subheading in Arabic - INCREASED SIZE FOR MOBILE */}
                        <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:mb-6 animate-slide-up-delayed">
                            في أي وقت وأي مكان
                        </h2>

                        {/* Description paragraph in Arabic - INCREASED SIZE FOR MOBILE */}
                        <p className="text-base sm:text-lg md:text-base text-gray-700 mb-6 md:mb-8 max-w-xs sm:max-w-sm md:max-w-lg mx-auto leading-relaxed animate-fade-in-delayed">
                            نحن منصة تعليمية متكاملة تقدم محتوى مصمماً للمراحل التعليمية المختلفة، بدءاً من
                            الابتدائية وحتى الثانوية. هدفنا هو توفير تجربة تعليمية شاملة تناسب مع احتياجات كل طالب
                        </p>

                        {/* Call to action button - INCREASED SIZE FOR MOBILE */}
                        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 md:py-4 px-6 md:px-8 text-base md:text-base rounded-full transition-colors duration-300 animate-button-entrance hover:animate-button-hover group">
                            <div className="flex items-center gap-2 text-center">
                                <GoArrowUpLeft className="ml-2 h-3 w-3 lg:h-4 lg:w-4 transition-transform group-hover:animate-arrow-bounce" />
                                ابدأ الآن
                            </div>
                        </button>
                    </div>

                    {/* Right column with boy and clock images */}
                    <div className="w-full md:w-1/4 flex flex-col items-center order-3 animate-fade-in-right">
                        <div className="relative justify-center hidden md:block">
                            <div className="absolute -z-10 w-full h-full bg-yellow-400 rounded-full animate-circle-pulse"></div>
                            <img
                                src="/boy.png"
                                alt="Excited student"
                                className="relative z-10 w-32 md:w-auto animate-gentle-bounce hover:animate-wiggle"
                            />
                        </div>
                        {/* Large gap only on desktop */}
                        <div className="hidden md:block h-24 lg:h-32"></div>
                        {/* Clock image - hidden on mobile, visible with adjusted spacing on larger screens */}
                        <img
                            src="/clock.png"
                            alt="Clock icon"
                            className="w-12 h-12 md:w-16 md:h-16 mt-4 hidden md:block animate-rotate-slow hover:animate-spin"
                        />
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeInLeft {
                    from { opacity: 0; transform: translateX(-50px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                @keyframes fadeInRight {
                    from { opacity: 0; transform: translateX(50px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes textSlideIn {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes slideUpDelayed {
                    0% { opacity: 0; transform: translateY(20px); }
                    50% { opacity: 0; transform: translateY(20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }

                @keyframes fadeInDelayed {
                    0% { opacity: 0; }
                    60% { opacity: 0; }
                    100% { opacity: 1; }
                }

                @keyframes buttonEntrance {
                    from { opacity: 0; transform: translateY(20px) scale(0.9); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }

                @keyframes buttonHover {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-2px); }
                }

                @keyframes arrowBounce {
                    0%, 100% { transform: translateX(0); }
                    50% { transform: translateX(-3px); }
                }

                @keyframes gentleSway {
                    0%, 100% { transform: translateX(0) rotate(0deg); }
                    33% { transform: translateX(2px) rotate(1deg); }
                    66% { transform: translateX(-2px) rotate(-1deg); }
                }

                @keyframes gentleBounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-5px); }
                }

                @keyframes floatSlow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }

                @keyframes rotateSlow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                @keyframes circlePulse {
                    0%, 100% { transform: scale(1); opacity: 0.8; }
                    50% { transform: scale(1.05); opacity: 0.6; }
                }

                @keyframes colorPulseBlue {
                    0%, 100% { color: #3b82f6; }
                    50% { color: #1d4ed8; }
                }

                @keyframes colorPulseYellow {
                    0%, 100% { color: #fbbf24; }
                    50% { color: #f59e0b; }
                }

                @keyframes expandWidthYellow {
                    from { width: 0; background-color: #fbbf24; }
                    to { width: 5rem; background-color: #fbbf24; }
                }

                @keyframes expandWidthBlue {
                    0% { width: 0; background-color: #3b82f6; }
                    50% { width: 0; background-color: #3b82f6; }
                    100% { width: 5rem; background-color: #3b82f6; }
                }

                @keyframes wiggle {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(1deg); }
                    75% { transform: rotate(-1deg); }
                }

                .animate-fade-in-left { animation: fadeInLeft 1s ease-out; }
                .animate-fade-in-right { animation: fadeInRight 1s ease-out; }
                .animate-fade-in-up { animation: fadeInUp 0.8s ease-out; }
                .animate-text-slide-in { animation: textSlideIn 0.8s ease-out; }
                .animate-slide-up-delayed { animation: slideUpDelayed 1.2s ease-out; }
                .animate-fade-in-delayed { animation: fadeInDelayed 1.5s ease-out; }
                .animate-button-entrance { animation: buttonEntrance 1s ease-out 0.3s both; }
                .animate-button-hover { animation: buttonHover 0.3s ease-in-out; }
                .animate-arrow-bounce { animation: arrowBounce 0.3s ease-in-out; }
                .animate-gentle-sway { animation: gentleSway 3s ease-in-out infinite; }
                .animate-gentle-bounce { animation: gentleBounce 2s ease-in-out infinite; }
                .animate-float-slow { animation: floatSlow 3s ease-in-out infinite; }
                .animate-rotate-slow { animation: rotateSlow 20s linear infinite; }
                .animate-circle-pulse { animation: circlePulse 2s ease-in-out infinite; }
                .animate-color-pulse-blue { animation: colorPulseBlue 2s ease-in-out infinite; }
                .animate-color-pulse-yellow { animation: colorPulseYellow 2s ease-in-out infinite; }
                .animate-expand-width-yellow { animation: expandWidthYellow 1s ease-out 0.5s both; }
                .animate-expand-width-blue { animation: expandWidthBlue 1s ease-out 0.5s both; }
                .animate-wiggle { animation: wiggle 0.5s ease-in-out; }

                @media (min-width: 768px) {
                    .animate-expand-width-yellow, .animate-expand-width-blue {
                        animation-name: expandWidthYellow, expandWidthBlue;
                    }
                    @keyframes expandWidthYellow { to { width: 6rem; } }
                    @keyframes expandWidthBlue { 100% { width: 6rem; } }
                }
            `}</style>
        </div>
    );
}

export default Hero;