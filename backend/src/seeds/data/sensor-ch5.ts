import { SeedQuestionItem } from './networking-ch1.js';

// Sensor & IoT System (28563) · অধ্যায় ৫: কৃষিক্ষেত্রে আইওটি
// Marked questions from the user's book photos (অনুশীলনী-৫, পৃষ্ঠা ৯১–৯২).
export const iotCh5Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 2) =================
  {
    bookQuestionNo: '১',
    category: 'small',
    questionText: 'GIS ও GPS এর পূর্ণরূপ লেখ।',
    alternativeQuestions: [],
    answerType: 'text',
    answerText: 'GIS = Geographic Information System\nGPS = Global Positioning System.',
    easySummary: 'GIS = Geographic Information System, GPS = Global Positioning System।',
    keyLines: ['GIS = Geographic Information System', 'GPS = Global Positioning System'],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯১ · বাকাশিবো-২০২৫',
    order: 1,
  },
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'যথার্থ চাষ কী?',
    alternativeQuestions: ['অথবা, Precision farming-এর সংজ্ঞা দাও।'],
    answerType: 'text',
    answerText:
      'যথার্থ চাষ হলো কৃষি উৎপাদনের স্থায়িত্ব উন্নত করার জন্য সাময়িক ও স্থানিক পরিবর্তনশীলতা পর্যবেক্ষণ, পরিমাপ এবং প্রতিক্রিয়ার উপর ভিত্তি করে একটি কৃষি ব্যবস্থাপনা কৌশল।',
    easySummary: 'জমির প্রতিটি অংশের অবস্থা মেপে ঠিক যতটুকু পানি, সার বা ওষুধ দরকার ঠিক ততটুকু দেওয়ার আধুনিক চাষ পদ্ধতি।',
    keyLines: ['Precision farming = যথার্থ চাষ', 'সাময়িক ও স্থানিক পরিবর্তনশীলতা পর্যবেক্ষণ, পরিমাপ ও প্রতিক্রিয়া', 'লক্ষ্য: কৃষি উৎপাদনের স্থায়িত্ব উন্নত করা'],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯১ · বাকাশিবো-২০২৪',
    order: 2,
  },

  // ================= MEDIUM (সংক্ষিপ্ত - 2) =================
  {
    bookQuestionNo: '১',
    category: 'medium',
    questionText: 'স্মার্ট এগ্রিকালচারের অসুবিধাগুলো বর্ণনা কর।',
    alternativeQuestions: ['অথবা, স্মার্ট এগ্রিকালচারের কয়েকটি অসুবিধা লেখ।'],
    answerType: 'list',
    answerText: 'স্মার্ট এগ্রিকাচারের অসুবিধা :',
    answerPoints: [
      { title: '১। উচ্চ বিনিয়োগ খরচ', text: 'স্মার্ট কৃষি টেকনোলজির জন্য সেন্সর, ড্রোন, ডাটা অ্যানালাইসিস সফটওয়্যার ইত্যাদি প্রযুক্তিগত সরঞ্জামের প্রয়োজন হয়। এ সরঞ্জামগুলোর দাম বেশি হতে পারে এবং কৃষকদের জন্য এ প্রযুক্তি গ্রহণ করা কঠিন হতে পারে।' },
      { title: '২। প্রযুক্তিগত দক্ষতার প্রয়োজন', text: 'স্মার্ট এগ্রিকাচার প্রযুক্তির জন্য প্রযুক্তিগত দক্ষতা প্রয়োজন। এর অর্থ হলো এ প্রযুক্তি ব্যবহার করার জন্য কৃষকদের প্রশিক্ষণ দরকার।' },
      { title: '৩। কর্মসংস্থানের ক্ষতি', text: 'স্মার্ট এগ্রিকাচার প্রযুক্তির স্বয়ংক্রিয়তা কৃষিকাজে জনবলের প্রয়োজনীয়তা হ্রাস করতে পারে, ফলে কর্মসংস্থানের ক্ষতি হতে পারে।' },
    ],
    easySummary: 'স্মার্ট কৃষির ৩টি বড় অসুবিধা: যন্ত্রপাতির দাম বেশি, চালাতে প্রশিক্ষণ লাগে, আর যন্ত্র কাজ করায় শ্রমিকের কাজ কমে যায়।',
    keyLines: ['উচ্চ বিনিয়োগ খরচ', 'প্রযুক্তিগত দক্ষতার প্রয়োজন', 'কর্মসংস্থানের ক্ষতি'],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯২ · বাকাশিবো-২০২৫',
    order: 3,
  },
  {
    bookQuestionNo: '২',
    category: 'medium',
    questionText: 'ফসল ব্যবস্থাপনায় IoT-এর ব্যবহারগুলো লেখ।',
    alternativeQuestions: ['অথবা, Crop management-এ IoT এর ব্যবহার লেখ।'],
    answerType: 'table',
    answerText: 'নিম্নলিখিত IoT অ্যাপ্লিকেশনগুলো শস্য ব্যবস্থাপনার জন্য ব্যবহৃত হয়, যেমন—',
    answerTable: {
      headers: ['ক্রম', 'ব্যবহার', 'ক্রম', 'ব্যবহার'],
      rows: [
        ['১', 'মাটি পর্যবেক্ষণ', '২', 'স্বয়ংক্রিয় সেচ ব্যবস্থা'],
        ['৩', 'আবহাওয়া পর্যবেক্ষণ', '৪', 'ফসল পর্যবেক্ষণ'],
        ['৫', 'কীটপতঙ্গ এবং রোগ পর্যবেক্ষণ', '৬', 'যথার্থ কৃষি'],
        ['৭', 'প্রেডিকটিভ বিশ্লেষণ', '৮', 'সাপ্লাই চেইন ম্যানেজমেন্ট'],
        ['৯', 'ফসল অপ্টিমাইজেশন', '১০', 'গবাদি পশু পর্যবেক্ষণ'],
      ],
    },
    easySummary: 'মাটি, আবহাওয়া, ফসল, পোকামাকড় ও গবাদি পশু পর্যবেক্ষণ; স্বয়ংক্রিয় সেচ; যথার্থ কৃষি; প্রেডিকটিভ বিশ্লেষণ; সাপ্লাই চেইন ও ফসল অপ্টিমাইজেশন।',
    keyLines: ['মোট ১০টি ব্যবহার', 'পর্যবেক্ষণ: মাটি, আবহাওয়া, ফসল, কীটপতঙ্গ, গবাদি পশু'],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯২',
    order: 4,
  },
];
