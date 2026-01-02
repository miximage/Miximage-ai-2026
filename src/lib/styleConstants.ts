// Style Library Constants for AI Photo Studio
// 7 Layers: 1.สัดส่วนภาพ 2.ชุด 3.ฉาก 4.แสง 5.ท่าโพส 6.ผม/สี 7.แต่งหน้า

export type Gender = 'male' | 'female';

export interface StyleOption {
  id: string;
  label: string;
  labelTh: string;
  value: string;
  gender?: Gender | 'all';
  category?: string;
}

// Layer 1: สัดส่วนภาพ (Aspect Ratio)
export const ASPECT_RATIOS: StyleOption[] = [
  { id: '3:4', label: '3:4', labelTh: '3:4', value: '3:4', gender: 'all' },
  { id: '2:3', label: '2:3', labelTh: '2:3', value: '2:3', gender: 'all' },
  { id: '9:16', label: '9:16', labelTh: '9:16', value: '9:16', gender: 'all' },
  { id: '1:1', label: '1:1', labelTh: '1:1', value: '1:1', gender: 'all' },
];

// Style Categories (Quick Access)
export const STYLE_CATEGORIES: StyleOption[] = [
  { id: 'formal', label: 'Formal', labelTh: 'ทางการ', value: 'formal style', gender: 'all' },
  { id: 'government', label: 'Government', labelTh: 'ข้าราชการ', value: 'government uniform', gender: 'all' },
  { id: 'student', label: 'Student', labelTh: 'นักเรียน/นศ.', value: 'student uniform', gender: 'all' },
  { id: 'thai', label: 'Thai', labelTh: 'ชุดไทย', value: 'thai traditional', gender: 'all' },
  { id: 'memorial', label: 'Memorial', labelTh: 'งานพิธี', value: 'memorial outfit', gender: 'all' },
  { id: 'casual', label: 'Casual', labelTh: 'ลำลอง', value: 'casual wear', gender: 'all' },
];

// ============= Layer 2: ชุด (Outfit) =============

// Male - Formal & Semi-formal
export const OUTFITS_MALE_FORMAL: StyleOption[] = [
  { id: 'classic-suit', label: 'Classic Suit', labelTh: 'สูทคลาสสิก', value: 'Classic business suit with tie, professional appearance', gender: 'male', category: 'formal' },
  { id: 'suit-no-tie', label: 'Suit No Tie', labelTh: 'สูทไม่ผูกไท', value: 'Business suit without tie, smart casual appearance', gender: 'male', category: 'formal' },
  { id: 'blazer', label: 'Blazer', labelTh: 'เสื้อเบลเซอร์', value: 'Smart casual blazer with shirt', gender: 'male', category: 'formal' },
  { id: 'dress-shirt', label: 'Dress Shirt', labelTh: 'เสื้อเชิ้ต', value: 'Crisp dress shirt, professional look', gender: 'male', category: 'formal' },
  { id: 'oxford-shirt', label: 'Oxford Shirt', labelTh: 'เชิ้ตออกซ์ฟอร์ด', value: 'Oxford button-down shirt, smart casual', gender: 'male', category: 'formal' },
  { id: 'turtleneck', label: 'Turtleneck', labelTh: 'เสื้อคอเต่า', value: 'Elegant turtleneck sweater, sophisticated look', gender: 'male', category: 'formal' },
  { id: 'sweater', label: 'Sweater', labelTh: 'เสื้อสเวตเตอร์', value: 'Clean sweater, smart casual appearance', gender: 'male', category: 'formal' },
];

