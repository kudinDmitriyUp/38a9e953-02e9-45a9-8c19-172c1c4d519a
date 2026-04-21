import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesTimelineCards from '@/components/sections/features/FeaturesTimelineCards';
import FooterBrandReveal from '@/components/sections/footer/FooterBrandReveal';
import HeroBillboardTiltedCarousel from '@/components/sections/hero/HeroBillboardTiltedCarousel';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import NavbarCentered from '@/components/ui/NavbarCentered';
import ProductRatingCards from '@/components/sections/product/ProductRatingCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import { Award, Heart, Shield } from "lucide-react";

export default function App() {
  return (
    <>
  <div id="nav" data-section="nav">
      <NavbarCentered
      logo="PawsHome"
      navItems={[
        {
          name: "Adopt",
          href: "#adopt",
        },
        {
          name: "About",
          href: "#about",
        },
        {
          name: "Donate",
          href: "#donate",
        },
        {
          name: "Contact",
          href: "#contact",
        },
      ]}
      ctaButton={{
        text: "Volunteer",
        href: "#contact",
      }}
    />
  </div>

  <div id="adopt" data-section="adopt">
      <HeroBillboardTiltedCarousel
      tag="Find Your Best Friend"
      title="Make a Difference, Adopt Today"
      description="Every pet in our care is waiting for a loving family. Join us in providing a second chance to animals in need of affection and a permanent home."
      primaryButton={{
        text: "See Adoptable Pets",
        href: "#adopt",
      }}
      secondaryButton={{
        text: "Learn More",
        href: "#about",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-farm-worker-with-her-dog_181624-44202.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cute-cat-spending-time-outdoors_23-2150649147.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-cute-golden-retriever-puppy-curiously-looking-camera_181624-15694.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-petting-big-rescue-dog-adoption-shelter_23-2148683034.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-holding-cute-dog_23-2148415187.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-girl-with-her-dog-looking-through-transparent-glass-door_23-2147824119.jpg",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutFeaturesSplit
      tag="Our Mission"
      title="Caring for Every Paw"
      description="We are committed to the health, happiness, and well-being of every abandoned animal. Our facility provides round-the-clock care, rehabilitation, and social integration to prepare them for their new life."
      items={[
        {
          icon: Heart,
          title: "Compassionate Care",
          description: "Experienced staff and volunteers dedicated to individualized animal care.",
        },
        {
          icon: Shield,
          title: "Safe Haven",
          description: "A secure environment with professional facilities and medical support.",
        },
        {
          icon: Award,
          title: "Quality Standards",
          description: "Exceeding safety protocols for animal rescue and welfare.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/smiley-woman-animal-shelter-holding-dog-up-adoption_23-2148682931.jpg"
    />
  </div>

  <div id="features" data-section="features">
      <FeaturesTimelineCards
      tag="What We Provide"
      title="Comprehensive Shelter Services"
      description="From health checkups to socialization, we handle all aspects of animal rehabilitation before they meet you."
      items={[
        {
          title: "Veterinary Care",
          description: "All pets are spayed, neutered, and vaccinated.",
          imageSrc: "http://img.b2bpic.net/free-photo/veterinarian-examining-cat-s-teeth-mouth-vet-clinic_613910-21630.jpg",
        },
        {
          title: "Socialization",
          description: "Positive reinforcement and gentle play for better manners.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-happy-dog-owner-man-with-his-pet-giving-treat-spending-time-animalfriendly-cafe-coworking-space_1258-314427.jpg",
        },
        {
          title: "Transport",
          description: "Safe transfer services for pets to new, loving homes.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-women-kissing-dog_23-2148977445.jpg",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductRatingCards
      tag="Shelter Supplies"
      title="Recommended Essentials"
      description="Equip yourself with the best tools to keep your new companion happy and comfortable."
      products={[
        {
          brand: "PetNutri",
          name: "Premium Dog Kibble",
          price: "$35.00",
          rating: 5,
          reviewCount: "1.2k",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-different-sugar-candies-inside-little-pots-black_140725-103995.jpg",
        },
        {
          brand: "PlayPaw",
          name: "Cat Teaser Toy",
          price: "$12.00",
          rating: 4,
          reviewCount: "890",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-pet-accessories_23-2150960023.jpg",
        },
        {
          brand: "WalkSafe",
          name: "Blue Nylon Leash",
          price: "$25.00",
          rating: 5,
          reviewCount: "450",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-shot-cute-domestic-black-mouth-cur_181624-59868.jpg",
        },
        {
          brand: "ScratchKing",
          name: "Cat Scratching Post",
          price: "$45.00",
          rating: 4,
          reviewCount: "320",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-cat-with-owner_23-2149216383.jpg",
        },
        {
          brand: "TreatBuddy",
          name: "Training Reward Pack",
          price: "$15.00",
          rating: 5,
          reviewCount: "1.5k",
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-pads-cornflakes-white-bowl-stone-background-high-quality-photo_114579-86682.jpg",
        },
        {
          brand: "CozySleep",
          name: "Large Orthopedic Bed",
          price: "$65.00",
          rating: 5,
          reviewCount: "780",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-cute-dog-making-mess_23-2149544940.jpg",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricsMediaCards
      tag="Our Impact"
      title="Success Stories"
      description="We are proud of the lives we've helped change since our inception."
      metrics={[
        {
          value: "2,500+",
          title: "Animals Adopted",
          description: "Giving pets a second chance.",
          imageSrc: "http://img.b2bpic.net/free-photo/yellow-block-arrows-pointing-up_23-2148456076.jpg",
        },
        {
          value: "150+",
          title: "Staff & Volunteers",
          description: "Committed to caring for the voiceless.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-team-leader-assisting-worker-ai-software-development-agency_482257-118778.jpg",
        },
        {
          value: "12+",
          title: "Years of Rescue",
          description: "Serving the community for over a decade.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-editor-uses-digital-interface-design-apartment-floor-plan_482257-119122.jpg",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialTrustCard
      quote="Finding our best friend at PawsHome has been the highlight of our year! The team made the adoption process so easy and supportive."
      rating={5}
      author="The Johnson Family"
      avatars={[
        {
          name: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/friendship-concept-smiling-beautiful-young-woman-carries-her-pug-dog-spends-free-time-with-favorite-pet-wears-casual-jumper-isolated-brown-background-domestic-animal-with-its-caring-owner_273609-61438.jpg",
        },
        {
          name: "Mike D.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-family-enjoying-trips_23-2149176492.jpg",
        },
        {
          name: "Emily R.",
          imageSrc: "http://img.b2bpic.net/free-photo/dog-training-man-training-his-dog-park_259150-57194.jpg",
        },
        {
          name: "David K.",
          imageSrc: "http://img.b2bpic.net/free-photo/parent-spending-quality-time-with-their-children_23-2149082068.jpg",
        },
        {
          name: "Linda M.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-carrying-dog-bag_52683-123652.jpg",
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      tag="Common Questions"
      title="Adoption Process FAQ"
      description="Have questions about how to adopt? We have the answers to help make the process smooth."
      items={[
        {
          question: "What is the adoption process?",
          answer: "Browse, apply, meet, and bring your new friend home after a quick background check.",
        },
        {
          question: "Are animals vaccinated?",
          answer: "All pets are fully vaccinated and spayed/neutered before adoption.",
        },
        {
          question: "Can I volunteer?",
          answer: "Absolutely! We always need passionate helpers for animal socialization.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/girl-plays-with-domestic-rabbit-street-pet-concept_169016-62052.jpg"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      tag="Stay Informed"
      title="Join Our Mailing List"
      description="Receive updates about adoptable pets, community events, and shelter news directly in your inbox."
      inputPlaceholder="Enter your email address"
      buttonText="Subscribe Now"
      termsText="By subscribing, you agree to receive pet adoption updates."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBrandReveal
      brand="PawsHome"
      columns={[
        {
          items: [
            {
              label: "Adoptable Pets",
              href: "#adopt",
            },
            {
              label: "Our Mission",
              href: "#about",
            },
            {
              label: "Volunteer",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
    </>
  );
}
