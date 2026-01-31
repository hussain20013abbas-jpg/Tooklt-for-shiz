
import { Dua, Amal, MonthInfo, MasailCategory, Scholar, Reciter } from './types';

export interface DayAmaal {
  day: string;
  imam: string;
  tasbih: string;
  wisdom: string;
  color: string;
  ziyaratSnippet: string;
}

export interface Pearl {
  id: string;
  source: string;
  text: string;
  translation: string;
  urduTranslation: string;
  author: string;
  theme: 'Wisdom' | 'Soul' | 'Justice' | 'Love' | 'Patience';
}

export const RECITERS: Reciter[] = [
  { id: 'ar.alafasy', name: 'Alafasy', fullName: 'Mishary Rashid Alafasy', slug: 'mishary_rashid_alafasy' },
  { id: 'ar.abdulsamad', name: 'Abdul Basit', fullName: 'Abdul Basit Abdus Samad', slug: 'abdul_basit_murattal' },
  { id: 'ar.minshawi', name: 'Minshawi', fullName: 'Mohamed Siddiq El-Minshawi', slug: 'muhammad_siddeeq_al-minshaawee' },
  { id: 'ar.husary', name: 'Husary', fullName: 'Mahmoud Khalil Al-Husary', slug: 'mahmoud_khaleel_al-husaree' }
];

export const DIVINE_PEARLS: Pearl[] = [
  { 
    id: 'p1', 
    source: 'Nahj al-Balagha', 
    text: 'الْبُخْلُ عَارٌ، وَالْجُبْنُ مَنْقَصَةٌ، وَالْفَقْرُ يُخْرِسُ الْفَطِينَ عَنْ حُجَّتِهِ', 
    translation: 'Avarice is disgrace; cowardice is a defect; poverty softens the sharp tongue from arguing its case.', 
    urduTranslation: 'بخل عار ہے، بزدلی نقص ہے، اور غربت عقل مند انسان کی زبان کو اس کے دلائل پیش کرنے سے روک دیتی ہے۔',
    author: 'Imam Ali (as)', 
    theme: 'Wisdom' 
  },
  { 
    id: 'p2', 
    source: 'Sahifa al-Sajjadiyya', 
    text: 'يَا مَنْ تُحَلُّ بِهِ عُقَدُ الْمَكَارِهِ، وَيَا مَنْ يُفْثَأُ بِهِ حَدُّ الشَّدَائِدِ', 
    translation: 'O He through whom the knots of detested things are untied, O He through whom the edge of hardships is blunted.', 
    urduTranslation: 'اے وہ جس کے ذریعے ناپسندیدہ گرہیں کھلتی ہیں، اے وہ جس کے ذریعے سختیوں کی دھار کند ہو جاتی ہے۔',
    author: 'Imam Sajjad (as)', 
    theme: 'Soul' 
  },
  { 
    id: 'p3', 
    source: 'Al-Kafi', 
    text: 'مَنْ عَرَفَ نَفْسَهُ فَقَدْ عَرَفَ رَبَّهُ', 
    translation: 'He who knows himself has known his Lord.', 
    urduTranslation: 'جس نے اپنے نفس کو پہچان لیا، تحقیق اس نے اپنے رب کو پہچان لیا۔',
    author: 'Prophet Muhammad (saw)', 
    theme: 'Wisdom' 
  },
  { 
    id: 'p4', 
    source: 'Hadith', 
    text: 'حُسَيْنٌ مِنِّي وَأَنَا مِنْ حُسَيْنٍ', 
    translation: 'Hussain is from me and I am from Hussain.', 
    urduTranslation: 'حسینؑ مجھ سے ہے اور میں حسینؑ سے ہوں۔',
    author: 'Prophet Muhammad (saw)', 
    theme: 'Love' 
  }
];