// Male - Government & Uniform
export const OUTFITS_MALE_GOVERNMENT: StyleOption[] = [
  { id: 'thai-govt-khaki', label: 'Thai Government', labelTh: 'ข้าราชการพลเรือน', value: 'Thai government official uniform, khaki color, formal with badges', gender: 'male', category: 'government' },
  { id: 'white-formal', label: 'White Formal', labelTh: 'ชุดปกติขาว', value: 'Thai formal white uniform, official ceremony attire', gender: 'male', category: 'government' },
  { id: 'safari-suit', label: 'Safari Suit', labelTh: 'ชุดซาฟารี', value: 'Safari suit uniform, official casual', gender: 'male', category: 'government' },
  { id: 'graduation-gown', label: 'Graduation', labelTh: 'ชุดครุยรับปริญญา', value: 'Academic graduation gown with mortarboard cap and hood', gender: 'male', category: 'government' },
  { id: 'police-uniform', label: 'Police', labelTh: 'ชุดตำรวจ', value: 'Thai police officer uniform, formal with insignia', gender: 'male', category: 'government' },
  { id: 'military-uniform', label: 'Military', labelTh: 'ชุดทหาร', value: 'Thai military uniform, formal with medals and insignia', gender: 'male', category: 'government' },
  { id: 'rotc-uniform', label: 'ROTC', labelTh: 'ชุด ร.ด.', value: 'Thai ROTC student military training uniform', gender: 'male', category: 'government' },
];

// Male - Student
export const OUTFITS_MALE_STUDENT: StyleOption[] = [
  { id: 'primary-student', label: 'Primary', labelTh: 'นักเรียนประถม', value: 'Thai primary school student uniform, white shirt with shorts', gender: 'male', category: 'student' },
  { id: 'middle-student', label: 'Middle School', labelTh: 'ม.ต้น', value: 'Thai middle school student uniform, white shirt with dark shorts', gender: 'male', category: 'student' },
  { id: 'high-student', label: 'High School', labelTh: 'ม.ปลาย', value: 'Thai high school student uniform, white shirt with dark trousers', gender: 'male', category: 'student' },
  { id: 'uni-rolled', label: 'University', labelTh: 'นักศึกษา (พับแขน)', value: 'Thai university student uniform, white long sleeve shirt rolled up', gender: 'male', category: 'student' },
  { id: 'uni-tie', label: 'University Tie', labelTh: 'นักศึกษา (ผูกไท)', value: 'Thai university student uniform with maroon tie', gender: 'male', category: 'student' },
];

// Male - Thai & Casual
export const OUTFITS_MALE_THAI: StyleOption[] = [
  { id: 'royal-thai', label: 'Royal Thai', labelTh: 'เสื้อพระราชทาน', value: 'Thai royal grant shirt (Suea Phra Ratchathan), formal Thai style', gender: 'male', category: 'thai' },
  { id: 'mandarin-collar', label: 'Mandarin Collar', labelTh: 'เสื้อคอจีน', value: 'Mandarin collar shirt, elegant Asian style', gender: 'male', category: 'thai' },
  { id: 'polo', label: 'Polo', labelTh: 'เสื้อโปโลสุภาพ', value: 'Clean polo shirt, professional casual look', gender: 'male', category: 'casual' },
  { id: 'casual-jacket', label: 'Casual Jacket', labelTh: 'แจ็คเก็ตลำลอง', value: 'Casual jacket, relaxed professional look', gender: 'male', category: 'casual' },
  { id: 'tank-top', label: 'Tank Top', labelTh: 'เสื้อยืดแขนกุด', value: 'Clean tank top, casual athletic look', gender: 'male', category: 'casual' },
];

// Female - Work/Formal
export const OUTFITS_FEMALE_FORMAL: StyleOption[] = [
  { id: 'business-suit', label: 'Business Suit', labelTh: 'สูททำงาน', value: "Professional women's business suit, elegant and formal", gender: 'female', category: 'formal' },
  { id: 'blazer', label: 'Blazer', labelTh: 'เสื้อเบลเซอร์', value: 'Elegant blazer with professional blouse', gender: 'female', category: 'formal' },
  { id: 'work-blouse', label: 'Work Blouse', labelTh: 'เสื้อเบลาส์ทำงาน', value: 'Professional work blouse, clean and formal', gender: 'female', category: 'formal' },
  { id: 'formal-dress', label: 'Formal Dress', labelTh: 'เดรสสุภาพ', value: 'Modest formal dress, professional and elegant', gender: 'female', category: 'formal' },
  { id: 'turtleneck', label: 'Turtleneck', labelTh: 'เสื้อคอเต่า', value: 'Elegant turtleneck, sophisticated professional look', gender: 'female', category: 'formal' },
];

