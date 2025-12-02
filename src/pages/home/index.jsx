import React from 'react'
import TopNavBar from '../../components/top-navbar'
import HeroSection from '../../components/hero-section'
import AboutSection from '../../components/about-section'
import ServicesSection from '../../components/services-section'
import OurWorkSection from '../../components/our-work'
import OurAchievements from '../../components/our-achievements'
import Testimonials from '../../components/testimonials'
import OurBlogsSection from '../../components/our-blogs'
import OurStudio from '../../components/our-studio'
import Footer from '../../components/footer'
import ContactForm from '../../components/contact-section'







function HomePage() {
  return (
    <div>
      <TopNavBar />
      <HeroSection/>
      <ContactForm/>
      <AboutSection/>
      <ServicesSection/>
      <OurWorkSection/>
      <OurAchievements/>
      <Testimonials/>
      <OurBlogsSection/>
      <OurStudio/>
      <Footer/>
      
      
    </div>
  )
}

export default HomePage