export const ZIYARATS: Dua[] = [
  {
    id: 'ashura',
    title: 'Ziarat Ashura',
    category: 'Karbala',
    arabic: 'اَلسَّلامُ عَلَيْكَ يا اَبا عَبْدِ اللهِ، اَلسَّلامُ عَلَيْكَ يَا بْنَ رَسُولِ اللهِ، اَلسَّلامُ عَلَيْكَ يا خِيَرَةَ اللهِ وَابْنَ خِيَرَتِهِ، اَلسَّلامُ عَلَيْكَ يَا بْنَ اَميرِ الْمُؤْمِنينَ وَابْنَ سَيِّدِ الْوَصِيّينَ، اَلسَّلامُ عَلَيْكَ يَا بْنَ فاطِمَةَ سَيِّدَةِ نِساءِ الْعالَمينَ، اَلسَّلامُ عَلَيْكَ يا ثارَ اللهِ وَابْنَ ثارِهِ وَالْوِتْرَ الْمَوْتُورَ، اَلسَّلامُ عَلَيْكَ وَعَلَى الْاَرْواحِ الَّتي حَلَّتْ بِفِنائِكَ، عَلَيْكُمْ مِنّي جَميعاً سَلامُ اللهِ اَبَداً ما بَقیتُ وَبَقِيَ اللَّيْلُ وَالنَّهارُ، يا اَبا عَبْدِ اللهِ لَقَدْ عَظُمَتِ الرَّزِيَّةُ وَجَلَّتْ وَعَظُمَتِ الْمُصيبَةُ بِكَ عَلَيْنا وَعَلى جَميعِ اَهْلِ الْاِسْلامِ...',
    translation: 'Peace be upon you, O Abu Abdillah. Peace be upon you, O son of the Messenger of Allah. Peace be upon you, O son of the Commander of the Faithful. I bear witness that you established the prayer and gave the zakat...',
    transliteration: 'Assalamu alayka ya Aba Abdillah...',
    benefits: 'The most powerful means of seeking proximity to Allah through the love of Imam Hussain (as). It ensures divine protection and the intercession of the Ahlulbayt.',
    urduDescription: 'زیارتِ عاشورہ: امام حسین علیہ السلام کے حضور وہ عظیم سلام ہے جو انسان کو اللہ کے مقربین میں شامل کر دیتا ہے۔ یہ زیارت مشکلات کے حل اور دشمنوں کے شر سے بچنے کے لیے اکسیر ہے۔',
    audio: 'https://www.duas.org/audio/Ziarat_Ashura.mp3'
  },
  {
    id: 'ali-najaf-full',
    title: 'Ziarat e Imam Ali (as)',
    category: 'Najaf',
    // Fixed typo in Arabic: الظّallِمينَ -> الظَّالِمِينَ
    arabic: 'اَلسَّلامُ عَلَيْكَ يا أَميرَ الْمُؤْمِنينَ، اَلسَّلامُ عَلَيْكَ يا حَبيبَ اللهِ، اَلسَّلامُ عَلَيْكَ يا صِفْوَةَ اللهِ، اَلسَّلامُ عَلَيْكَ يا وَلِيَّ اللهِ، اَلسَّلامُ عَلَيْكَ يا حُجَّةَ اللهِ، اَلسَّلامُ عَلَيْكَ يا عَمُودَ الدّينِ، وَوارِثَ عِلْمِ الاَْوَّلينَ وَالاْخِرينَ، وَصاحِبَ لِواءِ الْحَمْدِ، وَنَاصِرَ رَسُولِ اللهِ صَلَّى اللهُ عَلَيْهِ وَآلِهِ، وَيَعْسُوبَ الْمُؤْمِنينَ، وَقائِدَ الْغُرِّ الْمُحَجَّلينَ، وَصِيَّ رَسُولِ رَبِّ الْعالَمينَ، وَقَسيمَ الْجَنَّةِ وَالنّارِ، اَشْهَدُ اَنَّكَ قَدْ اَقَمْتَ الصَّلاةَ وَآتَيْتَ الزَّکاةَ وَاَمَرْتَ بِالْمَعْرُوفِ وَنَهَيْتَ عَنِ الْمُنْکَرِ وَاتَّبَعْتَ الرَّسُولَ وَتَلَوْتَ الْکِتابَ حَقَّ تِلاوَتِهِ، وَجاهَدْتَ فِي اللهِ حَقَّ جِهادِهِ، وَصَبَرْتَ عَلَى الاَْذى في جَنْبِهِ حَتّى أَتَاكَ الْيَقينُ، اَشْهَدُ اَنَّ الَّذينَ خالَفُوكَ وَالَّذينَ قَتَلُوكَ مَلْعُونُونَ عَلى لِسانِ Nبِيِّ الاُْمِّيِّ، وَقَدْ خابَ مَنِ افْتَرى، لَعَنَ اللهُ الظَّالِمينَ لَکُمْ مِنَ الاَْوَّلينَ وَالاْخِرينَ، وَضاعَفَ عَلَيْهِمُ الْعَذابَ الاَْليمَ...',
    translation: 'Peace be upon you, O Commander of the Faithful. Peace be upon you, O beloved of Allah. Peace be upon you, O chosen one of Allah. I bear witness that you established prayer, gave zakat, and followed the Messenger of Allah. You recited the Book as it should be recited and strove in the way of Allah as it should be striven...',
    transliteration: 'Assalamu alayka ya Amiral Mu\'minin, assalamu alayka ya Habib-Allah, assalamu alayka ya Sifwat-Allah, assalamu alayka ya Waliyy-Allah...',
    benefits: 'Strengthens the spiritual bond with the Gate of Knowledge. Seeking intercession from Imam Ali (as) brings wisdom, courage, and divine protection to the reciter.',
    urduDescription: 'زیارتِ حضرت علی (ع): بابِ علم اور حق و باطل کے درمیان فرق کرنے والے مولا کے حضور سلامِ عقیدت۔ یہ زیارت معرفت کے حصول اور مشکلات سے نجات کے لیے اکسیر ہے۔',
    audio: 'https://www.duas.org/audio/Ziarat_Imam_Ali.mp3'
  },
  {
    id: 'amin-allah',
    title: 'Ziarat Amin Allah',
    category: 'General',
    arabic: 'اَلسَّلامُ عَلَيْكَ يا اَمينَ اللهِ في اَرْضِهِ وَحُجَّتَهُ عَلى عِبادِهِ، اَلسَّلامُ عَلَيْكَ يا اَميرَ الْمُؤْمِنينَ، اَشْهَدُ اَنَّكَ جاهَدْتَ فِي اللهِ حَقَّ جِهادِهِ، وَعَمِلْتَ بِكِتابِهِ، وَاتَّبَعْتَ سُنَنَ نَبِيِّهِ صَلَّى اللهُ عَلَيْهِ وَآلِهِ، حَتّى دَعاكَ اللهُ اِلى جِوارِهِ، فَقَبَضَكَ اِلَيْهِ بِاخْتِيارِهِ...',
    translation: 'Peace be upon you, O trustee of Allah on His earth and His plea against His servants. Peace be upon you, O Commander of the Faithful...',
    transliteration: 'Assalamu alayka ya amina-llahi fi ardihi...',
    benefits: 'Highly authentic and recommended for all occasions. It is a perfect means of expressing complete trust in Allah and devotion to the Ahlulbayt.',
    urduDescription: 'زیارتِ امین اللہ: یہ ایک انتہائی معتبر زیارت ہے جو امام سجاد (ع) سے مروی ہے۔ یہ دعا اللہ کے فیصلوں پر راضی رہنے کا بہترین طریقہ ہے۔',
    audio: 'https://www.duas.org/audio/Ziarat_Aminullah.mp3'
  },
  {
    id: 'warisa',
    title: 'Ziarat Warisa',
    category: 'Karbala',
    arabic: 'اَلسَّلامُ عَلَيْكَ يا وارِثَ آدَمَ صَفْوَةِ اللهِ، اَلسَّلامُ عَلَيْكَ يا وارِثَ نُوح نَبِيِّ اللهِ، اَلسَّلامُ عَلَيْكَ يا وارِثَ اِبْراهيمَ خَليلِ اللهِ، اَلسَّلامُ عَلَيْكَ يا وارِثَ مُوسى كَليمِ اللهِ، اَلسَّلامُ عَلَيْكَ يا وارِثَ اِبْراهيمَ خَليلِ اللهِ، اَلسَّلامُ عَلَيْكَ يا وارِثَ عيسى رُوحِ اللهِ، اَلسَّلامُ عَلَيْكَ يا وارِثَ مُحَمَّد حَبيبِ اللهِ...',
    translation: 'Peace be upon you, O inheritor of Adam, the chosen of Allah. Peace be upon you, O inheritor of Noah, the prophet of Allah...',
    transliteration: 'Assalamu alayka ya waritha Adama...',
    benefits: 'Connects the reader to the lineage of prophets and the status of Imam Hussain (as) as their inheritor.',
    urduDescription: 'زیارتِ وارثہ: یہ زیارت امام حسین علیہ السلام کو تمام انبیاء کا وارث قرار دیتی ہے۔ اس کی تلاوت سے معرفتِ امام میں اضافہ ہوتا ہے۔',
    audio: 'https://www.duas.org/audio/Ziarat_Warisa.mp3'
  },
  {
    id: 'mahdi-ziyarat',
    title: 'Ziarat e Imam Mahdi (atfs)',
    category: 'Awaited',
    arabic: 'اَلسَّلامُ عَلَيْكَ يا حُجَّةَ اللهِ في اَرْضِهِ، اَلسَّلامُ عَلَيْكَ يا عَيْنَ اللهِ في خَلْقِهِ، اَلسَّلامُ عَلَيْكَ يا نُورَ اللهِ الَّذي يَهْتَدي بِهِ الْمُهْتَدُونَ، وَيُفَرَّجُ بِهِ عَنِ الْمُؤْمِنينَ...',
    translation: 'Peace be upon you, O Proof of Allah on His earth. Peace be upon you, O Eye of Allah among His creation...',
    transliteration: 'Assalamu alayka ya hujjata-llahi fi ardihi...',
    benefits: 'Strengthens the spiritual bond with the Imam of our time and expresses our commitment to his cause.',
    urduDescription: 'زیارتِ امامِ زمانہ (عج): امامِ وقت سے تجدیدِ عہد اور ان کے ظہور کی دعا کا بہترین ذریعہ۔',
    audio: 'https://www.duas.org/audio/Ziarat_Ale_Yasin.mp3'
  }
];