// Female - Government & Uniform
export const OUTFITS_FEMALE_GOVERNMENT: StyleOption[] = [
  { id: 'thai-govt', label: 'Thai Government', labelTh: 'ข้าราชการพลเรือน', value: 'Thai government official uniform for women, formal with badges', gender: 'female', category: 'government' },
  { id: 'white-formal', label: 'White Formal', labelTh: 'ชุดปกติขาว', value: 'Thai formal white uniform for women, ceremony attire', gender: 'female', category: 'government' },
  { id: 'graduation-gown', label: 'Graduation', labelTh: 'ชุดครุยรับปริญญา', value: 'Academic graduation gown with mortarboard cap and hood', gender: 'female', category: 'government' },
  { id: 'police-uniform', label: 'Police', labelTh: 'ชุดตำรวจ', value: 'Thai police officer uniform for women, formal', gender: 'female', category: 'government' },
  { id: 'military-uniform', label: 'Military', labelTh: 'ชุดทหาร', value: 'Thai military uniform for women, formal with insignia', gender: 'female', category: 'government' },
  { id: 'nurse-uniform', label: 'Nurse', labelTh: 'ชุดพยาบาล', value: 'Professional nurse uniform, clean and white', gender: 'female', category: 'government' },
];

// Female - Student
export const OUTFITS_FEMALE_STUDENT: StyleOption[] = [
  { id: 'primary-student', label: 'Primary', labelTh: 'นักเรียนประถม', value: 'Thai primary school student uniform for girls, white blouse with skirt', gender: 'female', category: 'student' },
  { id: 'middle-student', label: 'Middle School', labelTh: 'ม.ต้น', value: 'Thai middle school student uniform, white blouse with dark skirt', gender: 'female', category: 'student' },
  { id: 'high-student', label: 'High School', labelTh: 'ม.ปลาย', value: 'Thai high school student uniform, white blouse with dark skirt', gender: 'female', category: 'student' },
  { id: 'uni-fitted', label: 'University', labelTh: 'นักศึกษา (พอดีตัว)', value: 'Thai university student uniform, fitted white blouse with dark skirt', gender: 'female', category: 'student' },
];

// Female - Thai Traditional
export const OUTFITS_FEMALE_THAI: StyleOption[] = [
  { id: 'chitlada', label: 'Chitlada', labelTh: 'ชุดไทยจิตรลดา', value: 'Thai Chitlada traditional dress, elegant formal Thai attire', gender: 'female', category: 'thai' },
];

// Memorial Outfits (Both genders)
export const OUTFITS_MEMORIAL: StyleOption[] = [
  { id: 'black-suit-m', label: 'Black Suit', labelTh: 'สูทดำ (ชาย)', value: 'Formal black mourning suit for men, solemn appearance', gender: 'male', category: 'memorial' },
  { id: 'white-shirt-m', label: 'White Shirt', labelTh: 'เชิ้ตขาว (ชาย)', value: 'Formal white dress shirt for mourning ceremony', gender: 'male', category: 'memorial' },
  { id: 'thai-black-f', label: 'Thai Black', labelTh: 'ชุดไทยดำ (หญิง)', value: 'Black Thai traditional mourning dress for women', gender: 'female', category: 'memorial' },
  { id: 'black-suit-f', label: 'Black Suit', labelTh: 'สูทดำ (หญิง)', value: 'Formal black mourning suit for women', gender: 'female', category: 'memorial' },
  { id: 'black-lace', label: 'Black Lace', labelTh: 'เสื้อลูกไม้ดำ (หญิง)', value: 'Elegant black lace blouse for mourning ceremony', gender: 'female', category: 'memorial' },
];

// Outfit Colors
export const OUTFIT_COLORS: StyleOption[] = [
  { id: 'black', label: 'Black', labelTh: 'ดำ', value: 'black color', gender: 'all' },
  { id: 'navy', label: 'Navy', labelTh: 'กรมท่า', value: 'navy blue color', gender: 'all' },
  { id: 'dark-gray', label: 'Dark Gray', labelTh: 'เทาเข้ม', value: 'dark gray color', gender: 'all' },
  { id: 'light-gray', label: 'Light Gray', labelTh: 'เทาอ่อน', value: 'light gray color', gender: 'all' },
  { id: 'brown', label: 'Brown', labelTh: 'น้ำตาล', value: 'brown color', gender: 'all' },
  { id: 'cream', label: 'Cream', labelTh: 'ครีม', value: 'cream color', gender: 'all' },
  { id: 'white', label: 'White', labelTh: 'ขาว', value: 'white color', gender: 'all' },
  { id: 'light-blue', label: 'Light Blue', labelTh: 'ฟ้าอ่อน', value: 'light blue color', gender: 'all' },
];

