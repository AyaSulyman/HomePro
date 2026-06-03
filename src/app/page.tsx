"use client"

import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/ProfessionalServices/ProfessionalServices";
import ServiceSection from "@/components/ServiceSection/Service";
import HomeProSection from "@/components/HomeProSection/HomeProSection";
import BlogAndFaqSection from "@/components/BlogAndFaqSection/BlogAndFaqSection";
import FooterSection from "@/components/FooterSection/FooterSection";
import FeaturesSection from "@/components/FeaturesSection/FeaturesSection";
import TestimonialSlider from "@/components/TestimonialSlider/TestimonialSlider";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <ServiceSection/>
      <FeaturesSection/>
      <HomeProSection/>
      <TestimonialSlider/>
      <BlogAndFaqSection/>
      <FooterSection/>
    </>
  );
}