export const POPULAR_DUAS: Dua[] = [
  {
    id: 'kumail',
    title: 'Dua-e-Kumail',
    category: 'Spiritual',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ، وَبِقُوَّتِكَ الَّتِي قَهَرْتَ بِهَا كُلَّ شَيْءٍ، وَخَضَعَ لَهَا كُلُّ شَيْءٍ، وَذَلَّ لَهَا كُلُّ شَيْءٍ، وَبِجَبَرُوتِكَ الَّتِي غَلَبْتَ بِهَا كُلُّ شَيْءٍ...',
    translation: 'O Allah, I ask You by Your mercy which encompasses all things...',
    benefits: 'Taught by Imam Ali (as) to Kumail ibn Ziyad. Recommended for Thursday nights to seek forgiveness and divine protection.',
    urduDescription: 'دعاِ کمیل: امیر المومنین حضرت علی علیہ السلام کی سکھائی ہوئی وہ دعا جو معرفتِ الٰہی اور گناہوں کی بخشش کا خزانہ ہے۔',
    audio: 'https://www.duas.org/audio/Dua_Kumayl.mp3'
  },
  {
    id: 'tawassul',
    title: 'Dua-e-Tawassul',
    category: 'Intercession',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ وَأَتَوَجَّهُ إِلَيْكَ بِنَبِيِّكَ نَبِيِّ الرَّحْمَةِ مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَآلِهِ، يَا أَبَا الْقَاسِمِ، يَا رَسُولَ اللهِ، يَا إِمَامَ الرَّحْمَةِ...',
    translation: 'O Allah, I ask You and turn towards You by Your Prophet...',
    benefits: 'A prayer of intercession, seeking the help of the 14 Infallibles to fulfill one\'s needs.',
    urduDescription: 'دعاِ توسل: اللہ کی بارگاہ میں چودہ معصومین علیہم السلام کا وسیلہ پیش کرنے کی دعا۔',
    audio: 'https://www.duas.org/audio/Dua_Tawassul.mp3'
  },
  {
    id: 'nudbe',
    title: 'Dua-e-Nudbe',
    category: 'Awaited',
    arabic: 'الْحَمْدُ للهِ رَبِّ الْعالَمينَ وَصَلَّى اللهُ عَلى سَيِّدِنا مُحَمَّدٍ نَبِيِّهِ وَآلِهِ وَسَلَّمَ تَسْليماً، اَللّـهُمَّ لَكَ الْحَمْدُ عَلى ما جَرى بِهِ قَضاؤُكَ في اَوْلِيائِكَ الَّذينَ اسْتَخْلَصْتَهُمْ لِنَفْسِكَ وَدينِكَ...',
    translation: 'Praise be to Allah, the Lord of the worlds...',
    benefits: 'Recited on Friday mornings and Eids. It is a lamentation and prayer for the appearance of Imam Mahdi (atfs).',
    urduDescription: 'دعاِ ندبہ: امامِ زمانہ (عج) کے فراق میں تڑپ اور ان کے ظہور کی پکار۔',
    audio: 'https://www.duas.org/audio/Dua_Nudba.mp3'
  },
  {
    id: 'hadith-kisa',
    title: 'Hadith-e-Kisa',
    category: 'Ahlulbayt',
    arabic: 'عَنْ فاطِمَةَ الزَّهْراءِ عَلَيْهَا السَّلامُ بِنْتِ رَسُولِ اللهِ صَلَّى اللهُ عَلَيْهِ وَآلِهِ، قالَتْ: دَخَلَ عَلَيَّ اَبي رَسُولُ اللهِ في بَعْضِ الاَیَّامِ، فَقالَ: اَلسَّلامُ عَلَيْكِ يا فاطِمَةُ...',
    translation: 'Narrated by Fatima al-Zahra (sa)...',
    benefits: 'The Tradition of the Cloak. Brings immense blessings, cures illness, and removes difficulties.',
    urduDescription: 'حدیثِ کساء: پنجتن پاک کی عظمت کا تذکرہ۔ اس کی تلاوت سے گھروں میں برکت نازل ہوتی ہے۔',
    audio: 'https://www.duas.org/audio/Hadith_al_Kisa.mp3'
  }
];

