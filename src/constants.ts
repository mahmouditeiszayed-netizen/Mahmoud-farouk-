
export interface FruitInfo {
  id: string;
  name: string;
  arabicName: string;
  type: string;
  arabicType: string;
  color: string;
  borderColor: string;
  bgColor: string;
  highlightColor: string;
  description: string;
  benefits: string[];
  benefitIcons: string[]; // Added specific icons for benefits
  imageUrl: string;
  emoji: string;
  pronunciation: string;
  mimoDialogue: string; // Added Mimo's reaction
  berryDialogue: string; // Added Berry's explanation
}

export const SOUNDS = {
  PAGE_TURN: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  SUCCESS: 'https://assets.mixkit.co/active_storage/sfx/2578/2578-preview.mp3',
  CLICK: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  VOICE_COMMAND: 'https://assets.mixkit.co/active_storage/sfx/2561/2561-preview.mp3',
  BG_MUSIC: 'https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3'
};

export const FRUITS: FruitInfo[] = [
  {
    id: 'apple',
    name: 'Apple',
    arabicName: 'التفاح الأحمر',
    type: 'Pome',
    arabicType: 'الفاكهة التفاحية',
    color: 'text-[#991B1B]',
    borderColor: 'border-[#F87171]',
    bgColor: 'bg-[#FEE2E2]',
    highlightColor: 'text-[#B91C1C]',
    emoji: '🍎',
    pronunciation: 'تُفْ-فاحْ',
    description: 'أنا التُفاحة "تيتي"، ملكة البستان الحمراء! أحلم دائماً باستكشاف العالم ونشر الصحة والنشاط في كل مكان.',
    mimoDialogue: 'واو! انظري يا بيري، هذه التفاحة تلمع كالجوهرة!',
    berryDialogue: 'نعم يا ميمو، التفاح الأحمر يقوي القلب ويجعلك ذكياً جداً!',
    benefits: ['أقوي القلب بذكاء', 'أساعد في الهضم بلياقة', 'أنظف الأسنان بلمعان'],
    benefitIcons: ['❤️', '🥣', '✨'],
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?w=800&h=800&fit=crop'
  },
  {
    id: 'banana',
    name: 'Banana',
    arabicName: 'الموز الضاحك',
    type: 'Tropical',
    arabicType: 'الفاكهة الاستوائية',
    color: 'text-[#854D0E]',
    borderColor: 'border-[#FACC15]',
    bgColor: 'bg-[#FEF9C3]',
    highlightColor: 'text-[#A16207]',
    emoji: '🍌',
    pronunciation: 'مَوْزْ',
    description: 'أنا الموز، طويل وأصفر ومليء بالمرح! أحب القفز واللعب، وسأعطيك طاقة مذهلة لتلعب معي طوال اليوم.',
    mimoDialogue: 'موز! فاكهتي المفضلة! هل يمكنني أخذ واحدة؟',
    berryDialogue: 'بالتأكيد! الموز يعطيك طاقة فورية لتقفز عالياً بين الأشجار.',
    benefits: ['أعطيك طاقة سريعة للعب', 'أقوي العضلات بلمسة سحرية', 'أجعلك تشعر بالسعادة والبهجة'],
    benefitIcons: ['⚡', '💪', '😊'],
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ad9b588640ba?w=800&h=800&fit=crop'
  },
  {
    id: 'orange',
    name: 'Orange',
    arabicName: 'البرتقالة النشيطة',
    type: 'Citrus',
    arabicType: 'الحمضيات',
    color: 'text-[#9A3412]',
    borderColor: 'border-[#FB923C]',
    bgColor: 'bg-[#FFEDD5]',
    highlightColor: 'text-[#C2410C]',
    emoji: '🍊',
    pronunciation: 'بُرْ-تُ-قالْ',
    description: 'أنا البرتقالة النشيطة، متوهجة كأني شمس صغيرة! بطلة الحماية من البرد وصديقتك الصدوقة في الشتاء.',
    mimoDialogue: 'يا إلهي، رائحتها منعشة جداً! هل هي شمس صغيرة؟',
    berryDialogue: 'إنها البرتقالة، تملك درعاً يحميك من الزكام والبرد.',
    benefits: ['أقوي درع مناعتك', 'أحمي جسمك من الزكام', 'أعطي طاقة متجددة للجسم'],
    benefitIcons: ['🛡️', '❄️', '🔥'],
    imageUrl: 'https://images.unsplash.com/photo-1582284542187-b967b2c93046?w=800&h=800&fit=crop'
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    arabicName: 'الفراولة الرقيقة',
    type: 'Berries',
    arabicType: 'العنبيات',
    color: 'text-[#991B1B]',
    borderColor: 'border-[#F87171]',
    bgColor: 'bg-[#FEE2E2]',
    highlightColor: 'text-[#B91C1C]',
    emoji: '🍓',
    pronunciation: 'فَ-را-وِ-لَه',
    description: 'أنا الفراولة، رقيقة وحلوة المذاق! يلقبونني بـ "الفاكهة المدللة" لأن الجميع يحب شكلي الجذاب وطعمي اللذيذ.',
    mimoDialogue: 'أوه، إنها تشبهكِ تماماً يا بيري! صغيرة وجميلة.',
    berryDialogue: 'شكراً يا ميمو! الفراولة مفيدة للذاكرة، لذا لن تنسى طريق العودة أبداً.',
    benefits: ['أقوي الذاكرة والذكاء', 'أحمي القلب بجمال', 'أجعل ابتسامتك مشرقة'],
    benefitIcons: ['🧠', '❤️', '😁'],
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&h=800&fit=crop'
  },
  {
    id: 'watermelon',
    name: 'Watermelon',
    arabicName: 'البطيخ المنعش',
    type: 'Melons',
    arabicType: 'البطيخيات',
    color: 'text-[#166534]',
    borderColor: 'border-[#4ADE80]',
    bgColor: 'bg-[#F0FDF4]',
    highlightColor: 'text-[#15803d]',
    emoji: '🍉',
    pronunciation: 'بِطْ-طيخْ',
    description: 'أنا البطيخ، ملك الانتعاش في الصيف! مليء بالماء الذي يروي عطشك ويمنحك البرودة والنشاط في الأيام الحارة.',
    mimoDialogue: 'انظروا إلى حجمها! إنها أكبر مني!',
    berryDialogue: 'إنه البطيخ المنعش، مليء بالماء لترتوي في يوم حار.',
    benefits: ['أرطب جسمك في الحر', 'أقوي العضلات بعد اللعب', 'أحافظ على نضارة بشرتك'],
    benefitIcons: ['💧', '💪', '🌟'],
    imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e7831d8?w=800&h=800&fit=crop'
  },
  {
    id: 'mango',
    name: 'Mango',
    arabicName: 'المانجو الاستوائية',
    type: 'Tropical',
    arabicType: 'الفاكهة الاستوائية',
    color: 'text-[#9A3412]',
    borderColor: 'border-[#FB923C]',
    bgColor: 'bg-[#FFF7ED]',
    highlightColor: 'text-[#C2410C]',
    emoji: '🥭',
    pronunciation: 'مانْ-جو',
    description: 'أنا المانجو، ملكة الفواكه الاستوائية! لوني البرتقالي الجميل يعكس طعمي الغني واللذيذ الذي سيعجبك بالتأكيد.',
    mimoDialogue: 'الملكة هنا! المانجو لذيذة جداً يا بيري.',
    berryDialogue: 'بالفعل، وهي تقوي نظرك لتشاهد البستان بوضوح.',
    benefits: ['أقوي نظرك بوضوح تام', 'أحمي جسمك بذكاء من الأمراض', 'أهديء أعصابك وأجعلك تنام بسلام'],
    benefitIcons: ['👁️', '🛡️', '😴'],
    imageUrl: 'https://images.unsplash.com/photo-1553279761-248386377855?w=800&h=800&fit=crop'
  },
  {
    id: 'pineapple',
    name: 'Pineapple',
    arabicName: 'الأناناس المتوج',
    type: 'Tropical',
    arabicType: 'الفاكهة الاستوائية',
    color: 'text-[#92400E]',
    borderColor: 'border-[#FCD34D]',
    bgColor: 'bg-[#FFFBEB]',
    highlightColor: 'text-[#78350F]',
    emoji: '🍍',
    pronunciation: 'أَ-نا-ناصْ',
    description: 'أنا الأناناس، أرتدي تاجاً كالملوك! أعيش في الغابات الاستوائية الدافئة وأحمل طعماً حلواً ومنعشاً.',
    mimoDialogue: 'انظري! هل هذا ملك يرتدي تاجاً؟',
    berryDialogue: 'إنه الأناناس يا ميمو، ملك الهضم والنشاط!',
    benefits: ['أساعدك على الهضم بسرعة', 'أقوي عظامك وجسمك', 'أحارب الجراثيم بقوة'],
    benefitIcons: ['🥣', '🦴', '⚔️'],
    imageUrl: 'https://images.unsplash.com/photo-1550258114-68bd2950569b?w=800&h=800&fit=crop'
  },
  {
    id: 'grapes',
    name: 'Grapes',
    arabicName: 'العنب اللذيذ',
    type: 'Berries',
    arabicType: 'العنبيات',
    color: 'text-[#4C1D95]',
    borderColor: 'border-[#A78BFA]',
    bgColor: 'bg-[#F5F3FF]',
    highlightColor: 'text-[#7C3AED]',
    emoji: '🍇',
    pronunciation: 'عِ-نَبْ',
    description: 'نحن العنب، نعيش في عناقيد جميلة كأننا عائلة واحدة كبيرة ومتماسكة! طعمنا الحلو سيجعلك تبتسم دائماً.',
    mimoDialogue: 'عائلة كبيرة! أحب كيف يمسكون ببعضهم البعض.',
    berryDialogue: 'نعم، العنب يحمي عينيك ويجعلك ترى بوضوح في الظلام.',
    benefits: ['نحن مفيدون جداً لصحة عينيك', 'نحمي بشرتك بجمال ونضارة', 'نحن وجبة خفيفة ومسلية للعب'],
    benefitIcons: ['👁️', '✨', '⚽'],
    imageUrl: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=800&h=800&fit=crop'
  },
  {
    id: 'pear',
    name: 'Pear',
    arabicName: 'الكمثرى الرشيقة',
    type: 'Pome',
    arabicType: 'الفاكهة التفاحية',
    color: 'text-[#166534]',
    borderColor: 'border-[#86EFAC]',
    bgColor: 'bg-[#F0FDF4]',
    highlightColor: 'text-[#15803d]',
    emoji: '🍐',
    pronunciation: 'كُ-مِثْ-رى',
    description: 'أنا الكمثرى، رشيقة وجميلة ولوني الأخضر يريح العين! أحب العيش في الأماكن الهادئة والباردة.',
    mimoDialogue: 'من هذه الفاكهة الأنيقة والجميلة؟',
    berryDialogue: 'إنها الكمثرى، تمنحك الشعور بالشبع والراحة والنشاط.',
    benefits: ['أساعدك على الهضم بسهولة ويسر', 'أحافظ على توازن جسمك ونشاطه', 'أمنحك شعوراً بالشبع والراحة التامة'],
    benefitIcons: ['🥣', '⚖️', '😌'],
    imageUrl: 'https://images.unsplash.com/photo-1541753236788-b0ac175003f7?w=800&h=800&fit=crop'
  }
];
