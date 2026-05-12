import React from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import Overview from '../Component/ForOrganization/Overview';
import BreadcrumbOverview from '../Component/BreadCrumbOverview';
import HeroOverview from '../Component/ForOrganization/HeroOverview';
import Management from '../Component/ForOrganization/Management';
import Ecosystem from '../Component/ForOrganization/Ecosystem';
import EcosystemExtended from '../Component/ForOrganization/EcoSystemExtended';
import ProcessSteps from '../Component/ForOrganization/ProcessSteps';
import AboutStory from '../Component/ForOrganization/AboutStory';
import Impact from '../Component/ForOrganization/Impact';
import ImpactAndTrust from '../Component/ForOrganization/Impact';


const OverviewDetails = () => {
    return (
        <div>
            <Navbar/>
            <Overview/>
            <BreadcrumbOverview/>
            <HeroOverview/>
            <Management/>
            <Ecosystem/>
            <EcosystemExtended/>
            <ProcessSteps/>
            <AboutStory/>
            <ImpactAndTrust/>
            <Footer/>
        </div>
    );
};

export default OverviewDetails;