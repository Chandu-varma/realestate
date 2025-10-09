import {
  Heart,
  HeartPulse,
  Scan,
  Baby,
  FileSearch,
  TrendingUp,
  Waves,
  Users,
  TestTube,
  Syringe,
  CircleDot,
  Dna,
} from "lucide-react";
import type { NavLink, Service, Doctor, Review } from "./types";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/risk-calculator", label: "Risk Calculator" },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/about", label: "About Us" },
  { href: "/reviews", label: "Reviews" },
];

export const SERVICES: Service[] = [
  {
    slug: "pelvic-scan",
    title: "Pelvic Scan",
    description: "Comprehensive imaging of the female pelvic organs.",
    longDescription: "Our pelvic ultrasound scan provides detailed images of the uterus, ovaries, and surrounding tissues. It's a non-invasive procedure essential for assessing pelvic health, diagnosing conditions, and monitoring treatments.",
    benefits: [
      "Detects cysts, fibroids, and other abnormalities.",
      "Assesses the lining of the uterus.",
      "Monitors ovarian health and function.",
      "Painless and non-invasive procedure."
    ],
    icon: Scan,
    image: "service-pelvic-scan",
    imageHint: "ultrasound scan"
  },
  {
    slug: "follicular-study",
    title: "Follicular Study",
    description: "Tracking ovarian follicle development for fertility.",
    longDescription: "Follicular tracking is a series of ultrasound scans to monitor the development of ovarian follicles. This study is crucial for couples undergoing fertility treatment, as it helps determine the optimal time for conception.",
    benefits: [
      "Pinpoints ovulation timing for fertility treatments.",
      "Monitors response to fertility medications.",
      "Increases chances of successful conception.",
      "Provides valuable data for IVF and IUI cycles."
    ],
    icon: CircleDot,
    image: "service-follicular-study",
    imageHint: "ovary follicles"
  },
  {
    slug: "viability-scan",
    title: "Viability Scan",
    description: "Early pregnancy scan to confirm viability and dating.",
    longDescription: "The viability scan, typically performed between 6-10 weeks, confirms your pregnancy, detects the fetal heartbeat, and provides an accurate estimated due date. It offers early reassurance and essential information for your pregnancy journey.",
    benefits: [
      "Confirms fetal heartbeat and viability.",
      "Provides an accurate gestational age and due date.",
      "Detects multiple pregnancies (twins, triplets).",
      "Offers early peace of mind to expectant parents."
    ],
    icon: HeartPulse,
    image: "service-viability-scan",
    imageHint: "early pregnancy"
  },
  {
    slug: "nt-scan",
    title: "NT Scan & Aneuploidy Risk",
    description: "First-trimester screening for chromosomal abnormalities.",
    longDescription: "The Nuchal Translucency (NT) scan is a key part of first-trimester screening. Performed between 11-14 weeks, it measures the fluid at the back of the fetus's neck. Combined with a blood test and our AI-powered risk assessment, it provides an early indication of the risk for Down syndrome and other aneuploidies.",
    benefits: [
      "Early, non-invasive risk assessment for chromosomal conditions.",
      "High detection rate for Trisomy 21, 18, and 13.",
      "Includes a basic anatomy check of the fetus.",
      "Guides decisions on further diagnostic testing."
    ],
    icon: Baby,
    image: "service-nt-scan",
    imageHint: "fetus ultrasound"
  },
  {
    slug: "tiffa-scan",
    title: "TIFFA Scan",
    description: "Detailed mid-pregnancy anomaly scan.",
    longDescription: "The Targeted Imaging for Fetal Anomalies (TIFFA) scan, or anomaly scan, is performed around 18-22 weeks. This is a head-to-toe examination of your baby to check for structural abnormalities and ensure all organs are developing correctly.",
    benefits: [
      "Thoroughly assesses fetal anatomy and organ development.",
      "Detects a wide range of structural abnormalities.",
      "Checks placental position and amniotic fluid levels.",
      "Provides reassurance about your baby's health."
    ],
    icon: FileSearch,
    image: "service-tiffa-scan",
    imageHint: "fetus anatomy"
  },
  {
    slug: "fetal-echocardiography",
    title: "Fetal Echocardiography",
    description: "Specialized ultrasound of the fetal heart.",
    longDescription: "Fetal Echocardiography is a detailed ultrasound performed by a specialist to examine the structure and function of your baby's heart before birth. It's recommended for high-risk pregnancies or if a potential heart issue is suspected on a routine scan.",
    benefits: [
      "Detects congenital heart defects (CHDs) before birth.",
      "Allows for planning of delivery and postnatal care.",
      "Provides detailed information on heart structure and blood flow.",
      "Offers counseling and support for families."
    ],
    icon: Heart,
    image: "service-fetal-echocardiography",
    imageHint: "fetal heart"
  },
  {
    slug: "growth-scan",
    title: "Growth Scan",
    description: "Monitoring your baby's growth in the third trimester.",
    longDescription: "Growth scans are performed in the third trimester to monitor your baby's size, position, and well-being. We measure the head, abdomen, and thigh bone to estimate fetal weight and assess the amniotic fluid and placental function.",
    benefits: [
      "Monitors fetal growth and estimates weight.",
      "Assesses baby's well-being and position.",
      "Checks amniotic fluid levels.",
      "Identifies potential growth restrictions or large babies."
    ],
    icon: TrendingUp,
    image: "service-growth-scan",
    imageHint: "fetus measurement"
  },
  {
    slug: "fetal-dopplers",
    title: "Fetal Dopplers",
    description: "Assessing blood flow to and from the baby.",
    longDescription: "Fetal Doppler studies are a specialized type of ultrasound that measures blood flow in key vessels, such as the umbilical cord and the baby's brain. This helps assess if the baby is receiving enough oxygen and nutrients from the placenta.",
    benefits: [
      "Evaluates placental function and fetal well-being.",
      "Key tool in managing high-risk pregnancies.",
      "Non-invasively assesses for fetal distress.",
      "Helps time delivery in growth-restricted babies."
    ],
    icon: Waves,
    image: "service-fetal-dopplers",
    imageHint: "blood flow"
  },
  {
    slug: "genetic-counseling",
    title: "Genetic Counseling",
    description: "Expert guidance on genetic risks and test results.",
    longDescription: "Our certified genetic counselors provide support and information to families who have concerns about genetic conditions. We help you understand complex genetic information, interpret test results, and make informed decisions about your pregnancy.",
    benefits: [
      "Personalized risk assessment for genetic conditions.",
      "Clear explanation of screening and diagnostic tests.",
      "Support in decision-making based on test results.",
      "Emotional support and connection to resources."
    ],
    icon: Users,
    image: "service-genetic-counseling",
    imageHint: "family counseling"
  },
  {
    slug: "screening-tests",
    title: "Screening Tests",
    description: "Non-invasive tests to assess risks for common conditions.",
    longDescription: "We offer a range of advanced screening tests, including Non-Invasive Prenatal Testing (NIPT), which analyzes fetal DNA from a maternal blood sample. These tests provide a highly accurate risk assessment for common chromosomal conditions.",
    benefits: [
      "High accuracy for Down syndrome screening.",
      "Non-invasive, requiring only a maternal blood sample.",
      "Can be performed from as early as 10 weeks.",
      "Reduces the need for more invasive procedures."
    ],
    icon: TestTube,
    image: "service-screening-tests",
    imageHint: "lab test"
  },
  {
    slug: "invasive-testing",
    title: "Invasive Testing",
    description: "Diagnostic procedures like CVS and Amniocentesis.",
    longDescription: "For a definitive diagnosis of a chromosomal or genetic condition, we perform invasive procedures like Chorionic Villus Sampling (CVS) or Amniocentesis. These tests are performed with the utmost care and precision by our experienced specialists.",
    benefits: [
      "Provides a definitive diagnosis (over 99% accuracy).",
      "CVS allows for earlier diagnosis in the first trimester.",
      "Amniocentesis is a safe procedure in the second trimester.",
      "Enables informed decision-making and future planning."
    ],
    icon: Syringe,
    image: "service-invasive-testing",
    imageHint: "medical procedure"
  },
];

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Evelyn Reed",
    specialty: "Fetal Medicine Specialist, Lead Consultant",
    bio: "With over 20 years of experience, Dr. Reed is a pioneer in fetal diagnostics and therapy. She is renowned for her expertise in fetal echocardiography and her compassionate approach to patient care.",
    image: "doctor-1",
    imageHint: "doctor portrait"
  },
  {
    name: "Dr. Benjamin Carter",
    specialty: "Consultant in Obstetrics & Fetal Medicine",
    bio: "Dr. Carter specializes in high-risk pregnancies and multiple gestations. His research in fetal growth restriction has been published internationally, and he is a trusted expert in fetal Doppler studies.",
    image: "doctor-2",
    imageHint: "doctor portrait"
  },
  {
    name: "Dr. Olivia Chen",
    specialty: "Genetic Counselor",
    bio: "Dr. Chen holds a Ph.D. in Medical Genetics and provides invaluable support to families navigating complex genetic information. She is dedicated to empowering patients with knowledge and understanding.",
    image: "doctor-3",
    imageHint: "doctor portrait"
  },
];

