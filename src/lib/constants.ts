export const CLINIC_NAME = "Shri Gajanan Multispeciality Clinic";
export const CLINIC_TAGLINE = "Dental | Hair | Skin | Laser";
export const CLINIC_PHONE = "8623950983";
export const CLINIC_PHONE_DISPLAY = "+91 86239 50983";
export const CLINIC_WHATSAPP = "918623950983";

export const BRANCHES = [
  {
    id: "branch-1",
    name: "Hudkeshwar Branch",
    address: "Plot No. 3, Parthi Layout, Tajeshwar Nagar, Hudkeshwar Naka",
    city: "Nagpur",
    state: "Maharashtra",
    pincode: "440034",
    phone: "8623950983",
    mapUrl: "https://maps.google.com/?q=Hudkeshwar+Naka+Nagpur",
  },
  {
    id: "branch-2",
    name: "Manewada Branch",
    address: "4/A, Dyaneshwar Nagar, Manewada Road, Opp. Vairagade Hospital",
    city: "Nagpur",
    state: "Maharashtra",
    pincode: "440024",
    phone: "8623950983",
    mapUrl: "https://maps.google.com/?q=Manewada+Road+Nagpur",
  },
];

export const DOCTORS = [
  {
    id: "doctor-1",
    name: "Dr. Ankit Chichghare",
    qualification: "BDS, PGDFC",
    specialization: "Dental Surgeon & Cosmetic Dentist",
    registrationNo: "A-46681",
    experience: 8,
    bio: "Dr. Ankit Chichghare is an experienced dental surgeon specializing in cosmetic dentistry, implants, and smile design. With over 8 years of expertise, he has transformed thousands of smiles across Nagpur.",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: "doctor-2",
    name: "Dr. Rajnandini Lohakare (Chichghare)",
    qualification: "BDS, PGDFC, MBA-MHA",
    specialization: "Dental Surgeon & Healthcare Administrator",
    registrationNo: "A-46747",
    experience: 7,
    bio: "Dr. Rajnandini combines clinical excellence with healthcare management expertise. Her dual qualification in dentistry and healthcare administration ensures patients receive both world-class care and exceptional experience.",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
  },
];

export const DENTAL_SERVICES = [
  { name: "Root Canal Treatment", icon: "🦷", description: "Advanced painless root canal with latest technology" },
  { name: "Dental Implant", icon: "⚙️", description: "Permanent tooth replacement with titanium implants" },
  { name: "Crown & Bridges", icon: "👑", description: "Restore damaged teeth with ceramic crowns" },
  { name: "Dentures", icon: "🦷", description: "Custom removable or fixed dentures" },
  { name: "Cosmetic Dentistry", icon: "✨", description: "Transform your smile aesthetically" },
  { name: "Orthodontic Treatment", icon: "📐", description: "Braces and aligners for perfect alignment" },
  { name: "Bleaching & Polishing", icon: "⭐", description: "Professional teeth whitening" },
  { name: "Dental X-Rays", icon: "🔍", description: "Digital X-rays for accurate diagnosis" },
  { name: "Tooth Extraction", icon: "🩺", description: "Painless extraction procedures" },
  { name: "Cosmetic Filling", icon: "💎", description: "Tooth-colored composite fillings" },
  { name: "Smile Design", icon: "😁", description: "Complete smile makeover planning" },
  { name: "Gum Surgery", icon: "🩸", description: "Advanced periodontal treatments" },
  { name: "Dental Jewellery", icon: "💍", description: "Tooth gems and jewelry" },
  { name: "Minor Oral Surgery", icon: "🏥", description: "Wisdom tooth and other oral surgeries" },
  { name: "Implant Supported Denture", icon: "🔩", description: "Dentures anchored with implants" },
  { name: "Oral Surgeries", icon: "🩺", description: "Comprehensive oral surgical procedures" },
];

export const SKIN_SERVICES = [
  { name: "Peel Treatment", icon: "✨", description: "Chemical peels for skin renewal" },
  { name: "Acne Scar Treatment", icon: "🌟", description: "Advanced acne scar reduction" },
  { name: "Hyperpigmentation Treatment", icon: "☀️", description: "Lighten dark spots and uneven tone" },
  { name: "Skin / Body Polishing", icon: "💎", description: "Full body skin polishing" },
  { name: "Skin Rejuvenation", icon: "🌿", description: "Anti-aging skin rejuvenation" },
  { name: "Dermabrasion", icon: "⭐", description: "Exfoliation for smoother skin" },
  { name: "Mole / Tag / Wart Removal", icon: "🔬", description: "Safe removal of skin irregularities" },
  { name: "Skin Tightening", icon: "💪", description: "Non-surgical skin firming" },
  { name: "Full Body Whitening", icon: "🌸", description: "Full body skin brightening" },
  { name: "PRP Face", icon: "💉", description: "Platelet-rich plasma facial treatment" },
  { name: "Pore Treatment", icon: "🔍", description: "Minimize enlarged pores" },
];

export const HAIR_SERVICES = [
  { name: "Hair PRP", icon: "💉", description: "PRP therapy for hair growth" },
  { name: "Hair Fall Treatment", icon: "🌿", description: "Advanced hair fall control" },
  { name: "Hair Thinning Treatment", icon: "💪", description: "Strengthen thinning hair" },
  { name: "Hair Transplant", icon: "🔬", description: "FUE/FUT hair transplant" },
  { name: "Dandruff Treatment", icon: "❄️", description: "Eliminate dandruff permanently" },
  { name: "Hair Regrowth", icon: "🌱", description: "Stimulate natural hair regrowth" },
  { name: "Mesotherapy", icon: "💊", description: "Microinjections for hair nourishment" },
];

export const COSMETIC_SERVICES = [
  { name: "Face Lift Surgery", icon: "✨", description: "Rejuvenate facial appearance" },
  { name: "Body Lift Surgery", icon: "💪", description: "Body contouring surgery" },
  { name: "Breast Reshaping", icon: "🌸", description: "Aesthetic breast procedures" },
  { name: "Cosmetic Surgery", icon: "🩺", description: "Various cosmetic enhancement surgeries" },
  { name: "Cancer Treatment", icon: "🏥", description: "Oncology support and treatment" },
];

export const LASER_SERVICES = [
  { name: "Full Body Hair Removal", icon: "⚡", description: "Permanent laser hair removal" },
  { name: "Scar Reduction", icon: "✨", description: "Laser scar minimization" },
  { name: "Tattoo Removal", icon: "🔬", description: "Safe laser tattoo removal" },
];

export const TRUST_STATS = [
  { value: "1000+", label: "Happy Patients" },
  { value: "2", label: "Expert Doctors" },
  { value: "5+", label: "Specialities" },
  { value: "2", label: "Clinic Branches" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Dental", href: "/services/dental" },
      { label: "Skin", href: "/services/skin" },
      { label: "Hair", href: "/services/hair" },
      { label: "Cosmetic", href: "/services/cosmetic" },
      { label: "Laser", href: "/services/laser" },
    ],
  },
  { label: "Doctors", href: "/doctors" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
