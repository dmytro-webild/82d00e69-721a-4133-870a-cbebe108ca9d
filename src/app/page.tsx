"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import PricingCardThree from "@/components/sections/pricing/PricingCardThree";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterCard from "@/components/sections/footer/FooterCard";
import {
  Sparkles,
  Heart,
  Leaf,
  Zap,
  Brain,
  Shield,
  Moon,
  Smile,
  Facebook,
  Instagram,
  Mail,
} from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="mediumLargeSizeMediumTitles"
      background="circleGradient"
      cardStyle="outline"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Javanese Reflexology"
          navItems={[
            { name: "About", id: "about" },
            { name: "Benefits", id: "benefits" },
            { name: "Techniques", id: "techniques" },
            { name: "Testimonials", id: "testimonials" },
          ]}
          button={{
            text: "Book Your Session",            href: "contact"}}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Healing Through Ancient Javanese Reflexology Wisdom"
          description="Experience time-honored reflexology techniques rooted in Javanese tradition. Restore balance, reduce pain, and reconnect with natural wellness."
          tag="Traditional Healing"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "animated-grid" }}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-woman-doing-foot-massage-spa_1150-3096.jpg"
          imageAlt="Traditional Javanese reflexology healing practice"
          buttons={[
            { text: "Book Your Session", href: "contact" },
            { text: "Learn More", href: "benefits" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Our Practice"
          tagIcon={Heart}
          title="Rooted in Centuries of Javanese Healing Tradition"
          description="Master Practitioner"
          subdescription="East Java Wellness Center"
          icon={Leaf}
          imageSrc="http://img.b2bpic.net/free-photo/osteopathy-patoient-getting-tretment-massage_23-2149159151.jpg"
          imageAlt="Master reflexology practitioner with decades of experience"
          mediaAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="benefits" data-section="benefits">
        <FeatureBorderGlow
          features={[
            {
              icon: Zap,
              title: "Pain Relief & Management",              description: "Reduce chronic pain, migraines, and inflammation through targeted pressure point therapy that activates your body's natural healing response."},
            {
              icon: Brain,
              title: "Stress & Anxiety Reduction",              description: "Calm your nervous system and release tension through ancient techniques that promote deep relaxation and mental clarity."},
            {
              icon: Heart,
              title: "Improved Circulation",              description: "Enhance blood flow and oxygen delivery throughout your body, supporting cardiovascular health and vitality."},
            {
              icon: Shield,
              title: "Immune System Boost",              description: "Strengthen your body's natural defenses and support overall wellness through stimulation of reflex points connected to immune function."},
            {
              icon: Moon,
              title: "Better Sleep Quality",              description: "Restore healthy sleep patterns and wake refreshed through reflexology's balancing effects on your circadian rhythm."},
            {
              icon: Smile,
              title: "Enhanced Overall Wellness",              description: "Experience improved energy, better digestion, hormonal balance, and a greater sense of physical and emotional well-being."},
          ]}
          title="Transformative Benefits of Reflexology"
          description="Discover how traditional reflexology addresses modern wellness challenges and restores your body's natural balance."
          tag="Proven Results"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="techniques" data-section="techniques">
        <ProductCardThree
          products={[
            {
              id: "1",              name: "Foot Reflexology",              price: "Foundational",              imageSrc: "http://img.b2bpic.net/free-vector/palmistry-with-hand_23-2148568245.jpg",              imageAlt: "Traditional foot reflexology therapy zones and technique"},
            {
              id: "2",              name: "Hand Reflexology",              price: "Portable",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-nail-art-presentation_23-2149297959.jpg",              imageAlt: "Hand reflexology pressure point therapy"},
            {
              id: "3",              name: "Ear Reflexology",              price: "Specialized",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-bride-indoors_23-2149721975.jpg",              imageAlt: "Ear reflexology auricular therapy technique"},
            {
              id: "4",              name: "Full Body Integration",              price: "Comprehensive",              imageSrc: "http://img.b2bpic.net/free-photo/woman-receiving-foot-massage-service-from-masseuse-close-up-hand-foot-relax-foot-massage-therapy-service-concept_1150-13727.jpg",              imageAlt: "Complete full-body reflexology healing practice"},
          ]}
          title="Reflexology Techniques"
          description="Explore the traditional Javanese reflexology methods we use to restore your body's natural harmony."
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          testimonials={[
            {
              id: "1",              name: "Siti Rahayu",              handle: "@wellness_local",              testimonial: "After years of chronic back pain, I finally found relief through the master's reflexology practice. The results have been life-changing. Highly recommended!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-smiling-athletic-woman-warming-up-while-exercising-living-room_637285-6208.jpg",              imageAlt: "Siti Rahayu, local wellness client"},
            {
              id: "2",              name: "Michael Thompson",              handle: "@globaltraveler",              testimonial: "During my wellness travels through Java, I discovered authentic reflexology. This wasn't just a treatment—it was a cultural and healing experience I'll never forget.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-park-with-cup-coffee_1139-470.jpg",              imageAlt: "Michael Thompson, wellness tourist"},
            {
              id: "3",              name: "Dr. Eka Saputra",              handle: "@healthpractitioner",              testimonial: "As a health professional, I appreciate the scientific foundation of reflexology combined with Javanese wisdom. My stress levels have decreased significantly.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-vector/flat-travel-agency-instagram-stories-collection_23-2149375350.jpg",              imageAlt: "Dr. Eka Saputra, health professional"},
            {
              id: "4",              name: "Eleanor Davis",              handle: "@naturalhealthseeker",              testimonial: "The reflexology sessions helped me resolve migraines that conventional medicine couldn't. I feel renewed and more connected to my body's natural healing abilities.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-vector/fitness-gym-template-design_23-2150060857.jpg",              imageAlt: "Eleanor Davis, natural health advocate"},
            {
              id: "5",              name: "Rudi Hermawan",              handle: "@sportswellness",              testimonial: "As an athlete, I was skeptical about reflexology, but the improvement in my recovery and overall performance has been remarkable. It's now part of my wellness routine.",              rating: 5,
              icon: Heart,
            },
            {
              id: "6",              name: "Sarah Chen",              handle: "@mindfulnessjourney",              testimonial: "The peaceful environment and expert care made me feel truly relaxed for the first time in years. Reflexology isn't just physical—it's a complete wellness experience.",              rating: 5,
              icon: Sparkles,
            },
          ]}
          showRating={true}
          title="What Our Clients Say"
          description="Real stories from locals and wellness travelers whose lives have been transformed by traditional Javanese reflexology."
          tag="Testimonials"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          plans={[
            {
              id: "1",              price: "150,000 IDR",              name: "Single Session",              buttons: [
                { text: "Book Now", href: "contact" },
                { text: "Learn More", href: "#" },
              ],
              features: [
                "60-minute full foot reflexology session",                "Initial consultation and assessment",                "Customized treatment plan discussion",                "Peaceful healing environment"],
            },
            {
              id: "2",              badge: "Most Popular",              badgeIcon: Sparkles,
              price: "420,000 IDR",              name: "Wellness Package",              buttons: [
                { text: "Book Now", href: "contact" },
                { text: "Learn More", href: "#" },
              ],
              features: [
                "4 sessions (60 minutes each)",                "Combination of foot and hand reflexology",                "Progressive wellness tracking",                "10% savings vs. single sessions",                "Priority booking access"],
            },
            {
              id: "3",              price: "720,000 IDR",              name: "Transformation Program",              buttons: [
                { text: "Book Now", href: "contact" },
                { text: "Learn More", href: "#" },
              ],
              features: [
                "8 sessions (60 minutes each)",                "Full-body reflexology integration",                "Detailed wellness assessment",                "20% savings vs. single sessions",                "Preferred practitioner availability",                "Home care guidance included"],
            },
          ]}
          title="Wellness Investment Plans"
          description="Choose the reflexology package that best supports your healing journey and wellness goals."
          tag="Transparent Pricing"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          faqs={[
            {
              id: "1",              title: "What is traditional Javanese reflexology?",              content: "Traditional Javanese reflexology is an ancient healing practice that stimulates specific pressure points on the feet, hands, and ears to promote healing and balance throughout the body. It's based on the principle that these reflex points correspond to different organs and systems, and by applying pressure, we can encourage the body's natural healing response."},
            {
              id: "2",              title: "Is reflexology safe for everyone?",              content: "Reflexology is generally safe and beneficial for most people. However, we recommend consulting with us beforehand if you have conditions like thrombosis, foot injuries, or are pregnant. Our practitioners will discuss any concerns and tailor the treatment to your specific needs."},
            {
              id: "3",              title: "How many sessions will I need to see results?",              content: "Results vary by individual. Some clients experience relief after a single session, while others benefit from a series of treatments. We recommend starting with at least 4 sessions (our Wellness Package) to allow your body to respond and integrate the healing benefits. Many clients continue regular sessions for ongoing wellness maintenance."},
            {
              id: "4",              title: "What should I expect during my first session?",              content: "Your first session begins with a consultation where we discuss your health history, wellness goals, and any specific concerns. You'll then recline comfortably as we perform a thorough reflexology treatment lasting about 60 minutes. Many clients experience deep relaxation and may even fall asleep during the session."},
            {
              id: "5",              title: "How is this different from a regular foot massage?",              content: "While reflexology may involve massage-like techniques, it's fundamentally different. Reflexology focuses on specific pressure points and reflex zones with therapeutic intent, working to stimulate the body's healing systems. A regular massage is primarily focused on muscle relaxation. Our reflexology is based on ancient wisdom and years of specialized training."},
            {
              id: "6",              title: "Are there any side effects?",              content: "Reflexology is generally well-tolerated. Some clients may experience mild detoxification effects like increased urination or slight fatigue as the body begins its healing process. These typically pass within 24 hours and indicate the treatment is working. Drinking plenty of water post-session helps support the detoxification process."},
            {
              id: "7",              title: "Can reflexology help with specific conditions?",              content: "While reflexology is a wellness practice that supports overall health, it has been reported by clients to help with pain management, stress reduction, sleep issues, circulation, and general well-being. We encourage you to discuss your specific concerns during your consultation so we can tailor treatment accordingly."},
            {
              id: "8",              title: "How should I prepare for my appointment?",              content: "Wear comfortable, loose clothing and arrive 10 minutes early for your first appointment. Avoid eating a heavy meal 2 hours before your session. Remove any nail polish so we can properly assess your feet. After the session, rest if possible and drink plenty of water to support your body's healing response."},
          ]}
          title="Frequently Asked Questions"
          description="Get answers about reflexology, our practice, and what to expect from your healing journey."
          tag="Help & Support"
          textboxLayout="default"
          faqsAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Book Your Healing Session Today"
          description="Schedule your reflexology appointment and begin your journey toward wellness, balance, and natural healing. We welcome both local clients and wellness travelers."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Full Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Your Phone Number", required: true },
            { name: "sessionType", type: "text", placeholder: "Preferred Session Type", required: false },
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us about your wellness goals and any specific concerns...",            rows: 5,
            required: true,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/spa-treatment-dark-wall_176420-8807.jpg"
          imageAlt="Peaceful healing environment for reflexology"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          buttonText="Schedule Your Session"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Javanese Reflexology"
          copyrightText="© 2025 Traditional Javanese Reflexology Practice. All rights reserved. Healing wisdom passed down through generations."
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Follow us on Facebook" },
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Follow us on Instagram" },
            { icon: Mail, href: "mailto:contact@reflexology.local", ariaLabel: "Email us" },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
