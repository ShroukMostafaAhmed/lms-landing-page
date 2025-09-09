import React from 'react';
import Header from "./Components/main/Header.jsx";
import Hero from "./Components/main/Hero.jsx";
import WhyUs from "./Components/main/WhyUs.jsx";
import EducationStages from "./Components/main/EducationStages.jsx";
import SubscriptionPlans from "./Components/main/SubscriptionPlans/SubscriptionPlans.jsx";
import Footer from "./Components/main/Footer.jsx";

function App() {
    return (
        <>
            <Header/>

            <div id="hero">
                <Hero/>
            </div>

            <div id="whyUs">
                <WhyUs/>
            </div>

            <div id="education">
                <EducationStages/>
            </div>

            <div id="subs">
                <SubscriptionPlans/>
            </div>

            <div>
                <Footer/>
            </div>
        </>
    );
}

export default App;