export const REVIEWS: Review[] = [
  {
    name: "Sarah & Tom L.",
    quote: "The entire team at FetalMed Solutions was incredible. Dr. Reed's expertise and calm demeanor put us at ease during a stressful time. We felt so supported and well-informed throughout our journey.",
    rating: 5,
  },
  {
    name: "Priya K.",
    quote: "I was referred for a fetal echo, and the care I received was exceptional. They explained everything clearly and patiently answered all my questions. I'm so grateful for their professionalism and kindness.",
    rating: 5,
  },
  {
    name: "Emily R.",
    quote: "The genetic counseling session was immensely helpful. It clarified so many of our doubts and helped us make decisions that felt right for our family. We can't thank them enough.",
    rating: 5,
  },
  {
    name: "James and Anna P.",
    quote: "From the first viability scan to the final growth check, we felt we were in the best hands. The technology is top-notch, but it's the human touch that truly makes this place special.",
    rating: 5,
  },
  {
    name: "Maria G.",
    quote: "The Aneuploidy Risk Tool on their website was a great first step, and the follow-up NT scan was handled with such care. It's a clinic that truly blends technology with compassion.",
    rating: 5,
  },
];


export const ABOUT_HOSPITAL = {
    mission: "To provide the highest standard of fetal care through advanced diagnostics, expert knowledge, and compassionate support, empowering families to make informed decisions for a healthy future.",
    vision: "To be a leading center of excellence in fetal medicine, recognized for our clinical innovation, patient-centered approach, and commitment to the well-being of every mother and child.",
    values: [
        {
            title: "Compassion",
            description: "We approach every patient with empathy, understanding, and kindness."
        },
        {
            title: "Excellence",
            description: "We are committed to the highest standards of medical care and continuous learning."
        },
        {
            title: "Integrity",
            description: "We operate with transparency, honesty, and a strong ethical foundation."
        },
        {
            title: "Innovation",
            description: "We embrace cutting-edge technology and research to improve patient outcomes."
        }
    ]
}
