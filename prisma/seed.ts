// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require("@prisma/client");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL || "file:./dev.db" });
const prisma = new PrismaClient({ adapter });
type PrismaClientType = typeof prisma;

async function main() {
  console.log("Seeding database...");

  // Create Branches
  const branch1 = await prisma.branch.upsert({
    where: { id: "branch-hudkeshwar" },
    update: {},
    create: {
      id: "branch-hudkeshwar",
      name: "Hudkeshwar Branch",
      address: "Plot No. 3, Parthi Layout, Tajeshwar Nagar, Hudkeshwar Naka",
      city: "Nagpur",
      state: "Maharashtra",
      pincode: "440034",
      phone: "8623950983",
      email: "hudkeshwar@shrigajananclinic.com",
      mapUrl: "https://maps.google.com/?q=Hudkeshwar+Naka+Nagpur",
    },
  });

  const branch2 = await prisma.branch.upsert({
    where: { id: "branch-manewada" },
    update: {},
    create: {
      id: "branch-manewada",
      name: "Manewada Branch",
      address: "4/A, Dyaneshwar Nagar, Manewada Road, Opp. Vairagade Hospital",
      city: "Nagpur",
      state: "Maharashtra",
      pincode: "440024",
      phone: "8623950983",
      email: "manewada@shrigajananclinic.com",
      mapUrl: "https://maps.google.com/?q=Manewada+Road+Nagpur",
    },
  });

  console.log("✓ Branches created");

  // Create Super Admin
  const adminPassword = await bcrypt.hash("admin@123", 12);
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@shrigajananclinic.com" },
    update: {},
    create: {
      name: "Super Admin",
      email: "admin@shrigajananclinic.com",
      password: adminPassword,
      role: "SUPER_ADMIN",
      emailVerified: new Date(),
    },
  });
  console.log("✓ Admin created:", adminUser.email);

  // Create Doctor 1
  const doctorPassword = await bcrypt.hash("doctor@123", 12);
  const doctor1User = await prisma.user.upsert({
    where: { email: "dr.ankit@shrigajananclinic.com" },
    update: {},
    create: {
      name: "Dr. Ankit Chichghare",
      email: "dr.ankit@shrigajananclinic.com",
      password: doctorPassword,
      role: "DOCTOR",
      phone: "8623950983",
      emailVerified: new Date(),
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
    },
  });

  await prisma.doctor.upsert({
    where: { userId: doctor1User.id },
    update: {},
    create: {
      userId: doctor1User.id,
      qualification: "BDS, PGDFC",
      specialization: "Dental Surgeon & Cosmetic Dentist",
      registrationNo: "A-46681",
      experience: 8,
      bio: "Dr. Ankit Chichghare is an experienced dental surgeon specializing in cosmetic dentistry, implants, and smile design. With over 8 years of expertise, he has transformed thousands of smiles across Nagpur.",
      photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
      branchId: branch1.id,
      consultationFee: 500,
    },
  });

  // Create Doctor 2
  const doctor2User = await prisma.user.upsert({
    where: { email: "dr.rajnandini@shrigajananclinic.com" },
    update: {},
    create: {
      name: "Dr. Rajnandini Lohakare (Chichghare)",
      email: "dr.rajnandini@shrigajananclinic.com",
      password: doctorPassword,
      role: "DOCTOR",
      phone: "8623950983",
      emailVerified: new Date(),
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
    },
  });

  await prisma.doctor.upsert({
    where: { userId: doctor2User.id },
    update: {},
    create: {
      userId: doctor2User.id,
      qualification: "BDS, PGDFC, MBA-MHA",
      specialization: "Dental Surgeon & Healthcare Administrator",
      registrationNo: "A-46747",
      experience: 7,
      bio: "Dr. Rajnandini combines clinical excellence with healthcare management expertise.",
      photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
      branchId: branch2.id,
      consultationFee: 500,
    },
  });

  console.log("✓ Doctors created");

  // Create Services
  const services = [
    // Dental
    { name: "Root Canal Treatment", slug: "root-canal-treatment", category: "DENTAL" as const },
    { name: "Dental Implant", slug: "dental-implant", category: "DENTAL" as const },
    { name: "Crown & Bridges", slug: "crown-bridges", category: "DENTAL" as const },
    { name: "Smile Design", slug: "smile-design", category: "DENTAL" as const },
    { name: "Orthodontic Treatment", slug: "orthodontic-treatment", category: "DENTAL" as const },
    { name: "Bleaching & Polishing", slug: "bleaching-polishing", category: "DENTAL" as const },
    { name: "Gum Surgery", slug: "gum-surgery", category: "DENTAL" as const },
    // Skin
    { name: "Peel Treatment", slug: "peel-treatment", category: "SKIN" as const },
    { name: "Acne Scar Treatment", slug: "acne-scar-treatment", category: "SKIN" as const },
    { name: "PRP Face", slug: "prp-face", category: "SKIN" as const },
    { name: "Skin Rejuvenation", slug: "skin-rejuvenation", category: "SKIN" as const },
    // Hair
    { name: "Hair PRP", slug: "hair-prp", category: "HAIR" as const },
    { name: "Hair Transplant", slug: "hair-transplant", category: "HAIR" as const },
    { name: "Hair Fall Treatment", slug: "hair-fall-treatment", category: "HAIR" as const },
    { name: "Mesotherapy", slug: "mesotherapy", category: "HAIR" as const },
    // Laser
    { name: "Full Body Hair Removal", slug: "full-body-hair-removal", category: "LASER" as const },
    { name: "Scar Reduction", slug: "scar-reduction", category: "LASER" as const },
    { name: "Tattoo Removal", slug: "tattoo-removal", category: "LASER" as const },
    // Cosmetic
    { name: "Face Lift Surgery", slug: "face-lift-surgery", category: "COSMETIC" as const },
    { name: "Cosmetic Surgery", slug: "cosmetic-surgery", category: "COSMETIC" as const },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    });
  }
  console.log("✓ Services created");

  // Create Sample Testimonials
  const testimonials = [
    { name: "Priya Sharma", rating: 5, review: "Dr. Ankit completely transformed my smile! The clinic is extremely hygienic and the staff is very professional.", service: "Smile Design", isPublished: true, isFeatured: true },
    { name: "Rahul Deshmukh", rating: 5, review: "Hair PRP results are incredible. My confidence is completely restored. Highly recommend!", service: "Hair PRP", isPublished: true, isFeatured: true },
    { name: "Sunita Patel", rating: 5, review: "Acne scars reduced by 80% after just 4 sessions. Absolutely love this clinic!", service: "Acne Scar Treatment", isPublished: true, isFeatured: false },
  ];
  for (const testimonial of testimonials) {
    const existing = await prisma.testimonial.findFirst({ where: { name: testimonial.name } });
    if (!existing) {
      await prisma.testimonial.create({ data: testimonial });
    }
  }

  // Create Sample Reviews
  const reviews = [
    { name: "Ananya Kulkarni", rating: 5, comment: "Best dental clinic in Nagpur! Dr. Ankit is very skilled and gentle.", source: "google" },
    { name: "Vikram Singh", rating: 5, comment: "Got my hair PRP done here. Amazing results in just 3 months.", source: "google" },
    { name: "Meera Thakur", rating: 5, comment: "Dr. Rajnandini is amazing. Very satisfied with laser treatment results.", source: "google" },
  ];
  for (const review of reviews) {
    const existing = await prisma.review.findFirst({ where: { name: review.name, comment: review.comment } });
    if (!existing) {
      await prisma.review.create({ data: review });
    }
  }

  // Site Settings
  await prisma.siteSettings.upsert({
    where: { key: "clinic_name" },
    update: {},
    create: { key: "clinic_name", value: "Shri Gajanan Multispeciality Clinic" },
  });
  await prisma.siteSettings.upsert({
    where: { key: "clinic_phone" },
    update: {},
    create: { key: "clinic_phone", value: "8623950983" },
  });

  console.log("✓ Reviews, testimonials and settings created");
  console.log("\n✅ Seed completed successfully!\n");
  console.log("📋 Login Credentials:");
  console.log("   Admin: admin@shrigajananclinic.com / admin@123");
  console.log("   Doctor 1: dr.ankit@shrigajananclinic.com / doctor@123");
  console.log("   Doctor 2: dr.rajnandini@shrigajananclinic.com / doctor@123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