// ============= Layer 3: ฉาก (Background) =============

// Studio Standard
export const BACKGROUNDS_STUDIO: StyleOption[] = [
  { id: 'studio-blue', label: 'Studio Blue', labelTh: 'สีน้ำเงิน', value: 'Professional studio dark blue gradient background', gender: 'all', category: 'studio' },
  { id: 'studio-sea', label: 'Sea Blue', labelTh: 'สีฟ้าน้ำทะเล', value: 'Studio sea blue gradient background, clean', gender: 'all', category: 'studio' },
  { id: 'studio-white', label: 'Studio White', labelTh: 'สีขาว', value: 'Clean white studio background with soft lighting', gender: 'all', category: 'studio' },
  { id: 'studio-gray', label: 'Studio Gray', labelTh: 'สีเทา', value: 'Professional studio gray gradient background', gender: 'all', category: 'studio' },
  { id: 'studio-light-blue', label: 'Light Blue', labelTh: 'สีฟ้าอ่อน', value: 'Light blue studio gradient background, clean', gender: 'all', category: 'studio' },
];

// Location & Atmosphere
export const BACKGROUNDS_LOCATION: StyleOption[] = [
  { id: 'outdoor-blur', label: 'Outdoor Blur', labelTh: 'เอาท์ดอร์ (เบลอ)', value: 'Natural outdoor background with soft bokeh blur', gender: 'all', category: 'location' },
  { id: 'modern-office', label: 'Modern Office', labelTh: 'ออฟฟิศสมัยใหม่', value: 'Modern office background with blurred depth of field', gender: 'all', category: 'location' },
  { id: 'library', label: 'Library', labelTh: 'ห้องสมุด', value: 'Professional library background with bookshelves, academic feel', gender: 'all', category: 'location' },
  { id: 'cyberpunk', label: 'Cyberpunk', labelTh: 'เมืองโลกอนาคต', value: 'Futuristic cyberpunk city background with neon lights', gender: 'all', category: 'location' },
  { id: 'fantasy-forest', label: 'Fantasy Forest', labelTh: 'ป่าแฟนตาซี', value: 'Magical fantasy forest background with ethereal lighting', gender: 'all', category: 'location' },
];

// Memorial Backgrounds
export const BACKGROUNDS_MEMORIAL: StyleOption[] = [
  { id: 'sky-gradient', label: 'Sky Gradient', labelTh: 'ฟ้าขาวไล่สี', value: 'Soft sky to white gradient, peaceful memorial background', gender: 'all', category: 'memorial' },
  { id: 'pure-white', label: 'Pure White', labelTh: 'ขาวล้วน', value: 'Pure white background, clean and solemn', gender: 'all', category: 'memorial' },
  { id: 'thep-panom', label: 'Thep Panom', labelTh: 'ลายเทพพนม', value: 'Thai Thep Panom angel pattern background, spiritual', gender: 'all', category: 'memorial' },
  { id: 'mountain-mist', label: 'Mountain Mist', labelTh: 'วิวภูเขาและหมอก', value: 'Misty mountain view background, peaceful and serene', gender: 'all', category: 'memorial' },
  { id: 'white-flowers', label: 'White Flowers', labelTh: 'ประดับดอกไม้ขาว', value: 'White flowers decoration background, memorial ceremony', gender: 'all', category: 'memorial' },
];

