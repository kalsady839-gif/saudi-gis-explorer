// Sample dataset for learning and demonstration purposes.
// Coordinates are approximate city-center locations (WGS84).
const CITIES = [
  { nameAr: "الرياض", nameEn: "Riyadh", region: "منطقة الرياض", category: "capital", lat: 24.7136, lng: 46.6753, description: "عاصمة المملكة العربية السعودية وأكبر مدنها." },
  { nameAr: "جدة", nameEn: "Jeddah", region: "منطقة مكة المكرمة", category: "coastal", lat: 21.4858, lng: 39.1925, description: "مدينة ساحلية على البحر الأحمر وبوابة الحرمين." },
  { nameAr: "مكة المكرمة", nameEn: "Makkah", region: "منطقة مكة المكرمة", category: "heritage", lat: 21.3891, lng: 39.8579, description: "أقدس مدن الإسلام ومقصد الحج والعمرة." },
  { nameAr: "المدينة المنورة", nameEn: "Madinah", region: "منطقة المدينة المنورة", category: "heritage", lat: 24.5247, lng: 39.5692, description: "مدينة المسجد النبوي وثاني الحرمين الشريفين." },
  { nameAr: "الدمام", nameEn: "Dammam", region: "المنطقة الشرقية", category: "coastal", lat: 26.4207, lng: 50.0888, description: "حاضرة المنطقة الشرقية على ساحل الخليج العربي." },
  { nameAr: "الخبر", nameEn: "Al Khobar", region: "المنطقة الشرقية", category: "coastal", lat: 26.2172, lng: 50.1971, description: "مدينة ساحلية تجارية قرب جسر الملك فهد." },
  { nameAr: "الطائف", nameEn: "Taif", region: "منطقة مكة المكرمة", category: "mountain", lat: 21.2703, lng: 40.4158, description: "مدينة جبلية معتدلة المناخ مشهورة بالورد الطائفي." },
  { nameAr: "تبوك", nameEn: "Tabuk", region: "منطقة تبوك", category: "capital", lat: 28.3838, lng: 36.5550, description: "بوابة الشمال الغربي وقريبة من مشاريع البحر الأحمر." },
  { nameAr: "أبها", nameEn: "Abha", region: "منطقة عسير", category: "mountain", lat: 18.2465, lng: 42.5117, description: "مدينة جبلية في عسير ذات طبيعة خضراء ومناخ معتدل." },
  { nameAr: "حائل", nameEn: "Hail", region: "منطقة حائل", category: "capital", lat: 27.5114, lng: 41.7208, description: "مدينة تاريخية بين جبلي أجا وسلمى." },
  { nameAr: "بريدة", nameEn: "Buraidah", region: "منطقة القصيم", category: "capital", lat: 26.3260, lng: 43.9750, description: "مقر إمارة منطقة القصيم ومركز زراعي مهم." },
  { nameAr: "جازان", nameEn: "Jazan", region: "منطقة جازان", category: "coastal", lat: 16.8892, lng: 42.5511, description: "مدينة ساحلية جنوبية على البحر الأحمر." },
  { nameAr: "نجران", nameEn: "Najran", region: "منطقة نجران", category: "heritage", lat: 17.5656, lng: 44.2289, description: "مدينة تاريخية جنوبية غنية بالآثار." },
  { nameAr: "العلا", nameEn: "AlUla", region: "منطقة المدينة المنورة", category: "heritage", lat: 26.6085, lng: 37.9230, description: "وجهة تراثية عالمية تضم موقع الحجر المسجل في اليونسكو." },
  { nameAr: "ينبع", nameEn: "Yanbu", region: "منطقة المدينة المنورة", category: "coastal", lat: 24.0895, lng: 38.0618, description: "مدينة صناعية وساحلية على البحر الأحمر." },
  { nameAr: "سكاكا", nameEn: "Sakaka", region: "منطقة الجوف", category: "capital", lat: 29.9697, lng: 40.2064, description: "مقر إمارة منطقة الجوف في شمال المملكة." }
];

const CATEGORY_LABELS = {
  capital: "عاصمة / مقر إمارة",
  coastal: "ساحلية",
  heritage: "تراثية / سياحية",
  mountain: "جبلية"
};
