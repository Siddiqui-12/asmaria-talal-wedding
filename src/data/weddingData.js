import baratImg from '../assets/events/barat.jpg';
import mehndiImg from '../assets/events/mehndi.jpg';
import nikahImg from '../assets/events/nikah.jpg';
import walimaImg from '../assets/events/walima.jpg';

export const weddingData = {
  couple: {
    brideEnglish: 'Asmaria Fatima',
    groomEnglish: 'Talal Uzair',
    brideUrdu: 'اسماریہ فاطمہ',
    groomUrdu: 'طلال عزیر',
    monogram: 'AF • TU',
    hashtag: '#AsmariaFatimaAndTalalUzair',
    weddingDateDisplay: '20 – 25 December 2026',
    hijriDateDisplay: 'Jumada al-Akhirah 1448 AH',
    city: 'Karachi, Pakistan',
    nikahIsoDate: '2026-12-20T13:30:00+05:00',
  },

  islamic: {
    bismillahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
    verseArabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
    verseTranslation:
      '“And among His signs is that He created for you spouses from among yourselves that you may find tranquility in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.”',
    verseReference: 'Surah Ar-Rum • 30 : 21',
    closingDuaArabic: 'بَارَكَ اللّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    closingDuaTranslation:
      'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
  },

  invitation: {
    eyebrow: 'Cordially Invited',
    greetingFallback: 'Dearest Family & Friends',
    urduGreeting: 'السلام علیکم ورحمۃ اللہ وبرکاتہ',
    leadLine: 'With gratitude to Allah (SWT) and the blessings of our elders,',
    brideParents: {
      label: 'Bride’s Family',
      names: 'Mr. & Mrs. Muhammad Kamran Qureshi',
      relation: 'request the honour of your gracious presence at the wedding of their beloved daughter',
    },
    groomParents: {
      label: 'Groom’s Family',
      names: 'Uzair Khan',
      relation: 'together with family, joyfully invite you to celebrate the sacred union of',
    },
    note: 'Your prayers, presence, and warm wishes are the greatest gifts as Asmaria Fatima and Talal Uzair embark on this blessed journey together.',
  },

  events: [
    {
      id: 'nikah',
      title: 'Nikah',
      urduTitle: 'نکاحِ مسنون',
      tag: 'The Sacred Covenant',
      featured: true,
      image: nikahImg,
      imageAlt: 'Mosque courtyard decorated with white flowers for an Islamic Nikah ceremony',
      day: 'Sunday',
      date: '20 December 2026',
      time: 'After Dhuhr Namaz',
      timings: [{ label: 'Ceremony', value: 'After Dhuhr Namaz' }],
      venue: 'Masjid e Aashiq',
      address: 'Bahria Town Karachi, Precinct 1',
      mapUrl: 'https://maps.google.com/?q=Masjid+e+Aashiq+Bahria+Town+Karachi+Precinct+1',
      calendar: {
        start: '20261220T130000',
        end: '20261220T150000',
      },
    },
    {
      id: 'mehndi',
      title: 'Mehndi',
      urduTitle: 'رسمِ حنا و مہندی',
      tag: 'Evening of Joy & Henna',
      featured: false,
      image: mehndiImg,
      imageAlt: 'Pakistani Mehndi celebration with marigold flowers, dholki decor, and yellow outfits',
      day: 'Tuesday',
      date: '22 December 2026',
      time: 'Guest Arrival 7:00 PM',
      timings: [
        { label: 'Guest Arrival', value: '7:00 PM' },
        { label: 'Dinner', value: '8:00 PM' },
      ],
      venue: 'Villa 888, Street 30',
      address: 'Bahria Town Karachi, Precinct 1',
      mapUrl: 'https://maps.google.com/?q=Bahria+Town+Karachi+Precinct+1+Street+30',
      calendar: {
        start: '20261222T190000',
        end: '20261222T230000',
      },
    },
    {
      id: 'barat',
      title: 'Barat',
      urduTitle: 'تقریبِ بارات و رخصتی',
      tag: 'Grand Wedding Reception',
      featured: true,
      image: baratImg,
      imageAlt: 'Grand Pakistani Barat with red bridal dress, groom, and luxury wedding stage',
      day: 'Thursday',
      date: '24 December 2026',
      time: 'Guest Arrival 8:00 PM',
      timings: [
        { label: 'Guest Arrival', value: '8:00 PM' },
        { label: 'Dinner', value: '9:00 PM' },
        { label: 'Rukhsati', value: '10:00 PM' },
      ],
      venue: 'Arena – The Jade Hall',
      address: 'Karachi',
      mapUrl: 'https://maps.google.com/?q=Arena+The+Jade+Hall+Karachi',
      calendar: {
        start: '20261224T200000',
        end: '20261224T233000',
      },
    },
    {
      id: 'walima',
      title: 'Walima',
      urduTitle: 'دعوتِ ولیمہ',
      tag: 'Sunnah Feast & Blessings',
      featured: false,
      image: walimaImg,
      imageAlt: 'Elegant Walima reception stage with white and pastel flowers and luxury lighting',
      day: 'Friday',
      date: '25 December 2026',
      time: 'Guest Arrival 8:00 PM',
      timings: [
        { label: 'Guest Arrival', value: '8:00 PM' },
        { label: 'Dinner', value: '10:00 PM' },
      ],
      venue: 'The Gloriosa',
      address: 'C-42, Block 15, Gulistan-e-Johar, Near Continental Bakery, Karachi',
      mapUrl:
        'https://maps.google.com/?q=The+Gloriosa+C-42+Block+15+Gulistan-e-Johar+Karachi',
      calendar: {
        start: '20261225T200000',
        end: '20261225T233000',
      },
    },
  ],

  rsvp: {
    deadline: 'Kindly respond by 10 December 2026',
    contactName: 'Muhammad Kamran Qureshi',
    phoneDisplay: '03333269358',
    whatsappNumber: '923333269358',
    subtitle:
      'We would be deeply honoured by your gracious presence. Please let us know which celebrations you will be joining.',
  },

  familySignature: 'Qureshi Family',

  rsvpContacts: [
    {
      name: 'Muhammad Kamran Qureshi',
      phoneDisplay: '03333269358',
      phoneHref: 'tel:+923333269358',
      whatsappNumber: '923333269358',
    },
    {
      name: 'Muhammad Kamran Minhas',
      phoneDisplay: '+92 311 2424223',
      phoneHref: 'tel:+923112424223',
      whatsappNumber: '923112424223',
    },
    {
      name: 'Muhammad Hasnain Qureshi',
      phoneDisplay: '03226560130',
      phoneHref: 'tel:+923226560130',
      whatsappNumber: '923226560130',
    },
  ],
};