// ============= Layer 4: แสง (Lighting) =============
export const LIGHTINGS: StyleOption[] = [
  { id: 'studio', label: 'Studio', labelTh: 'แสงสตูดิโอ', value: 'Professional studio lighting, clean and bright', gender: 'all' },
  { id: 'natural', label: 'Natural', labelTh: 'แสงธรรมชาติ', value: 'Natural daylight, soft and flattering', gender: 'all' },
  { id: 'rim', label: 'Rim Light', labelTh: 'แสงริมไลท์', value: 'Rim lighting creating glow around subject edges', gender: 'all' },
  { id: 'dramatic', label: 'Dramatic', labelTh: 'แสงดรามาติก', value: 'Dramatic side lighting with deep shadows and contrast', gender: 'all' },
  { id: 'warm', label: 'Warm', labelTh: 'แสงอุ่น', value: 'Warm golden lighting, inviting and friendly', gender: 'all' },
  { id: 'cool', label: 'Cool', labelTh: 'แสงเย็น', value: 'Cool blue lighting, modern and professional', gender: 'all' },
  { id: 'neon', label: 'Neon Studio', labelTh: 'แสงนีออนสตูดิโอ', value: 'Colorful neon studio lighting, creative and modern', gender: 'all' },
];

// ============= Layer 5: ท่าโพส (Pose) =============
export const POSES: StyleOption[] = [
  { id: 'straight', label: 'Front', labelTh: 'หน้าตรง', value: 'Straight professional posture, facing camera directly, neutral expression', gender: 'all' },
  { id: 'slight-angle', label: '45 Degrees', labelTh: 'หันข้าง 45 องศา', value: 'Slight 45 degree angle to the body, natural professional look', gender: 'all' },
  { id: 'arms-crossed', label: 'Arms Crossed', labelTh: 'กอดอก', value: 'Arms crossed pose, confident professional appearance', gender: 'all' },
];

// ============= Layer 6: ผม/สี (Hair/Color) =============

// Hair Colors
export const HAIR_COLORS: StyleOption[] = [
  { id: 'keep-original', label: 'Keep Original', labelTh: 'คงเดิม', value: 'Keep the original hair color', gender: 'all' },
  { id: 'natural-black', label: 'Natural Black', labelTh: 'ดำธรรมชาติ', value: 'Natural black hair color', gender: 'all' },
  { id: 'dark-brown', label: 'Dark Brown', labelTh: 'น้ำตาลเข้ม', value: 'Dark brown hair color', gender: 'all' },
  { id: 'light-brown', label: 'Light Brown', labelTh: 'น้ำตาลอ่อน', value: 'Light brown hair color', gender: 'all' },
  { id: 'golden', label: 'Golden', labelTh: 'สีทอง', value: 'Golden blonde hair color', gender: 'all' },
  { id: 'gray-silver', label: 'Gray/Silver', labelTh: 'สีเทา/เงิน', value: 'Gray or silver hair color', gender: 'all' },
  { id: 'red', label: 'Red', labelTh: 'สีแดง', value: 'Red auburn hair color', gender: 'all' },
];

// Male Hairstyles
export const HAIRSTYLES_MALE: StyleOption[] = [
  { id: 'keep-original', label: 'Keep Original', labelTh: 'คงเดิม', value: 'Keep the exact hairstyle from the original image', gender: 'male' },
  { id: 'low-fade', label: 'Low Fade', labelTh: 'รองทรงต่ำ', value: 'Low fade haircut, clean and professional', gender: 'male' },
  { id: 'high-fade', label: 'High Fade', labelTh: 'รองทรงสูง', value: 'High fade haircut, modern and sharp', gender: 'male' },
  { id: 'undercut', label: 'Undercut', labelTh: 'เปิดข้าง', value: 'Undercut hairstyle, trendy and stylish', gender: 'male' },
  { id: 'side-part', label: 'Side Part', labelTh: 'แสกข้างคลาสสิก', value: 'Classic side part hairstyle, well-groomed professional', gender: 'male' },
  { id: 'two-block', label: 'Two Block', labelTh: 'ทูบล็อคเกาหลี', value: 'Korean two-block hairstyle, modern K-pop style', gender: 'male' },
];

