"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Leaf, Sparkles, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLarge"
        background="none"
        cardStyle="layered-gradient"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Green Guard Landscaping"
      button={{
        text: "Call Now",
        href: "tel:+13472376420",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Green Guard Landscaping: Your Lawn, Our Passion"
      description="Experience the difference with Boca Raton's top-rated lawn care service. We bring professionalism, reliability, and top-of-the-line electric equipment to make your lawn look amazing. Get a free quote today!"
      buttons={[
        {
          text: "Get a Free Quote",
          href: "#contact",
        },
        {
          text: "Call Now",
          href: "tel:+13472376420",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-shot-stone-building-with-lovely-yard-blue-sky-punta-de-lobos-chile_181624-13685.jpg?_wi=1"
      imageAlt="Lush green lawn with professional landscaping equipment"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-caucasian-guy-dating-afro-american-girl_1262-19996.jpg",
          alt: "Happy customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-black-woman-stylish-sweatshirt-looks-delightfully-male-basketball-player_273609-18081.jpg",
          alt: "Happy customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-portrait-enthusiastic-handsome-young-teenage-guy-college-student-recommend-awesome-course_1258-109366.jpg",
          alt: "Happy customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-pretty-curly-haired-lady-showing-thumb-up-park_1262-20821.jpg",
          alt: "Happy customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/african-american-caucasian-couple-hugging-happily-indoors-newly-purchased-home-joyful-moment_482257-134711.jpg",
          alt: "Happy customer 5",
        },
      ]}
      avatarText="Trusted by 200+ local homeowners"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Eco-Friendly",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Quiet Service",
          icon: Star,
        },
        {
          type: "text-icon",
          text: "Expert Team",
          icon: Users,
        },
        {
          type: "text-icon",
          text: "Satisfaction Guaranteed",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Boca Raton's Best",
          icon: Award,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Dedicated to Pristine Landscapes"
      description={[
        "At Green Guard Landscaping, we believe a beautiful lawn is more than just grass – it's a reflection of your home and a space for life to thrive. For years, we've served the Boca Raton community with unparalleled lawn care, committed to sustainability, efficiency, and stunning results. Our expert team uses cutting-edge electric equipment, ensuring a quiet, eco-friendly, and spotless service every time.",
        "We pride ourselves on our professionalism and attention to detail, leaving no leaf unturned. With Green Guard, you can always expect reliable service, incredible customer care, and a vibrant, healthy lawn that stands out.",
      ]}
      buttons={[
        {
          text: "Our Services",
          href: "#services",
        },
      ]}
      showBorder={false}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Weekly Lawn Mowing",
          description: "Keep your lawn perfectly manicured with our regular, noiseless electric mowing service. Enjoy a consistently neat appearance.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-creative-male-gardener-shaping-spiral-from-thuja-with-hedge-trimmer-back-yard-side-view_7502-10484.jpg?_wi=1",
          imageAlt: "Electric lawn mower in action",
        },
        {
          title: "Hedge Trimming & Shaping",
          description: "Expert trimming to enhance the beauty and health of your shrubs and hedges, maintaining their ideal shape and size.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-bearded-gardener-standing-carrying-modern-hand-hedge-trimmer-park-low-angle-view_7502-10140.jpg",
          imageAlt: "Gardener trimming hedges",
        },
        {
          title: "Fertilization & Weed Control",
          description: "Customized plans to nourish your lawn and effectively manage weeds, promoting robust growth and a vibrant green color.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-harvesting-vegetables_23-2148568621.jpg",
          imageAlt: "Lawn being fertilized",
        },
        {
          title: "Irrigation System Maintenance",
          description: "Ensure your lawn receives optimal hydration with our precise irrigation checks and repair services, saving water and promoting health.",
          imageSrc: "http://img.b2bpic.net/free-photo/sports-news-concept-collage_23-2149876529.jpg",
          imageAlt: "Irrigation system spraying water",
        },
        {
          title: "Landscape Design & Installation",
          description: "Transform your outdoor space with our creative design solutions, from plant selection to complete garden makeovers.",
          imageSrc: "http://img.b2bpic.net/free-photo/chinese-garden-n-zurich_1112-1143.jpg",
          imageAlt: "Landscape design blueprint",
        },
        {
          title: "Yard Cleanup & Debris Removal",
          description: "Thorough cleanup services, including leaf removal and debris hauling, leaving your property spotless after every visit.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-walking-field_23-2149744255.jpg",
          imageAlt: "Yard being cleaned up",
        },
      ]}
      title="Comprehensive Lawn Care Services"
      description="From routine maintenance to specialized treatments, Green Guard has your outdoor space covered. Our eco-friendly approach ensures a beautiful, healthy lawn year-round."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "rating",
          value: "4.7/5",
          title: "Star Rating",
          description: "From 23+ satisfied customers.",
          imageSrc: "http://img.b2bpic.net/free-photo/five-gold-rating-stars-3d-hand_107791-16392.jpg",
          imageAlt: "Five star rating",
        },
        {
          id: "electric",
          value: "100%",
          title: "Electric Fleet",
          description: "Quiet, eco-friendly operations for a greener Boca Raton.",
          imageSrc: "http://img.b2bpic.net/free-photo/growing-plants-equipment_23-2148928473.jpg",
          imageAlt: "Electric lawn equipment",
        },
        {
          id: "experience",
          value: "Years",
          title: "Of Experience",
          description: "Dedicated service transforming local landscapes.",
          imageSrc: "http://img.b2bpic.net/free-photo/greenhouse-owner-presenting-flowers-options-potential-customer-retailer_158595-6977.jpg",
          imageAlt: "Professional handshake",
        },
      ]}
      title="Our Commitment to Excellence"
      description="We measure our success by the beauty of your lawn and your satisfaction. See the impact of choosing Green Guard Landscaping."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Lawn brought to life!",
          quote: "Green Guard Landscaping brought my lawn to life with their professionalism in landscaping and top of the line equipment, they are a very reliable and always do an amazing job I would really recommend hiring them if you want your lawn to look amazing!!",
          name: "Yaakov",
          role: "Satisfied Customer",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-smiling-curly-woman-showing-devil-horns-sign_74855-3963.jpg",
          imageAlt: "Photo of Yaakov",
        },
        {
          id: "2",
          title: "Spotless and Reliable Service",
          quote: "Green Guard is a pleasure to deal with. Always able to get through to them when I need. My lawn is always left spotless after they come, no bags or leaves left on my lawn (unlike some other companies that will leave the trash for me to take care of). Def will reccomend.",
          name: "Tuvia Polter",
          role: "Residential Client",
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-moving-new-home-together-african-american-couple-with-cardboard-boxes_1157-40328.jpg",
          imageAlt: "Photo of Tuvia Polter",
        },
        {
          id: "3",
          title: "Awesome Job, Noiseless Service!",
          quote: "Green Guard Landscaping did an awesome job mowing my yard. I hired them to do weekly mowing as it came out cheaper than the biweekly. Also, the fact that they are all electric is amazing because it doesn't make any noise. 10/10",
          name: "Aura B",
          role: "Weekly Mowing Client",
          imageSrc: "http://img.b2bpic.net/free-photo/playful-father-son-fighting-grass-park_23-2148207934.jpg",
          imageAlt: "Photo of Aura B",
        },
        {
          id: "4",
          title: "Unmatched Attention to Detail",
          quote: "Our lawn has never looked better! Green Guard's team is incredibly efficient and always goes the extra mile. Their attention to detail is truly unmatched.",
          name: "Sarah L.",
          role: "Happy Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/customer-experience-creative-collage_23-2149371200.jpg",
          imageAlt: "Photo of Sarah L.",
        },
        {
          id: "5",
          title: "Consistently Professional",
          quote: "Reliable, professional, and friendly service every time. It’s a relief to know my lawn is in such capable hands. Highly recommend them for any landscaping needs.",
          name: "Mark T.",
          role: "Valued Customer",
          imageSrc: "http://img.b2bpic.net/free-photo/closeyp-touched-tender-kind-redhead-middleaged-granny-sighing-look-admiration-delight-clasp-hands-heartwarming-lovely-scene-smiling-tilting-head-impressed-satisfied-stand-green-wall_1258-46285.jpg",
          imageAlt: "Photo of Mark T.",
        },
        {
          id: "6",
          title: "Game-Changing Electric Equipment",
          quote: "The electric equipment is a game-changer! So quiet, and they leave absolutely no mess behind. Best lawn care I've ever had in Florida.",
          name: "Jessica R.",
          role: "Eco-Conscious Client",
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-lifestyle-vegetarian-food-close-up-portrait-young-cheerful-bearded-caucasian-man-smiling-working-garden_176420-19950.jpg",
          imageAlt: "Photo of Jessica R.",
        },
      ]}
      title="Hear From Our Happy Clients"
      description="Don't just take our word for it. Our customers consistently praise our professionalism, reliability, and outstanding results."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "essential",
          title: "Essential Care",
          price: "$65",
          period: "per visit",
          features: [
            "Weekly mowing",
            "Edging & trimming",
            "Blowing & debris cleanup",
            "Eco-friendly electric service",
          ],
          button: {
            text: "Choose Essential",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-with-circle-chair_1339-5460.jpg",
          imageAlt: "Outdoor with circle chair",
        },
        {
          id: "premium",
          title: "Premium Plus",
          price: "$95",
          period: "per visit",
          features: [
            "All Essential Care features",
            "Hedge trimming & shaping",
            "Seasonal fertilization",
            "Minor weed control",
          ],
          button: {
            text: "Choose Premium",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-stone-building-with-lovely-yard-blue-sky-punta-de-lobos-chile_181624-13685.jpg?_wi=2",
          imageAlt: "Outdoor with circle chair",
        },
        {
          id: "transformation",
          title: "Total Transformation",
          price: "Custom Quote",
          period: "per project",
          features: [
            "All Premium Plus features",
            "Irrigation system check",
            "Landscape design consultation",
            "Planting & garden bed maintenance",
          ],
          button: {
            text: "Get Custom Quote",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/happy-creative-male-gardener-shaping-spiral-from-thuja-with-hedge-trimmer-back-yard-side-view_7502-10484.jpg?_wi=2",
          imageAlt: "Outdoor with circle chair",
        },
      ]}
      title="Flexible Lawn Care Plans"
      description="Choose the perfect package to keep your lawn in pristine condition, tailored to your needs and budget. All plans include eco-friendly service."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "What areas do you serve?",
          content: "We proudly serve Boca Raton, FL, and surrounding communities. Contact us to confirm service availability in your specific location.",
        },
        {
          id: "faq2",
          title: "Do you use environmentally friendly equipment?",
          content: "Yes, we exclusively use 100% electric lawn care equipment. This means less noise pollution, no harmful emissions, and a cleaner environment for your family and pets.",
        },
        {
          id: "faq3",
          title: "How often do you provide services?",
          content: "We offer flexible scheduling, including weekly and bi-weekly service options. Weekly service often provides a more consistent look and can be more cost-effective in the long run.",
        },
        {
          id: "faq4",
          title: "What if I need a custom landscaping project?",
          content: "Beyond routine care, we offer custom landscape design and installation services. Schedule a consultation to discuss your vision, and we'll bring it to life.",
        },
        {
          id: "faq5",
          title: "How do I get a free quote?",
          content: "You can easily request a free, no-obligation quote by filling out the contact form on our website or by calling us directly at +1 347-237-6420.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-agricultural-engineers-working-greenhouse_1153-4952.jpg"
      imageAlt="Person asking questions in a garden setting"
      mediaAnimation="slide-up"
      mediaPosition="left"
      title="Frequently Asked Questions"
      description="Got questions about our services or scheduling? Find answers to common inquiries here, or contact us directly."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Ready for a Greener Lawn?"
      description="Get in touch today to schedule your free consultation or request a quote. Our friendly team is ready to help you achieve the perfect landscape. For immediate service, call us at +1 347-237-6420."
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Enter your email"
      buttonText="Get a Free Quote"
      termsText="By clicking 'Get a Free Quote' you're confirming that you agree with our Terms and Conditions."
      imageSrc="http://img.b2bpic.net/free-photo/browsing-communication-connection-technology-concept_53876-13806.jpg"
      imageAlt="Phone call and email icons on green background"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Lawn Mowing",
              href: "#services",
            },
            {
              label: "Hedge Trimming",
              href: "#services",
            },
            {
              label: "Fertilization",
              href: "#services",
            },
            {
              label: "Yard Cleanup",
              href: "#services",
            },
          ],
        },
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Our Plans",
              href: "#pricing",
            },
          ],
        },
        {
          items: [
            {
              label: "Get a Quote",
              href: "#contact",
            },
            {
              label: "Call Us: +1 347-237-6420",
              href: "tel:+13472376420",
            },
            {
              label: "Email Us: info@greenguardlandscaping.com",
              href: "mailto:info@greenguardlandscaping.com",
            },
            {
              label: "Boca Raton, FL",
              href: "https://www.google.com/maps/search/4761+NW+2nd+Ave,+Boca+Raton,+FL+33431",
            },
          ],
        },
      ]}
      logoText="Green Guard Landscaping"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