export const SPECIAL_AMALS: Amal[] = [
  {
    id: 'namaz-ghafila',
    title: 'Namaz-e-Ghafila',
    description: 'Specific 2-rakat prayer for fulfilling urgent needs.',
    steps: [
      'Recite 1st Rakat: After Hamd, recite Yunus: 87-88',
      'Recite 2nd Rakat: After Hamd, recite Anam: 59',
      'In Qunoot: Recite the special supplication "Allahumma inni as-aluka bi-mafatih al-ghayb..."'
    ],
    reward: 'Immediate attention to your hajat from the Divine Presence.',
    urduDescription: 'نمازِ غفیلہ: مغرب اور عشاء کے درمیان کی مخصوص نماز جو حاجات کی فوری قبولیت کے لیے جانی جاتی ہے۔'
  },
  {
      id: 'hajat-dua-ali',
      title: 'Hajat Dua of Imam Ali (as)',
      description: 'A powerful prayer for the removal of immense difficulties.',
      steps: [
          'Perform Wudhu and sit facing Qibla',
          'Recite 100 times Salawat',
          'Recite the specified Dua found in Mafatih with deep sincerity',
          'End with Sajdah of gratitude'
      ],
      reward: 'Divine ease in the face of worldly and spiritual hardships.',
      urduDescription: 'دعاِ حاجات: مولا علی علیہ السلام سے مروی وہ دعا جو بڑی سے بڑی مشکل کو حل کرنے کے لیے پڑھی جاتی ہے۔'
  }
];