// Female Hairstyles
export const HAIRSTYLES_FEMALE: StyleOption[] = [
  { id: 'keep-original', label: 'Keep Original', labelTh: 'คงเดิม', value: 'Keep the exact hairstyle from the original image', gender: 'female' },
  { id: 'long-straight', label: 'Long Straight', labelTh: 'ผมยาวตรง', value: 'Long straight hair, sleek and elegant', gender: 'female' },
  { id: 'wavy', label: 'Wavy', labelTh: 'ผมลอน', value: 'Soft wavy hair, elegant and feminine', gender: 'female' },
  { id: 'short-bob', label: 'Short Bob', labelTh: 'ผมบ๊อบสั้น', value: 'Short bob haircut, modern professional style', gender: 'female' },
  { id: 'updo', label: 'Updo', labelTh: 'รวบผม', value: 'Professional updo hairstyle, ponytail or bun', gender: 'female' },
  { id: 'bangs', label: 'With Bangs', labelTh: 'ทรงผมมีหน้าม้า', value: 'Hairstyle with bangs, youthful and cute', gender: 'female' },
];

// ============= Layer 7: แต่งหน้า (Makeup/Retouching) =============

// Male Grooming
export const MAKEUPS_MALE: StyleOption[] = [
  { id: 'natural', label: 'Clear Skin', labelTh: 'หน้าเนียนใส', value: 'Clear smooth skin, natural healthy appearance', gender: 'male' },
  { id: 'slim-jaw', label: 'Defined Jaw', labelTh: 'หน้าเรียว (กรามชัด)', value: 'Slim face with defined jawline, masculine look', gender: 'male' },
  { id: 'no-eyebags', label: 'No Eye Bags', labelTh: 'ลดถุงใต้ตา', value: 'Reduced under-eye bags, fresh appearance', gender: 'male' },
  { id: 'clean-shaven', label: 'Clean Shaven', labelTh: 'โกนหนวด', value: 'Clean shaven face, neat and professional', gender: 'male' },
];

// Female Makeup
export const MAKEUPS_FEMALE: StyleOption[] = [
  { id: 'clear-skin', label: 'Clear Skin', labelTh: 'หน้าเนียนใส', value: 'Clear smooth skin, natural healthy glow', gender: 'female' },
  { id: 'v-shape', label: 'V-Shape', labelTh: 'หน้าเรียว V-shape', value: 'Slim V-shape face, elegant feminine look', gender: 'female' },
  { id: 'bright-eyes', label: 'Bright Eyes', labelTh: 'ตาโตสดใส', value: 'Bright enlarged eyes, youthful appearance', gender: 'female' },
  { id: 'natural-makeup', label: 'Natural', labelTh: 'แต่งหน้าธรรมชาติ', value: 'Natural makeup look, minimal and clean', gender: 'female' },
  { id: 'full-glam', label: 'Full Glam', labelTh: 'แต่งหน้าจัดเต็ม', value: 'Full glamorous makeup, polished and dramatic', gender: 'female' },
];

// ============= Helper Functions =============

export function getOutfitsByGender(gender: Gender): StyleOption[] {
  if (gender === 'male') {
    return [
      ...OUTFITS_MALE_FORMAL,
      ...OUTFITS_MALE_GOVERNMENT,
      ...OUTFITS_MALE_STUDENT,
      ...OUTFITS_MALE_THAI,
      ...OUTFITS_MEMORIAL.filter(o => o.gender === 'male'),
    ];
  }
  return [
    ...OUTFITS_FEMALE_FORMAL,
    ...OUTFITS_FEMALE_GOVERNMENT,
    ...OUTFITS_FEMALE_STUDENT,
    ...OUTFITS_FEMALE_THAI,
    ...OUTFITS_MEMORIAL.filter(o => o.gender === 'female'),
  ];
}

export function getHairstylesByGender(gender: Gender): StyleOption[] {
  return gender === 'male' ? HAIRSTYLES_MALE : HAIRSTYLES_FEMALE;
}

export function getMakeupsByGender(gender: Gender): StyleOption[] {
  return gender === 'male' ? MAKEUPS_MALE : MAKEUPS_FEMALE;
}

export function getAllBackgrounds(): StyleOption[] {
  return [
    ...BACKGROUNDS_STUDIO,
    ...BACKGROUNDS_LOCATION,
    ...BACKGROUNDS_MEMORIAL,
  ];
}

// Combined backgrounds for backward compatibility
export const BACKGROUNDS = getAllBackgrounds();
