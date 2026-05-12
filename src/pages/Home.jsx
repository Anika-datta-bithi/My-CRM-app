import React from 'react';
import Navbar from '../Component/Navbar';
import Hero from '../Component/Hero';
import Breadcrumb from '../Component/BreadCrumb';
import CareNeeds from '../Component/CareNeeds';
import DefaultData from '../Component/DefaultData';
import BookDemo from '../Component/BookDEmo';
import Footer from '../Component/Footer';

const Home = () => {
    return (
        <div>
            <Navbar/>
            <Hero/>
            <Breadcrumb/>
            <CareNeeds/>
            <DefaultData/>
            <BookDemo/>
            <Footer/>
        </div>
    );
};

export default Home;