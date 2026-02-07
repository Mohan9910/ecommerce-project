import React from 'react'
import Hero from '../component/Hero';
import Latestcollection from '../component/Latestcollection';
import Bestseller from '../component/Bestseller';
import Ourpolicy from '../component/Ourpolicy.jsx';
import NewsLetterbox from '../component/NewsLetterbox.jsx';

const Home = () => {
  return (
    <div>
      <Hero/>
      <Latestcollection/>
      <Bestseller/>
      <Ourpolicy/>
      <NewsLetterbox/>
    </div>
  )
};

export default Home;

