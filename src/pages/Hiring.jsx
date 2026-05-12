import React from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import HiringHero from '../Component/Employee/Hiring/HiringHero';
import HiringContent from '../Component/Employee/Hiring/HiringContent';
import HiringMyth from '../Component/Employee/Hiring/HiringMyth';
import UntappedFeatures from '../Component/Employee/Hiring/UntappedFeatures';
import HiringHeroTwo from '../Component/Employee/Hiring/HiringHeroTwo';

const Hiring = () => {
    return (
        <div>
            <Navbar/>
            <HiringHero/>
            <HiringContent/>
            <HiringMyth/>
            <UntappedFeatures/>
            <HiringHeroTwo/>
            <Footer/>
        </div>
    );
};

export default Hiring;