export const TASBIH_PRESETS = [
  { name: 'Fatima (sa)', label: 'Zahra\'s Tasbih', max: 100 },
  { name: 'Salawat', label: 'Salawat', max: 100 },
  { name: 'Ya Mahdi', label: 'Al-Ajal', max: 313 }
];

export const SCHOLARS: Scholar[] = [
  { name: 'Ayatullah Sistani', title: 'Grand Marja', keyWisdom: "Patience and adherence to the laws of Allah is the only path to salvation." }
];

export const MASAIL: MasailCategory[] = [
  {
    title: 'Prayer (Salat)',
    rulings: [
      { question: 'What is the rule for Qadha prayers?', answer: 'One must fulfill all missed prayers in order before death.' }
    ]
  }
];

export const ALL_MONTHS_AMAAL: (MonthInfo & { description: string, detailedAmals: string[], urduDescription?: string })[] = [
  { 
      name: 'Muharram', 
      significance: 'Gham-e-Hussain', 
      description: 'Month of mourning for the Master of Martyrs.', 
      recommendedAmals: ['Ziarat Ashura', 'Matam-e-Hussain'], 
      detailedAmals: ['Daily Mourning', 'Visiting Shrines'] 
  },
  { 
      name: 'Ramadan', 
      significance: 'Month of the Quran', 
      description: 'The holiest month of fasting and revelation.', 
      recommendedAmals: ['Recitation of Quran', 'Laylatul Qadr Amaal'], 
      detailedAmals: ['Iftaar Hosting', 'Itikaf'] 
  },
  { 
      name: 'Rajab', 
      significance: 'River of Paradise', 
      description: 'A month of seeking intense forgiveness.', 
      recommendedAmals: ['Istighfar', 'Ziarat-e-Rajabiya'], 
      detailedAmals: ['Fasting on 13, 14, 15', 'Umrah'] 
  },
  { 
      name: 'Shaban', 
      significance: 'Prophet\'s Month', 
      description: 'Month dedicated to the Holy Prophet (saw).', 
      recommendedAmals: ['Munajat-e-Shabaniya', 'Salawat'], 
      detailedAmals: ['Celebrating 15th Shaban', 'Fasting'] 
  }
];

