import React from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import EmployeeOverview from '../Component/Employee/EmployeeOverview';
import HowItWorks from '../Component/Employee/Howitworks';
import ComparisonSection from '../Component/Employee/ComparisonSection';
import Testimonials from '../Component/Employee/Testimonial';
import ROICalculator from '../Component/Employee/ROiCalculator';
import UntappedLandingPage from '../Component/Employee/ROiCalculator';
import UntappedHero from '../Component/Employee/UntappedHero';

const Employee = () => {
    return (
        <div>
            <Navbar/>
            <EmployeeOverview/>
            <HowItWorks/>
            <ComparisonSection/>
            <Testimonials/>
            <UntappedLandingPage/>
            <UntappedHero/>
            <Footer/>
        </div>
    );
};

export default Employee;