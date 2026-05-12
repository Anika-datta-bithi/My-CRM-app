import React from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import CaseHero from '../Component/Case/CaseStudies';
import CaseHeros from '../Component/Case/CaseHero';
import Features from '../Component/Case/Features';
import ImpactComparison from '../Component/Case/Reason';
import ReasonHero from '../Component/Case/ReasonHero';
import EcosystemOverview from '../Component/Case/ImpactData';
import ReasonCrumb from '../Component/Case/ReasonCrumb';
import Candidates from '../Component/Employee/Hiring/Candidates';

const Case = () => {
    return (
        <div>
            <Navbar/>
            <CaseHero/>
            <CaseHeros/>
            <Features/>
            <ImpactComparison/>
            <ReasonHero/>
            <EcosystemOverview/>
            <ReasonCrumb/>
            <Candidates/>
            <Footer/>
        </div>
    );
};

export default Case;