export const WEEKLY_AMAAL: DayAmaal[] = [
  { day: 'Saturday', imam: 'Holy Prophet (saw)', tasbih: 'Salawat', wisdom: "The best of you are those with best character.", color: 'emerald-400', ziyaratSnippet: "Peace on the Prophet..." },
  { day: 'Sunday', imam: 'Imam Ali (as) & Lady Fatima (sa)', tasbih: 'Ya Ali / Ya Zahra', wisdom: "Knowledge is better than wealth.", color: 'blue-400', ziyaratSnippet: "Peace on the Commander..." },
  { day: 'Monday', imam: 'Imam Hassan (as) & Imam Hussain (as)', tasbih: 'Ya Hussain', wisdom: "Death with dignity is better than life with humiliation.", color: 'red-400', ziyaratSnippet: "Peace on the Masters of Youth..." },
  { day: 'Tuesday', imam: 'Imam Sajjad, Baqir & Sadiq (as)', tasbih: 'Subhanallah', wisdom: "The truth is a heavy burden.", color: 'yellow-400', ziyaratSnippet: "Peace on the Lights..." },
  { day: 'Wednesday', imam: 'Imam Kadhim, Reza, Jawad & Hadi (as)', tasbih: 'Ya Allah', wisdom: "Silence is a door to wisdom.", color: 'purple-400', ziyaratSnippet: "Peace on the Casket..." },
  { day: 'Thursday', imam: 'Imam Hassan al-Askari (as)', tasbih: 'Al-Hamdulillah', wisdom: "Generosity has a limit.", color: 'orange-400', ziyaratSnippet: "Peace on the Pure One..." },
  { day: 'Friday', imam: 'Imam Mahdi (atfs)', tasbih: 'Salawat', wisdom: "Focus on your deeds, for they are presented to me.", color: 'teal-400', ziyaratSnippet: "Salam to the Expected One..." }
];
