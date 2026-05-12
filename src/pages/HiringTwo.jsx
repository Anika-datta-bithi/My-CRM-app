import React from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import HiringHeroTwo from '../Component/Employee/Hiring/HiringHeroTwo';
import HiringContent from '../Component/Employee/Hiring/HiringContent';
import HiringMyth from '../Component/Employee/Hiring/HiringMyth';
import UntappedFeatures from '../Component/Employee/Hiring/UntappedFeatures';

const HiringTwo = () => {
    return (
        <div>
            <Navbar/>
            <HiringContent/>
            <HiringHeroTwo/>
            <HiringMyth/>
            <UntappedFeatures/>
            <Footer/>
        </div>
    );
};

export default HiringTwo;