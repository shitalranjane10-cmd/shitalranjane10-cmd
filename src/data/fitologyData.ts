export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  icon: 'building' | 'dumbbell' | 'activity' | 'coach' | 'community' | 'target';
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  focusAreas: string[];
  cadence: string;
  idealFor: string;
}

export interface MembershipPlan {
  id: string;
  planCode: string;
  name: string;
  recommended?: boolean;
  features: {
    label: string;
    icon: 'check' | 'schedule' | 'add';
    muted?: boolean;
  }[];
  priceLabel: string;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  specialisation: string;
  bio: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  avatar: string;
  name: string;
  memberSince: string;
  quote: string;
}

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_fitology_gym_1797323330503.jpg',
  about: '/src/assets/images/about_fitology_athlete_1797323330423.jpg',
  strengthBarbell: '/src/assets/images/program_strength_barbell_1797323331950.jpg',
  trainerMale: '/src/assets/images/trainer_strength_coach_1797323331596.jpg',
  trainerFemale: '/src/assets/images/trainer_conditioning_coach_1797323331751.jpg',
  gymFloor: '/src/assets/images/gallery_gym_floor_1797323332819.jpg',
};

export const WHATSAPP_URL =
  'https://wa.me/918876924384?text=Hello%20FITOLOGY%21%20I%20found%20your%20website%20and%20would%20like%20to%20know%20more%20about%20gym%20membership%20and%20training%20programs.';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'programs', label: 'Programs' },
  { id: 'membership', label: 'Membership' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'modern-environment',
    title: 'Modern Fitness Environment',
    description:
      'Clean, spacious training zones engineered with contemporary equipment and motivating lighting.',
    icon: 'building',
  },
  {
    id: 'strength-training',
    title: 'Strength Training',
    description:
      'Dedicated free weights, Olympic racks, and resistance machines for progressive overload.',
    icon: 'dumbbell',
  },
  {
    id: 'cardio-training',
    title: 'Cardio Training',
    description:
      'High-performance treadmills, bikes, and conditioning zones to elevate endurance and stamina.',
    icon: 'activity',
  },
  {
    id: 'personal-guidance',
    title: 'Personal Training Guidance',
    description:
      'Structured one-on-one coaching focused on proper form, accountability, and steady progress.',
    icon: 'coach',
  },
  {
    id: 'community',
    title: 'Supportive Fitness Community',
    description:
      'Train alongside driven individuals who push each other to stay consistent every single day.',
    icon: 'community',
  },
  {
    id: 'goal-oriented',
    title: 'Goal-Oriented Workouts',
    description:
      'Tailored routines designed around fat loss, muscle hypertrophy, athletic conditioning, or mobility.',
    icon: 'target',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'weight-training',
    title: 'Weight Training',
    description:
      'Master compound lifts and targeted resistance exercises to build foundational power and physique.',
    image: GENERATED_IMAGES.strengthBarbell,
    fallbackImage: GENERATED_IMAGES.about,
    imageAlt:
      'High-contrast dark-mode fitness photograph of an athlete performing heavy barbell weight training in a sleek charcoal gym with subtle red accent lighting.',
    focusAreas: ['Barbell squats, presses & pulls', 'Free-weight technique & bracing', 'Structured weekly split progression'],
    cadence: '4–5 sessions / week · 60 min',
    idealFor: 'Beginners & lifters building foundational strength and clean lifting mechanics.',
  },
  {
    id: 'strength-training',
    title: 'Strength Training',
    description:
      'Structured progressive overload programming engineered to maximize raw strength and joint stability.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyWP95n2m47qwkVvqun7akVYrUZpAKzleRD4shAaTbQrlWMl6Ew4xLxw7txH-Adb_flDcQ7PwY3UTqJtMl-1eyh87y5upNKMPZ1ee8ImcLadFacHBp7KqY9ugy3-V9m2fzOctU-94pVgskPaymkQX5wZoAI4iZrO5cgI0HF3ajhnQIPSHnOzalc6cyCj41EEHXQe24Tn1eXeNBS4S__qRjynjlZF8r7sF4i8KT4so',
    fallbackImage: GENERATED_IMAGES.strengthBarbell,
    imageAlt:
      'Moody athletic photograph of a person executing a deadlift with matte black plates in a minimalist dark gym illuminated by overhead spotlighting.',
    focusAreas: ['Periodised compound load progression', 'Posterior chain & core stability', 'Accessory strength & recovery work'],
    cadence: '3–4 sessions / week · 60–75 min',
    idealFor: 'Members targeting measurable strength milestones and athletic power.',
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    description:
      'Hypertrophy-focused training splits designed for lean muscle growth, symmetry, and definition.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZP_Y6sBFuoK6EQjQpBfsVKkwpx7n7dggTJyb0lujb2pexb3f26efduM0TWFsot0DSBFSgwMfu-HZK40BqNjr9GmIzYd7gBkTt3eyOGxZspZexnmQgSvjP-u7ztLLMsfVTM15aiKFZQLHqIEfR08KjCRGgKYzgNM4Onb6oMdqO-MvsXZ0HLdPx7ZyGObnHOukhlN4-mWjKDtvnL6cNlShDFxN3FUxG6eSGI_gJvuc',
    fallbackImage: GENERATED_IMAGES.about,
    imageAlt:
      'Focused close-up gym photograph of an athlete curling heavy dumbbells in a deep black studio environment with subtle red lighting.',
    focusAreas: ['Targeted hypertrophy volume blocks', 'Controlled tempo & mind-muscle connection', 'Upper/lower & push-pull-legs splits'],
    cadence: '4–6 sessions / week · 60 min',
    idealFor: 'Lifters focused on lean mass, balanced aesthetics, and sculpted definition.',
  },
  {
    id: 'weight-management',
    title: 'Weight Management',
    description:
      'Sustainable fat-loss and metabolic conditioning workouts paired with practical lifestyle habits.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDWNvpXNC7jzYLsG3qNqJbhlJNxRfaUdHM0zWudDDHRBvNESEx-qKbx-YX0mlcPNeU8zIAj3EsbB8sFbVXRcGEDvvF-nX96Tqnjq1lOU8N_M9lUJ1b4sZTzLW5bVpQzCleZ0e39CCYH1R0oBGQrRewDcL_Wh9q6Nr49soCWvoUpoWCsABctwgXyq9wIv-cS7f-oPEDztNSwQooJVXvrQ2cQgfBJfmg9zslcRzUuAYY',
    fallbackImage: GENERATED_IMAGES.gymFloor,
    imageAlt:
      'Dynamic dark-mode fitness photograph of kettlebell conditioning and metabolic circuit training on black rubber flooring.',
    focusAreas: ['High-output metabolic circuits', 'Lean-mass preservation strength work', 'Sustainable weekly habit tracking'],
    cadence: '4–5 sessions / week · 45–60 min',
    idealFor: 'Members pursuing sustainable body recomposition and steady fat loss.',
  },
  {
    id: 'cardio-fitness',
    title: 'Cardio Fitness',
    description:
      'High-energy endurance and heart-rate conditioning sessions to boost stamina and recovery.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCLeDDq2zsOYSZSE-gXJada2JXAQdxIbKT1Y7uXwkCTPbWnM4pRmOVT-NmqINTpCYLWHnSp82QvQ92CE5-8Xsc15jbt5axW-dypKxnfo-vBHs6l3wLTYua0yaxMwK5PFJG47mtGZkhWqcGkRdNvEY7qN6gLErIxoMqnx4inbIUm4NFa4eGGkJqGGdFUYFY-uZNyD6JtK_4UNc4L97tuoScTcpn9CgrusjN686XQoFo',
    fallbackImage: GENERATED_IMAGES.hero,
    imageAlt:
      'Cinematic photograph of an athlete sprinting on a modern dark treadmill inside a luxury fitness club.',
    focusAreas: ['Zone-2 aerobic base development', 'Interval sprint & sled conditioning', 'Work capacity & active recovery'],
    cadence: '3–5 sessions / week · 40–50 min',
    idealFor: 'Runners, field athletes, and anyone building cardiovascular stamina.',
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    description:
      'Dedicated one-on-one coaching customized to your body, schedule, and performance milestones.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1PKllc3KjEvWbuEuRwkL_J1f8Iz6zhtiQqGODW3euqmBG4dRiksuv30rsi8tI_T13aN3JgeE6RKEE2W656xQw8KdBu8U-wCirldW_Ezs_G8jn0Ab0Qp2iY2VrB7hEJP9M71DVw4_zYdcpyqsNnHMCHm0hH6yoWGzBDZ3zG6HMxr5WYtZ21sPR6VuZ9terP1gKCohFfVGpCuuaT_NPN5ncHVsdiJDaialECAkzJ7E',
    fallbackImage: GENERATED_IMAGES.trainerMale,
    imageAlt:
      'Editorial photograph of a personal trainer guiding an athlete through a barbell movement in a dark minimalist luxury gym.',
    focusAreas: ['Movement assessment & custom roadmap', 'Real-time form cues & load adjustments', 'Flexible scheduling & weekly check-ins'],
    cadence: 'Custom schedule · 60 min / session',
    idealFor: 'Individuals wanting dedicated coaching accountability and faster results.',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    planCode: 'PLAN 01',
    name: 'BASIC MEMBERSHIP',
    features: [
      { label: 'Gym access', icon: 'check' },
      { label: 'General workout guidance', icon: 'check' },
      { label: 'Membership duration: To be confirmed', icon: 'schedule', muted: true },
    ],
    priceLabel: 'Contact us',
  },
  {
    id: 'pro',
    planCode: 'PLAN 02',
    name: 'PRO MEMBERSHIP',
    features: [
      { label: 'Gym access', icon: 'check' },
      { label: 'Training guidance', icon: 'check' },
      { label: 'Additional benefits: To be confirmed', icon: 'add', muted: true },
    ],
    priceLabel: 'Contact us',
  },
  {
    id: 'premium',
    planCode: 'PLAN 03',
    name: 'PREMIUM MEMBERSHIP',
    recommended: true,
    features: [
      { label: 'Gym access', icon: 'check' },
      { label: 'Personalised training benefits: To be confirmed', icon: 'check' },
      { label: 'Additional benefits: To be confirmed', icon: 'check' },
    ],
    priceLabel: 'Contact us',
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    id: 'lead-strength-coach',
    name: 'Vikram Deshpande',
    role: 'Lead Strength Coach',
    specialisation: 'Strength & Conditioning',
    bio: 'Focused on foundational barbell mechanics, progressive overload, and building resilient everyday athletes.',
    image: GENERATED_IMAGES.trainerMale,
    fallbackImage: GENERATED_IMAGES.strengthBarbell,
    imageAlt:
      'Editorial portrait photograph of Lead Strength Coach Vikram Deshpande standing in a dark luxury gym with dramatic charcoal background.',
  },
  {
    id: 'conditioning-coach',
    name: 'Ananya Joshi',
    role: 'Conditioning Coach',
    specialisation: 'Weight Management & Cardio',
    bio: 'Dedicated to high-energy metabolic conditioning, sustainable fat loss, and empowering member confidence.',
    image: GENERATED_IMAGES.trainerFemale,
    fallbackImage: GENERATED_IMAGES.about,
    imageAlt:
      'Editorial portrait photograph of Conditioning Coach Ananya Joshi in black athletic wear inside a dark minimalist gym.',
  },
  {
    id: 'personal-trainer',
    name: 'Kabir Sawant',
    role: 'Personal Trainer',
    specialisation: 'Muscle Building & Mobility',
    bio: 'Helping members sculpt lean muscle through structured hypertrophy routines and injury-free movement.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBf-WR1CWExhwV90H-LA2TYiWr4EAGy-Lm17xdL0ShUiHEO_xdsLX1EetBVIWbqEjOeuoTi88RSB35TJSWMWKJwP_u8VG0iiqmNqrxEZDTkomEKPxpNwxNDiO0TYbvrKCL_3KJLtq0hK4kOLf5oZWMkdbFL5IFbLMCjuBUql5wDY9yoBV_P9udo3cN2Ddlsyb0DD-mz7sfyu0cLbnyOKcMi2MZuLlwtR6qzYkcnO8o',
    fallbackImage: GENERATED_IMAGES.trainerMale,
    imageAlt:
      'Editorial portrait photograph of Personal Trainer Kabir Sawant in a dark-mode fitness studio with matte black weights behind him.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gym-interior',
    title: 'Gym Interior',
    subtitle: 'Architectural training floor with Olympic racks & matte black turf',
    image: GENERATED_IMAGES.gymFloor,
    fallbackImage: GENERATED_IMAGES.hero,
    imageAlt:
      'Wide architectural photograph of a modern dark-mode gym interior with rows of matte black benches, dumbbells, and crimson LED ceiling accents.',
  },
  {
    id: 'weight-training',
    title: 'Weight Training',
    subtitle: 'Precision-calibrated Olympic plates & free-weight bays',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDrDMjcGAtGeGWE3Ybkx-xu8qZLrIgDeh9JmiUkI3eCgrdXIDjfdAC0xM2mQ4sGPbW6-Pkl2fqHUTJbEz1w4Y9bSleTpsHhNYV3Yo79jPcyWp0ijPioqhamQxhn5oSmfMQGJcEEu--CCSy8k5JnWfnTbNAFhwStYEbC7SkVdH_vZAYrUuBFrs3kxHnUyL34vURWmlcc4edTVMe_N0Vd8invTPY19-torw2M56VIO98',
    fallbackImage: GENERATED_IMAGES.strengthBarbell,
    imageAlt:
      'Close-up action photograph of hands chalking up before lifting heavy black Olympic plates in a dark gym.',
  },
  {
    id: 'cardio-workout',
    title: 'Cardio Workout',
    subtitle: 'High-output conditioning & endurance sprint zone',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDi0DzLFvcZX_BMTTYed1w1UNzwqyjGplrZmEsqNUbYXAY7RSTv20SVxClou-LiTs0o6bIlWaAW9BHtCGGkMp0wtRUAerxIyDuqmYe4IMhzZD5PloEjMmKRQlzDMwOKWQPb8KGIOjDC3XNQI9v99tplK2FxVXaxR5RqlxkVWzmONvHhoQffzz6R5D1yKTGMvpSls3QD3-9vm9n5zMIngrFN2xc1-Zq0cRycoXQTZN4',
    fallbackImage: GENERATED_IMAGES.hero,
    imageAlt:
      'High-energy photograph of an athlete pushing through an intense cardio sprint on a sleek black treadmill in a dark studio.',
  },
  {
    id: 'strength-training',
    title: 'Strength Training',
    subtitle: 'Power racks built for heavy compound progression',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCImY3FmGtAD-bbD3xtXCeHp8CgzUw66wunMdLfHr00xTQOKry02_ptdJGrWnkPLT6Zu5OcFeXB1GJoNkvfa6GHGUfCeTknkFk2KjKvqaRkc-jku9Ibt6OssX8w8CLmCS8VeD_monwuchysMGrWDFliWA_3DbT8ueOStOgRyzIa7OvhexbkuxCvjvwrS7zVxjiCYKNpXMFlSgTp56SiEaZhgCPF_EFvA-60oYpb8pA',
    fallbackImage: GENERATED_IMAGES.strengthBarbell,
    imageAlt:
      'Dramatic dark-mode photograph of a squat rack loaded with matte black bumper plates under focused overhead spotlighting.',
  },
  {
    id: 'fitness-lifestyle',
    title: 'Fitness Lifestyle',
    subtitle: 'Disciplined daily routines in Shani Nagar, Pune',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDsltDvXYNo0_NKwGMwdZW0lCXSKga0aGxyhHTdpdrz0tZblLr6RwxqQmzn5Oe-dwRFOCIeJKwOR0ioGqY7IGJGU1KdM6AGWGbL2CmCsmX7ihXJ7aKoxZmbOgUpZJGnLvPIKJ8r7ru2jhXOWhdV3ev8uUnZ5X857kGC8m-gVbc797L3XB3OzOjomYVDZAwrxfAiDr-NLl9D4-Un7zKw60WTC7nf9FzR5hnL2c253zI',
    fallbackImage: GENERATED_IMAGES.about,
    imageAlt:
      'Lifestyle photograph of a disciplined gym member resting between sets in a dark-themed fitness club.',
  },
  {
    id: 'training-environment',
    title: 'Training Environment',
    subtitle: 'Spacious conditioning lanes & functional equipment',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAnYU4KYOr4DsiDT23BudxDwEe0EXBRb7pRjQmQnHZzJ7pTBfnr7xzn236ayq5brkjYta1Cw0xIH057Q8Pz_aH8T6b92_YYQ2dXvFR_FQql_y24bbwQUxv_DLuCyj6D137ThxgV1mrAjlc2s5ouaJowHG8fN4WGBrdzrcY7WYrjtu7_aiToKtdTrMjJiLHeKxKSuOdzXX5-Z6E4klioDTJTMe-fh7tDdR_V4ISpSsU',
    fallbackImage: GENERATED_IMAGES.gymFloor,
    imageAlt:
      'Atmospheric wide shot of an expansive dark training floor with kettlebells, turf track, and subtle red ambient lighting.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'aarav',
    avatar: 'AK',
    name: 'Aarav Kulkarni',
    memberSince: 'FITOLOGY Member · Morning Strength Batch',
    quote:
      '"The atmosphere at FITOLOGY keeps me consistent every morning. Clean equipment, focused energy, and trainers who genuinely care about your form and progress."',
  },
  {
    id: 'sneha',
    avatar: 'SP',
    name: 'Sneha Patil',
    memberSince: 'FITOLOGY Member · Conditioning & Strength',
    quote:
      '"Joining FITOLOGY transformed my daily routine. The supportive community and structured strength sessions helped me build confidence I never had before."',
  },
  {
    id: 'rohan',
    avatar: 'RD',
    name: 'Rohan Deshmukh',
    memberSince: 'FITOLOGY Member · Personal Training',
    quote:
      '"Best training environment in Shani Nagar. Everything feels purposeful, from the weight floor to the personal training guidance."',
  },
];
