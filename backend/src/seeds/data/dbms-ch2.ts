import { SeedQuestionItem } from './networking-ch1.js';

export const dbmsCh2Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 8) =================
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'ডাটাবেস প্রশাসক কী?',
    alternativeQuestions: [
      'অথবা, Database administrator কী?',
      'অথবা, Database administrator-এর সংজ্ঞা দাও।',
      'অথবা, Database administrator বলতে কী বুঝায়?',
      'অথবা, ডাটাবেস (Administrator) কী?',
    ],
    answerType: 'text',
    answerText:
      'ডাটাবেস ম্যানেজমেন্ট সিস্টেমে যে ব্যক্তি কেন্দ্রীয়ভাবে ডাটাবেসকে ডিজাইন, ডাটার প্রবাহকে কন্ট্রোল, ডাটাবেস পরিচালনা ইত্যাদি কার্যক্রমের দায়িত্ব পালন করে থাকে, সে ব্যক্তিকে ডাটাবেস অ্যাডমিনিস্ট্রেটর বলা হয়।',
    easySummary:
      'যিনি পুরো ডাটাবেস ডিজাইন করেন, কে কী দেখতে পারবে তা ঠিক করেন এবং ডাটাবেসের নিরাপত্তা ও ব্যাকআপ সামলান, তিনিই ডাটাবেস অ্যাডমিনিস্ট্রেটর (DBA)।',
    keyLines: [
      'কেন্দ্রীয়ভাবে ডাটাবেস ডিজাইন, ডাটার প্রবাহ নিয়ন্ত্রণ ও পরিচালনাকারী ব্যক্তি',
      'সংক্ষেপে DBA (Database Administrator) বলা হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৮',
    order: 1,
  },
  {
    bookQuestionNo: '৩',
    category: 'small',
    questionText: 'ডিডিএল (DDL) কী?',
    alternativeQuestions: [
      'অথবা, ডাটাবেসে DDL-এর প্রয়োজনীয়তা কী?',
      'অথবা, DDL-এর সংজ্ঞা দাও।',
    ],
    answerType: 'text',
    answerText:
      'DDL : DDL বা Data Definition Language হলো SQL-এর একটি অংশ, যা ডাটাবেস স্কিমার স্ট্রাকচার তৈরি এবং ডিলিট করার কাজে ব্যবহৃত হয়। DDL মূলত ডাটাবেসের মেটাডাটা (Metadata) নিয়ন্ত্রণ করে, যা ব্যাখ্যা করে যে ডাটা কীভাবে সংরক্ষিত, সংগঠিত এবং পরিচালনা করা হয়।',
    easySummary:
      'ডাটাবেসের টেবিল তৈরি করা (CREATE), পরিবর্তন করা (ALTER) বা মুছে ফেলার (DROP) জন্য ব্যবহৃত SQL কমান্ডের অংশই হলো DDL।',
    keyLines: [
      'DDL = Data Definition Language',
      'ডাটাবেস স্কিমার স্ট্রাকচার তৈরি, পরিবর্তন ও ডিলিট করতে এবং মেটাডাটা নিয়ন্ত্রণে ব্যবহৃত হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৮',
    order: 2,
  },
  {
    bookQuestionNo: '৪',
    category: 'small',
    questionText: 'ডাটাবেস আপডেটিং বলতে কী বুঝায়?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'প্রয়োজনের তাগিদে ডাটাবেস হতে অতিরিক্ত ডাটা মুছে ফেলা, এতে নতুন ডাটা ইনসার্ট করা এবং ডাটার আংশিক পরিবর্তন করার প্রক্রিয়াকেই ডাটাবেস আপডেটিং বুঝায়।',
    easySummary:
      'ডাটাবেসে নতুন তথ্য যোগ করা, পুরনো অপ্রয়োজনীয় তথ্য মুছে ফেলা কিংবা আগের তথ্য সংশোধন করাকেই ডাটাবেস আপডেটিং বলে।',
    keyLines: [
      'নতুন ডাটা ইনসার্ট করা, অতিরিক্ত ডাটা মুছে ফেলা এবং ডাটার আংশিক পরিবর্তন করা',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৮',
    order: 3,
  },
  {
    bookQuestionNo: '৫',
    category: 'small',
    questionText: 'একটি Table তৈরির Syntax লেখ।',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'CREATE TABLE table_name\n(column_name datatype(size), Column_name datatype(size));',
    easySummary:
      'SQL-এ নতুন টেবিল বানাতে CREATE TABLE লিখে টেবিলের নাম ও প্রথম বন্ধনীর ভেতরে কলামের নাম ও ডাটাটাইপ দিতে হয়।',
    keyLines: [
      'CREATE TABLE table_name (column_name datatype(size), ...);',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৯',
    order: 4,
  },
  {
    bookQuestionNo: '৯',
    category: 'small',
    questionText: 'অবজেক্ট কী?',
    alternativeQuestions: ['অথবা, Object-এর কাজ কী?'],
    answerType: 'text',
    answerText:
      'Object হলো Object Oriented Programming Language-এর একটি অতি গুরুত্বপূর্ণ অংশ। এটি একটি User defined entity যা ডাটা ও ফাংশনকে একত্রে ধারণ করে।',
    easySummary:
      'অবজেক্ট হলো প্রোগ্রামিং ও অবজেক্ট-ভিত্তিক ডাটা মডেলের এমন একটি একক, যার নিজস্ব তথ্য (Attribute) ও কাজের ক্ষমতা (Method) থাকে।',
    keyLines: [
      'Object Oriented Programming Language-এর গুরুত্বপূর্ণ অংশ',
      'User defined entity হিসেবে ডাটা ও কোড ধারণ করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৯',
    order: 5,
  },
  {
    bookQuestionNo: '১০',
    category: 'small',
    questionText: 'ডাটাবেস ম্যানেজারের কাজ কী?',
    alternativeQuestions: [],
    answerType: 'list',
    answerText: 'ডাটাবেস ম্যানেজারের কাজগুলো হলো—',
    answerPoints: [
      { text: '(ক) ফাইল ম্যানেজারের সাথে পারস্পরিক ক্রিয়াকরণ' },
      { text: '(খ) ইনটিগ্রিটি ইনফোর্সমেন্ট' },
      { text: '(গ) সিকিউরিটি ইনফোর্সমেন্ট' },
      { text: '(ঘ) ব্যাকআপ ও রিকভারি' },
      { text: '(ঙ) কনকারেন্সি কন্ট্রোল।' },
    ],
    easySummary:
      'ডাটাবেস ম্যানেজার হলো একটি সফটওয়্যার মডিউল, যা ফাইল সিস্টেমের সাথে সমন্বয়, নিরাপত্তা, শর্ত রক্ষা, ব্যাকআপ এবং একসাথে বহু ইউজারের কাজ সামলায়।',
    keyLines: [
      '৫টি কাজ: ফাইল ম্যানেজারের সাথে ক্রিয়াকরণ, ইনটিগ্রিটি, সিকিউরিটি, ব্যাকআপ-রিকভারি ও কনকারেন্সি কন্ট্রোল',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৯',
    order: 6,
  },
  {
    bookQuestionNo: '১২',
    category: 'small',
    questionText: 'DML-এর প্রকারভেদ লেখ।',
    alternativeQuestions: ['অথবা, Data manipulation language-এর প্রকারভেদ লেখ।'],
    answerType: 'list',
    answerText: 'DML-কে দু’ভাগে বিভক্ত করা যায়; যথা—',
    answerPoints: [
      { text: '(ক) প্রসিডিউরাল DML (Procedural DML) ও' },
      { text: '(খ) নন-প্রসিডিউরাল DML (Non-procedural DML)।' },
    ],
    easySummary:
      'ডাটাবেস ম্যানিপুলেশন ল্যাঙ্গুয়েজ ২ প্রকার: প্রসিডিউরাল (কী এবং কীভাবে উভয়ই বলতে হয়) এবং নন-প্রসিডিউরাল (শুধু কী চাই তা বললেই চলে)।',
    keyLines: [
      'DML ২ প্রকার: (ক) প্রসিডিউরাল DML ও (খ) নন-প্রসিডিউরাল DML',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৯',
    order: 7,
  },
  {
    bookQuestionNo: '১৩',
    category: 'small',
    questionText: 'ডিএমএল (DML) কী?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'DML বা Data Manipulation Language, SQL (Structured Query Language) এর একটি অংশ, যা ডাটাগুলোর সাথে ম্যানিপুলেশন সম্পর্কিত অপারেশন চালায়। এটি বিশেষভাবে ডাটার পরিবর্তন, আপডেট, পুনরুদ্ধার ইত্যাদির জন্য ব্যবহার করা হয়। DML প্রধানত ডাটাকে ম্যানেজ করার জন্য, অর্থাৎ ডাটা ইনসার্ট, মডিফাই, কুয়েরি এবং ডিলিটে ব্যবহৃত হয়। এটি ডাটাবেস স্ট্রাকচারের পরিবর্তন না করে শুধুমাত্র ডাটাগুলোকে ম্যানিপুলেট করে।',
    easySummary:
      'টেবিলের ভেতরে নতুন ডাটা ঢোকানো (Insert), দেখা (Select), বদলানো (Update) এবং মোছা (Delete)—এসব কাজের জন্য যে ভাষা ব্যবহার হয় তাই DML।',
    keyLines: [
      'DML = Data Manipulation Language',
      'ডাটা ইনসার্ট, মডিফাই, কুয়েরি (পুনরুদ্ধার) এবং ডিলিটে ব্যবহৃত হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৯',
    order: 8,
  },

  // ================= MEDIUM (সংক্ষিপ্ত - 7) =================
  {
    bookQuestionNo: '১',
    category: 'medium',
    questionText: 'ডিএমএল (DML)-এর মৌলিক অপারেশনগুলো বর্ণনা কর।',
    alternativeQuestions: [
      'অথবা, DML-এর বেসিক অপারেশনগুলো লেখ।',
      'অথবা, DML-এর মৌলিক Operation লেখ।',
    ],
    answerType: 'structured',
    answerText: 'DML-এর চারটি মৌলিক অপারেশন নিচে বর্ণনা করা হলো—',
    answerPoints: [
      {
        title: '(ক) ডাটাবেসে জমাকৃত তথ্য পুনরুদ্ধার (Retrieval of Information stored in the database)',
        text: 'এ অপারেশনের সাহায্যে ডাটাবেস হতে তথ্য উদ্ধার করা হয়। একে কুয়েরি (Query) বলে। অর্থাৎ, কুয়েরি (Query) হলো একটি স্টেটমেন্ট (Statement), যার সাহায্যে ডাটাবেস থেকে তথ্য উদ্ধার (Retrieve) করা যায়। আর DML-এর যে অংশ কুয়েরি প্রসেসিং (Query processing) এর জন্য ব্যবহৃত হয়, তাকে কুয়েরি ল্যাংগুয়েজ (Query language) বলে।',
      },
      {
        title: '(খ) ডাটাবেসে নতুন ডাটা প্রবেশ করানো (Insertion of new data into the database)',
        text: 'এ অপারেশনের সাহায্যে ডাটাবেসে নতুন তথ্য জমা করা হয়। এটির জন্য সাধারণত স্টোর বা ইনসার্ট কমান্ড ব্যবহার করা হয়।',
      },
      {
        title: '(গ) ডাটাবেস হতে অপ্রয়োজনীয় তথ্য মুছে ফেলা (Deletion of information from the database)',
        text: 'এ অপারেশনের সাহায্যে ডাটাবেস হতে অপ্রয়োজনীয় ডাটা মুছে ফেলা (Delete) হয়। এর জন্য সাধারণত ডিলিট (Delete) কমান্ড ব্যবহার করা হয়।',
      },
      {
        title: '(ঘ) ডাটাবেসে জমাকৃত ডাটা পরিবর্তনকরণ (Modification of information stored in the database)',
        text: 'এ অপারেশনের সাহায্যে ডাটাবেসে জমাকৃত (Existing) ডাটাকে পরিবর্তন (Update) করা হয়। এর জন্য সাধারণত মডিফাই বা আপডেট কমান্ড ব্যবহার করা হয়।',
      },
    ],
    easySummary:
      'DML-এর ৪টি মূল কাজ: তথ্য খুঁজে আনা (Select), নতুন তথ্য যোগ করা (Insert), পুরনো তথ্য বদলানো (Update) এবং অপ্রয়োজনীয় তথ্য মুছে ফেলা (Delete)।',
    keyLines: [
      '৪টি মৌলিক অপারেশন: Retrieval (পুনরুদ্ধার), Insertion (প্রবেশ), Deletion (মুছে ফেলা) ও Modification (পরিবর্তন)',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪০',
    order: 9,
  },
  {
    bookQuestionNo: '২',
    category: 'medium',
    questionText: 'DDL ও DML-এর মধ্যে পার্থক্য লেখ।',
    alternativeQuestions: ['অথবা, DDL এবং DML-এর মাঝে পার্থক্য লেখ।'],
    answerType: 'table',
    answerText: 'DDL এবং DML-এর মাঝে পার্থক্য নিম্নরূপ—',
    answerTable: {
      headers: ['DDL', 'DML'],
      rows: [
        ['১। DDL-এর পূর্ণরূপ Data Definition Language.', '১। DML-এর পূর্ণরূপ Data Manipulation Language.'],
        ['২। ডাটাবেসের মূল কাঠামো ডাটাবেস স্কিমাকে বর্ণনা বা ডিজাইন করার জন্য এটি ব্যবহৃত হয়।', '২। ডাটাবেসে কুয়েরি বা আপডেট অপারেশন সম্পন্ন করার জন্য এটি ব্যবহৃত হয়।'],
        ['৩। এই Language দ্বারা Database table create করা হয়।', '৩। এই Language দ্বারা Database-এ table edit বা ডাটা পরিবর্তন করা হয়।'],
        ['৪। বিভিন্ন ধরনের ইনটিগ্রিটি কনস্ট্রেইন্ট ব্যবহৃত হয়।', '৪। শর্তসাপেক্ষে কুয়েরি করা যায়।'],
        ['৫। এটি Design language.', '৫। এটি Manipulation language.'],
      ],
    },
    easySummary:
      'DDL হলো ঘরের কাঠামো/টেবিল বানানোর ভাষা (Create, Drop, Alter), আর DML হলো সেই টেবিলের ভেতরের ডাটা দেখা ও পরিবর্তন করার ভাষা (Select, Insert, Update, Delete)।',
    keyLines: [
      'পূর্ণনাম: Data Definition Language vs Data Manipulation Language',
      'কাজ: স্কিমা/টেবিল ডিজাইন করা vs ডাটা কুয়েরি ও আপডেট করা',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪০',
    order: 10,
  },
  {
    bookQuestionNo: '৩',
    category: 'medium',
    questionText: 'রিলেশনাল ডাটা মডেলের সুবিধাগুলো লেখ।',
    alternativeQuestions: [
      'অথবা, গতানুগতিক ফাইল সিস্টেম অপেক্ষায় রিলেশনাল ডাটাবেস সিস্টেমের সুবিধাগুলো কী কী?',
      'অথবা, Relational model-এর সুবিধা লেখ।',
      'অথবা, রিলেশনাল ডাটা মডেলের সুবিধাগুলো লেখ।',
    ],
    answerType: 'list',
    answerText: 'রিলেশনাল ডাটা মডেল হলো আধুনিক ডাটা মডেল। নিম্নে তার সুবিধা উল্লেখ করা হলো—',
    answerPoints: [
      { text: '(ক) এর গঠন অত্যন্ত সরল। কারণ এতে ডাটা টেবিল আকারে থাকে।' },
      { text: '(খ) এতে কুয়েরি করা তুলনামূলকভাবে সহজ।' },
      { text: '(গ) এ মডেলে ডাটা ইনসার্শন, ডিলিশন ও মডিফিকেশন করা সহজ।' },
      { text: '(ঘ) এতে রিলেশনাল অ্যালজেবরা ব্যবহার করা যায়।' },
      { text: '(ঙ) বিভিন্ন ধরনের অপারেশনের ক্ষেত্রে এতে ভুল খুবই কম সংঘটিত হয়।' },
    ],
    easySummary:
      'রিলেশনাল মডেলে তথ্যগুলো সারি-কলামের টেবিল আকারে থাকে বলে বোঝা সহজ, SQL কুয়েরি করা সহজ এবং ভুল হওয়ার সম্ভাবনা অনেক কম।',
    keyLines: [
      'ডাটা টেবিল আকারে থাকে তাই গঠন সরল',
      'কুয়েরি, ইনসার্শন, ডিলিশন, মডিফিকেশন সহজ ও ভুল কম হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪০',
    order: 11,
  },
  {
    bookQuestionNo: '৪',
    category: 'medium',
    questionText: 'DML-এর মৌলিক অপারেশনগুলোর নাম লেখ।',
    alternativeQuestions: [
      'অথবা, DML-এর মৌলিক অপারেশনগুলোর বর্ণনা দাও।',
      'অথবা, উদাহরণসহ DML-এর অপারেশনগুলো বর্ণনা কর।',
      'অথবা, DML-এর Operation গুলো কী কী?',
    ],
    answerType: 'list',
    answerText: 'নিম্নে DML-এর মৌলিক অপারেশনগুলোর নাম দেয়া হলো—',
    answerPoints: [
      { text: '(ক) ডাটাবেসে জমাকৃত তথ্য পুনরুদ্ধারকরণ (Retrieve / Select)' },
      { text: '(খ) ডাটাবেসে নতুন ডাটা সন্নিবেশকরণ (Insert)' },
      { text: '(গ) ডাটাবেস হতে অপ্রয়োজনীয় ডাটা মুছে ফেলা (Delete) এবং' },
      { text: '(ঘ) ডাটাবেসে জমাকৃত ডাটা প্রয়োজনে পরিবর্তনকরণ (Update)।' },
    ],
    easySummary:
      'ডাটাবেস ম্যানিপুলেশনের ৪টি মৌলিক কাজ হলো: পুনরুদ্ধার (Select), সন্নিবেশ (Insert), মোছা (Delete) ও পরিবর্তন (Update)।',
    keyLines: [
      'তথ্য পুনরুদ্ধার, নতুন ডাটা সন্নিবেশ, অপ্রয়োজনীয় ডাটা মুছে ফেলা ও পরিবর্তনকরণ',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪০',
    order: 12,
  },
  {
    bookQuestionNo: '৫',
    category: 'medium',
    questionText: 'ডাটা ডিকশনারির প্রয়োজনীয়তা লেখ।',
    alternativeQuestions: ['অথবা, Database-এ Data dictionary-এর গুরুত্ব লেখ।'],
    answerType: 'text',
    answerText:
      'DDL স্টেটমেন্টগুলোকে কম্পাইল করার পর এক সেট টেবিল তৈরি হয়। এদেরকে একটি বিশেষ ধরনের ফাইলে জমা করা হয়। এ ফাইলকেই ডাটা ডিকশনারি বলে। DBMS-এ প্রকৃতপক্ষে ডাটা ডিকশনারি (Data dictionary) বিশেষ উদ্দেশ্যে ব্যবহৃত হয়। এটি এমন একটি স্পেশাল পারপাস সিস্টেম (Special purpose system), যার কাজ হলো ডাটাবেস-এর কনটেন্ট (Content)-কে বর্ণনা করা এবং এমন একটি ফাইল, যা মেটাডাটা (Metadata) অর্থাৎ ডাটার সম্পর্কিত ডাটা (Data about data) দ্বারা গঠিত। ডাটাবেস ম্যানেজমেন্ট সিস্টেম (Database management system) ডাটাবেসে প্রকৃত ডাটা পড়া বা পরিবর্তন (Actual data read or modify) করার পূর্বেই ডাটা ডিকশনারি (Data dictionary) ফাইলের সাথে পরামর্শ করে থাকে। অতএব বলা যায় যে, DBMS-এ ডাটা ডিকশনারির প্রয়োজনীয়তা অপরিসীম।',
    easySummary:
      'ডাটা ডিকশনারি হলো ডাটাবেসের অভিধান, যেখানে টেবিল-কলামের মেটাডাটা জমা থাকে। যেকোনো ডাটা পড়ার বা লেখার আগে DBMS প্রথমে এই ডিকশনারি দেখে নেয়।',
    keyLines: [
      'DDL কম্পাইল হয়ে যে বিশেষ ফাইলে মেটাডাটা জমা হয় তাই ডাটা ডিকশনারি',
      'প্রকৃত ডাটা পড়া বা পরিবর্তনের আগেই DBMS এর সাথে পরামর্শ করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪১',
    order: 13,
  },
  {
    bookQuestionNo: '৭',
    category: 'medium',
    questionText: 'ডাটাবেস অ্যাডমিনিস্ট্রেটর-এর কাজগুলো লেখ।',
    alternativeQuestions: ['অথবা, ডাটাবেস অ্যাডমিনিস্ট্রেটরের কাজ কী?'],
    answerType: 'list',
    answerText: 'ডাটাবেস অ্যাডমিনিস্ট্রেটর-এর কাজগুলো নিম্নে তুলে ধরা হলো—',
    answerPoints: [
      { text: '(ক) স্কিমা ডেফিনিশন (Schema definition)' },
      { text: '(খ) স্টোরেজ স্ট্রাকচার এবং অ্যাক্সেস মেথড ডেফিনিশন' },
      { text: '(গ) স্কিমা এবং ফিজিক্যাল অর্গানাইজেশন মডিফিকেশন' },
      { text: '(ঘ) ডাটা প্রবেশের কর্তৃত্বের জন্য অনুমতি প্রদান (Authorization)' },
      { text: '(ঙ) ইনটিগ্রিটি কনস্ট্রেইন্ট স্পেসিফিকেশন।' },
    ],
    easySummary:
      'DBA-এর প্রধান ৫টি কাজ: ডাটাবেস ডিজাইন (স্কিমা), কোথায় কীভাবে ডাটা জমা থাকবে তা ঠিক করা, প্রয়োজনে বদলানো, ইউজারদের পারমিশন দেওয়া এবং ডাটার শর্ত নির্ধারণ করা।',
    keyLines: [
      'স্কিমা ডেফিনিশন ও মডিফিকেশন',
      'স্টোরেজ স্ট্রাকচার ও অ্যাক্সেস মেথড নির্ধারণ',
      'ইউজারদের ডাটা প্রবেশের অনুমতি প্রদান ও ইনটিগ্রিটি শর্ত নির্ধারণ',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪১',
    order: 14,
  },
  {
    bookQuestionNo: '৯',
    category: 'medium',
    questionText: 'প্রসিডিউরাল DML ও নন-প্রসিডিউরাল DML-এর পার্থক্য লেখ।',
    alternativeQuestions: [],
    answerType: 'table',
    answerText: 'প্রসিডিউরাল DML ও নন-প্রসিডিউরাল DML-এর পার্থক্য নিম্নরূপ—',
    answerTable: {
      headers: ['প্রসিডিউরাল DML', 'নন-প্রসিডিউরাল DML'],
      rows: [
        [
          '১। এ প্রকার DML-এ কী ধরনের ডাটা, কোথা থেকে ও কীভাবে ডাটাবেসে জমা হবে, ব্যবহারকারীকে তা উল্লেখ করতে হয়।',
          '১। এ প্রকার DML-এ কী ধরনের ডাটা, ডাটাবেসে জমা হবে ব্যবহারকারীকে শুধুমাত্র তা উল্লেখ করতে হয়।',
        ],
        [
          '২। এতে কীভাবে ডাটা, ডাটাবেসে জমা হবে, ব্যবহারকারী তাও উল্লেখ করতে হয়।',
          '২। এটি কীভাবে ডাটা, ডাটাবেসে জমা হবে, ব্যবহারকারীকে তা উল্লেখ করতে হয় না।',
        ],
        ['৩। এর অপারেশন তুলনামূলক জটিল প্রকৃতির।', '৩। এর অপারেশন তুলনামূলকভাবে সরল প্রকৃতির।'],
        ['৪। এটি শিক্ষা করা কঠিন।', '৪। এটি শিক্ষা করা তুলনামূলকভাবে সহজ।'],
      ],
    },
    easySummary:
      'প্রসিডিউরাল DML-এ "কী ডাটা চাই" এবং "কীভাবে আনতে হবে" দুটোই বলতে হয় (জটিল); আর নন-প্রসিডিউরাল DML-এ শুধু "কী চাই" বললেই হয় (সহজ, যেমন SQL)।',
    keyLines: [
      'প্রসিডিউরাল: কী ডাটা + কীভাবে আনতে হবে (জটিল ও শেখা কঠিন)',
      'নন-প্রসিডিউরাল: শুধু কী ডাটা চাই (সরল ও শেখা সহজ)',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪২',
    order: 15,
  },

  // ================= LARGE (রচনামূলক - 2) =================
  {
    bookQuestionNo: '১',
    category: 'large',
    questionText: 'ডাটাবেস অ্যাডমিনিস্ট্রেটরের বা প্রশাসকের কাজ বর্ণনা কর।',
    alternativeQuestions: [
      'অথবা, ডাটাবেস Administrator-এর কাজ বর্ণনা কর।',
      'অথবা, Database administrator-এর কাজগুলো লেখ।',
      'অথবা, Database Administrator-এর কার্যাবলি বর্ণনা কর।',
    ],
    answerType: 'structured',
    answerText:
      'ডাটাবেস সিস্টেমের কেন্দ্রীয় সমন্বয়কারী, নকশাকার ও রক্ষক হলেন ডাটাবেস অ্যাডমিনিস্ট্রেটর (DBA)। ডাটাবেস ও এর ব্যবহারকারীদের ওপর তাঁর সম্পূর্ণ নিয়ন্ত্রণ থাকে। নিচে DBA-এর প্রধান কাজগুলো বর্ণনা করা হলো—',
    answerPoints: [
      {
        title: '১। স্কিমা ডেফিনিশন (Schema Definition)',
        text: 'প্রতিষ্ঠানের প্রয়োজন অনুযায়ী DDL ব্যবহার করে ডাটাবেসের মূল নকশা বা স্কিমা তৈরি করা, যা ডাটা ডিকশনারিতে সংরক্ষিত হয়।',
      },
      {
        title: '২। স্টোরেজ স্ট্রাকচার ও অ্যাক্সেস মেথড ডেফিনিশন',
        text: 'ডাটা ডিস্কে কীভাবে সাজানো থাকবে, ইনডেক্স কীভাবে তৈরি হবে এবং ব্যবহারকারীরা কত দ্রুত ডাটা খুঁজে পাবে তার কৌশল নির্ধারণ করা।',
      },
      {
        title: '৩। স্কিমা ও ফিজিক্যাল অর্গানাইজেশন মডিফিকেশন',
        text: 'ব্যবসা বা প্রতিষ্ঠানের চাহিদা পরিবর্তিত হলে পারফরম্যান্স বাড়ানোর জন্য ডাটাবেসের স্কিমা বা স্টোরেজ কাঠামো আপডেট করা।',
      },
      {
        title: '৪। ডাটা প্রবেশের অনুমতি প্রদান (Authorization for Data Access)',
        text: 'কোন ব্যবহারকারী ডাটাবেসের কোন টেবিল বা কলাম দেখতে, যোগ করতে বা পরিবর্তন করতে পারবে তা নির্ধারণ করে নিরাপত্তা নিশ্চিত করা।',
      },
      {
        title: '৫। ইনটিগ্রিটি কনস্ট্রেইন্ট স্পেসিফিকেশন ও ব্যাকআপ-রিকভারি',
        text: 'ভুল ডাটা প্রবেশ রোধ করতে শর্ত (Constraint) আরোপ করা এবং হার্ডওয়্যার বা সফটওয়্যার ক্র্যাশ করলে যেন ডাটা না হারায় সেজন্য নিয়মিত ব্যাকআপ ও রিকভারির ব্যবস্থা রাখা।',
      },
    ],
    easySummary:
      'DBA হলেন ডাটাবেসের প্রধান অভিভাবক—তিনি ডাটাবেসের কাঠামো (স্কিমা) বানান, স্টোরেজ ঠিক করেন, প্রয়োজনে আপডেট করেন, ইউজারদের অনুমতি দেন এবং ব্যাকআপ-নিরাপত্তা রক্ষা করেন।',
    keyLines: [
      '১। স্কিমা ডেফিনিশন ও ২। স্টোরেজ স্ট্রাকচার এবং অ্যাক্সেস মেথড নির্ধারণ',
      '৩। স্কিমা ও ফিজিক্যাল অর্গানাইজেশন মডিফিকেশন',
      '৪। ডাটা প্রবেশের অনুমতি (Authorization) ও ৫। ইনটিগ্রিটি + ব্যাকআপ-রিকভারি',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ২.৫ (পৃষ্ঠা ৪২)',
    order: 16,
  },
  {
    bookQuestionNo: '২',
    category: 'large',
    questionText: 'ফাংশনাল কম্পোনেন্টস চিত্রসহ বর্ণনা কর।',
    alternativeQuestions: [
      'অথবা, ডাটাবেস সিস্টেমের ফাংশনাল কম্পোনেন্টগুলো বর্ণনা কর।',
      'অথবা, ডাটাবেস ম্যানেজমেন্ট সিস্টেমের Overall system structure চিত্রসহ বর্ণনা কর।',
    ],
    answerType: 'structured',
    answerText:
      'একটি ডাটাবেস ম্যানেজমেন্ট সিস্টেম (DBMS) প্রধানত দুটি বড় ফাংশনাল অংশে বিভক্ত— (ক) কুয়েরি প্রসেসর (Query Processor) এবং (খ) স্টোরেজ ম্যানেজার (Storage Manager), যার সাথে Disk Storage যুক্ত থাকে। নিচে এর উপাদানগুলো বর্ণনা করা হলো—',
    answerPoints: [
      {
        title: '১। ব্যবহারকারী ও ইন্টারফেস (Users & Interfaces)',
        text: 'Naive Users (অ্যাপ ব্যবহার করে), Application Programmers (প্রোগ্রাম লেখে), Sophisticated Users (সরাসরি SQL কুয়েরি করে) এবং DBA (স্কিমা ও ডাটাবেস নিয়ন্ত্রণ করে)।',
      },
      {
        title: '২। কুয়েরি প্রসেসর (Query Processor Components)',
        text: '• DDL Interpreter: DDL স্টেটমেন্ট অনুবাদ করে ডাটা ডিকশনারিতে সংরক্ষণ করে।\n• DML Compiler: DML কুয়েরিকে নিম্নস্তরের নির্দেশে রূপান্তর ও অপটিমাইজ করে।\n• Query Evaluation Engine: DML কম্পাইলার থেকে আসা নির্দেশগুলো নির্বাহ করে ফলাফল দেয়।',
      },
      {
        title: '৩। স্টোরেজ ম্যানেজার (Storage Manager Components)',
        text: '• Authorization & Integrity Manager: ব্যবহারকারীর অনুমতি ও ডাটার শর্ত যাচাই করে।\n• Transaction Manager: সিস্টেম ব্যর্থতা সত্ত্বেও ট্রানজেকশন অটোমিক ও সামঞ্জস্যপূর্ণ রাখে।\n• File Manager & Buffer Manager: ডিস্কে জায়গা বরাদ্দ করে এবং মূল মেমোরি ও ডিস্কের মধ্যে ডাটা আদান-প্রদান করে।',
      },
      {
        title: '৪। ডিস্ক স্টোরেজ (Disk Storage)',
        text: 'এখানে প্রকৃত ডাটা (Data Files), মেটাডাটা (Data Dictionary), দ্রুত খোঁজার জন্য Indices এবং পরিসংখ্যানগত তথ্য (Statistical Data) সংরক্ষিত থাকে।',
      },
    ],
    visualKey: 'dbms-language-arch-lab',
    easySummary:
      'পুরো DBMS কাঠামোর ৩টি ধাপ: উপরে Users (কমান্ড দেয়), মাঝখানে Query Processor (কমান্ড বোঝে) ও Storage Manager (নিরাপত্তা ও মেমোরি সামলায়), আর নিচে Disk Storage (আসল ডাটা ও ডিকশনারি রাখে)।',
    keyLines: [
      'প্রধান দুটি অংশ: Query Processor এবং Storage Manager',
      'Query Processor: DDL Interpreter, DML Compiler, Query Evaluation Engine',
      'Storage Manager: Authorization, Transaction, File এবং Buffer Manager → Disk Storage',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ২.৬ (পৃষ্ঠা ৪২)',
    order: 17,
  },
];
