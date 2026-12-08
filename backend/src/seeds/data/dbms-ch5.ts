import { SeedQuestionItem } from './networking-ch1.js';

export const dbmsCh5Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 9) =================
  {
    bookQuestionNo: '১',
    category: 'small',
    questionText: 'SQL-এর Clause-এর নাম লেখ।',
    alternativeQuestions: [
      'অথবা, SQL ক্লজের পার্ট কয়টি ও কী কী?',
      'অথবা, SQL-এর Clause কয়টি ও কী কী?',
      'অথবা, SQL-এর Clause-গুলো কী কী?',
      'অথবা, SQL-এর Clause-গুলো লেখ।',
    ],
    answerType: 'list',
    answerText: 'SQL এক্সপ্রেশনের বেসিক স্ট্রাকচার তিনটি ক্লজ নিয়ে গঠিত। ক্লজ তিনটি হচ্ছে—',
    answerPoints: [
      { text: '(i) select clause' },
      { text: '(ii) from clause' },
      { text: '(iii) where clause.' },
    ],
    easySummary:
      'SQL কুয়েরি লেখার ৩টি মূল অংশ বা ক্লজ হলো: কী দেখাবো (SELECT), কোন টেবিল থেকে (FROM) এবং কোন শর্তে (WHERE)।',
    keyLines: [
      'মৌলিক ৩টি ক্লজ: SELECT, FROM এবং WHERE clause',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৪',
    order: 1,
  },
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'SQL কী?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'Structured Query Language সংক্ষেপে SQL। এটি একটি শক্তিশালী ডাটা ম্যানিপুলেশন ও ডেফিনিশন ল্যাংগুয়েজ (Data Definition Language and Data Manipulation Language)।',
    easySummary:
      'রিলেশনাল ডাটাবেসের টেবিল তৈরি, ডাটা যোগ, পরিবর্তন, ডিলিট ও তথ্য খুঁজে বের করার জন্য ব্যবহৃত সবচেয়ে জনপ্রিয় প্রমিত ভাষা হলো SQL।',
    keyLines: [
      'SQL = Structured Query Language',
      'এটি একই সাথে DDL এবং DML উভয় কাজই করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৪',
    order: 2,
  },
  {
    bookQuestionNo: '৩',
    category: 'small',
    questionText: 'কুয়েরি ল্যাংগুয়েজ (Query language) বলতে কী বুঝায়?',
    alternativeQuestions: [
      'অথবা, Query language কাকে বলে?',
      'অথবা, Query বলতে কী বুঝায়?',
      'অথবা, কুয়েরি ল্যাংগুয়েজ কী?',
      'অথবা, Query language-এর সংজ্ঞা দাও।',
    ],
    answerType: 'text',
    answerText:
      'কুয়েরি (Query) শব্দের অর্থ তল্লাশি করা বা খুঁজে বের করে নিয়ে আসা বা ডাটাবেস থেকে নির্দিষ্ট ডাটাকে Search করা। শাব্দিক অর্থের দিক থেকে বলা যায়, যে ল্যাংগুয়েজের সাহায্যে ডাটাবেস থেকে নির্দিষ্ট ডাটাকে তল্লাশি বা খোঁজাখুঁজি করে ইনসার্ট (Insert), ডিলিট (Delete), মডিফাই (Modify) ইত্যাদি করা যায়, সে ল্যাংগুয়েজকে কুয়েরি ল্যাংগুয়েজ বলা হয়।',
    easySummary:
      'ডাটাবেস থেকে প্রশ্ন করে বা শর্ত দিয়ে দরকারি তথ্য খুঁজে আনার (এবং ইনসার্ট/আপডেট/ডিলিট করার) ভাষাই হলো কুয়েরি ল্যাংগুয়েজ।',
    keyLines: [
      'Query অর্থ তল্লাশি বা খুঁজে বের করে নিয়ে আসা',
      'ডাটাবেস থেকে ডাটা Search, Insert, Delete ও Modify করার ভাষা',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৪',
    order: 3,
  },
  {
    bookQuestionNo: '৪',
    category: 'small',
    questionText: 'SQL-এ ব্যবহৃত Aggregate ফাংশনগুলোর নাম লেখ।',
    alternativeQuestions: ['অথবা, Aggregate function-গুলোর নাম লেখ।'],
    answerType: 'table',
    answerText:
      'অ্যাগ্রিগেট ফাংশন বা গ্রুপ ফাংশনগুলো হচ্ছে— (ক) Sum ফাংশন, (খ) Avg ফাংশন, (গ) Max ফাংশন, (ঘ) Min ফাংশন, (ঙ) Count ফাংশন।',
    answerTable: {
      headers: ['ফাংশন', 'কার্যক্রম'],
      rows: [
        ['SUM', 'বিভিন্ন রাশির যোগফল নির্ণয় করে।'],
        ['AVG', 'রাশিগুলোর গড় নির্ণয় করে।'],
        ['MAX', 'রাশিমালার মধ্যে বৃহত্তম রাশি নির্ণয় করে।'],
        ['MIN', 'রাশিমালার মধ্যে ক্ষুদ্রতম রাশি নির্ণয় করে।'],
        ['COUNT', 'রাশিমালার সংখ্যা গণনা করে।'],
      ],
    },
    easySummary:
      'অনেকগুলো সারির ওপর একসাথে হিসাব করার ৫টি Aggregate ফাংশন হলো: SUM (যোগ), AVG (গড়), MAX (সর্বোচ্চ), MIN (সর্বনিম্ন) ও COUNT (মোট সংখ্যা)।',
    keyLines: [
      '৫টি Aggregate ফাংশন: SUM, AVG, MAX, MIN, COUNT',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৪',
    order: 4,
  },
  {
    bookQuestionNo: '৫',
    category: 'small',
    questionText: 'ডাটাবেস আপডেটিং বলতে কী বুঝায়?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'প্রয়োজনের তাগিদে ডাটাবেস হতে অতিরিক্ত ডাটা মুছে ফেলা, এতে নতুন ডাটা ইনসার্ট করা এবং ডাটার আংশিক পরিবর্তন করার প্রক্রিয়াকেই ডাটাবেস আপডেটিং বুঝায়।',
    easySummary:
      'ডাটাবেসে নতুন তথ্য ঢোকানো, বাড়তি তথ্য মোছা ও আগের তথ্যে সংশোধন করাকেই ডাটাবেস আপডেটিং বলে।',
    keyLines: [
      'অতিরিক্ত ডাটা মুছে ফেলা, নতুন ডাটা ইনসার্ট ও আংশিক পরিবর্তন করা',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৪',
    order: 5,
  },
  {
    bookQuestionNo: '৬',
    category: 'small',
    questionText: 'DDL কী?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'DDL-এর পূর্ণ অর্থ হলো— Data Definition Language। SQL-এর এ DDL অংশ রিলেশনাল স্কিমাগুলোকে (For defining, deleting, indexing and modifying relation schemas) করার জন্য প্রয়োজনীয় কমান্ডসমূহ সরবরাহ করে থাকে।',
    easySummary:
      'SQL-এর যে অংশ দিয়ে টেবিল ও স্কিমা তৈরি, পরিবর্তন বা ডিলিট করা হয়, তাই DDL (Data Definition Language)।',
    keyLines: [
      'DDL = Data Definition Language',
      'রিলেশনাল স্কিমা তৈরি, ডিলিট, ইনডেক্স ও মডিফাই করার কমান্ড সরবরাহ করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৪',
    order: 6,
  },
  {
    bookQuestionNo: '৮',
    category: 'small',
    questionText: 'SQL-এর Set অপারেশন বলতে কী বুঝায়?',
    alternativeQuestions: ['অথবা, SQL-এর Set operation-গুলো কী কী?'],
    answerType: 'list',
    answerText:
      'সেট অপারেশন : যখন দুই বা ততোধিক Select স্টেটমেন্ট হতে একত্রিতভাবে রেজাল্ট উপস্থাপন করার প্রয়োজন হয়, সেক্ষেত্রে SQL সেট অপারেশন ব্যবহারের মাধ্যমে তা কার্যকর করে। SQL দিয়ে ডাটাবেসের উপর যে সেট অপারেশন চালানো সম্ভব, তা হচ্ছে—',
    answerPoints: [
      { text: '• UNION ALL, যাকে ∪ দ্বারা চিহ্নিত করা হয়।' },
      { text: '• UNION, যাকে ∪ দ্বারা চিহ্নিত করা হয়।' },
      { text: '• INTERSECT যাকে ∩ দ্বারা চিহ্নিত করা হয়।' },
      { text: '• EXCEPT/MINUS, যাকে "−" দ্বারা চিহ্নিত করা হয়।' },
    ],
    easySummary:
      'দুই বা তার বেশি SELECT কুয়েরির ফলাফল একসাথে মেশাতে বা তুলনা করতে SQL-এর Set অপারেশন (UNION, UNION ALL, INTERSECT, EXCEPT/MINUS) ব্যবহৃত হয়।',
    keyLines: [
      '৪টি Set অপারেশন: UNION, UNION ALL, INTERSECT এবং EXCEPT/MINUS',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৫',
    order: 7,
  },
  {
    bookQuestionNo: '১১',
    category: 'small',
    questionText: 'DML-এর basic operation-গুলো কী কী?',
    alternativeQuestions: ['অথবা, ডাটা ম্যানিপুলেশন ল্যাংগুয়েজের বেসিক অপারেশনগুলো লেখ।'],
    answerType: 'list',
    answerText: 'DML-এর basic operation-গুলো নিম্নে দেয়া হলো—',
    answerPoints: [
      { text: '(i) Insert operation' },
      { text: '(ii) Update operation' },
      { text: '(iii) Delete operation' },
      { text: '(iv) Truncate operation' },
      { text: '(v) Merge operation.' },
    ],
    easySummary:
      'DML-এর ৫টি মৌলিক অপারেশন হলো: Insert (যোগ করা), Update (বদলানো), Delete (মোছা), Truncate (সব সারি দ্রুত মোছা) ও Merge (একত্র করা)।',
    keyLines: [
      '৫টি অপারেশন: Insert, Update, Delete, Truncate ও Merge',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৫',
    order: 8,
  },
  {
    bookQuestionNo: '১৩',
    category: 'small',
    questionText: 'DML-এর সংজ্ঞা দাও।',
    alternativeQuestions: ['অথবা, DML কী?'],
    answerType: 'text',
    answerText:
      'DML-এর পূর্ণ অর্থ হলো— Data Manipulation Language। SQL-এর এ DML অংশ রিলেশনাল অ্যালজেবরা এবং টুপল রিলেশনাল ক্যালকুলাস-এর উপর ভিত্তি করে প্রতিষ্ঠিত একটি কুয়েরি ল্যাংগুয়েজ (DML includes a Query language based on both the relational algebra and the tuple relational calculus)।',
    easySummary:
      'DML (Data Manipulation Language) হলো SQL-এর সেই অংশ, যা টেবিলের ভেতরের ডাটা দেখা, যোগ করা, পরিবর্তন ও ডিলিট করতে ব্যবহৃত হয়।',
    keyLines: [
      'DML = Data Manipulation Language',
      'রিলেশনাল অ্যালজেবরা ও টুপল রিলেশনাল ক্যালকুলাসের ওপর প্রতিষ্ঠিত',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৫',
    order: 9,
  },

  // ================= MEDIUM (সংক্ষিপ্ত - 6) =================
  {
    bookQuestionNo: '১',
    category: 'medium',
    questionText: 'ORDER BY, GROUP BY ও HAVING Statement কী?',
    alternativeQuestions: [],
    answerType: 'structured',
    answerText: 'ORDER BY, GROUP BY এবং HAVING স্টেটমেন্টের কাজ নিচে দেওয়া হলো—',
    answerPoints: [
      {
        title: 'GROUP BY',
        text: 'GROUP BY ক্লজ নির্দিষ্ট কলাম অনুযায়ী ডাটাকে গ্রুপ করে। এটি মূলত এগ্রিগেট ফাংশন ব্যবহারে কার্যকর হয়।',
      },
      {
        title: 'HAVING',
        text: 'HAVING ক্লজটি GROUP BY-এর পরে ব্যবহৃত হয় এবং এটি গ্রুপবদ্ধ ডাটার উপরে ফিল্টার প্রয়োগ করে। এটি WHERE ক্লজের মতোই, তবে এটি এগ্রিগেট ডাটার উপরে কাজ করে।',
      },
      {
        title: 'ORDER BY',
        text: 'ORDER BY ক্লজটি কোয়েরি ফলাফলকে নির্দিষ্ট কলাম অনুযায়ী সাজায় (ASC/DESC)। এটি অন্যান্য সব প্রসেসিং শেষে কাজ করে।',
      },
    ],
    easySummary:
      'একই মানের সারিগুলো দলবদ্ধ করতে GROUP BY, সেই দলের ওপর শর্ত বসাতে HAVING এবং ফলাফল ছোট-বড় ক্রমে সাজাতে ORDER BY ব্যবহৃত হয়।',
    keyLines: [
      'GROUP BY: নির্দিষ্ট কলাম অনুযায়ী ডাটা গ্রুপ করে',
      'HAVING: GROUP BY-এর পরে এগ্রিগেট/গ্রুপবদ্ধ ডাটা ফিল্টার করে',
      'ORDER BY: ফলাফলকে ছোট-বড় ক্রমে (ASC/DESC) সাজায়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৬',
    order: 10,
  },
  {
    bookQuestionNo: '২',
    category: 'medium',
    questionText: 'উদাহরণসহ SQL এর ক্ষেত্রে ব্যবহৃত Clause-গুলোর বর্ণনা কর।',
    alternativeQuestions: [
      'অথবা, উদাহরণসহ SQL-এর Clause তিনটি বর্ণনা কর।',
      'অথবা, SQL-এর Clause-গুলোর বর্ণনা দাও।',
      'অথবা, SQL-এর তিনটি Clause উদাহরণসহ ব্যাখ্যা কর।',
    ],
    answerType: 'structured',
    answerText: 'SQL-এর মৌলিক ক্লজ তিনটির বর্ণনা নিচে দেয়া হলো—',
    answerPoints: [
      {
        title: '১। Select clause',
        text: 'টেবিল থেকে এক বা একাধিক কলাম ও রো নির্বাচন করে দেখানোর জন্য Select স্টেটমেন্ট ব্যবহৃত হয়।\nSyntax: SELECT column1, column2 FROM table_name;',
      },
      {
        title: '২। From clause',
        text: 'ডাটাবেসের যে-সব টেবিল বা রিলেশন থেকে ডাটা নির্বাচন বা প্রদর্শন করতে হবে, তা FROM ক্লজের মাধ্যমে উল্লেখ করা হয়।\nSyntax: FROM table_name;',
      },
      {
        title: '৩। Where clause',
        text: 'শর্তসাপেক্ষে কোনো বিশেষ শ্রেণির ডাটা নির্বাচন করার জন্য WHERE ক্লজ ব্যবহার করা হয়।\nSyntax: WHERE Column = value;\nউদাহরণ: SELECT ENAME, Sal FROM Emp WHERE Sal > 2000; — Emp টেবিল থেকে যাদের Sal ২০০০-এর বেশি তাদের নাম ও বেতন দেখাবে।',
      },
    ],
    easySummary:
      'SQL-এর ৩টি ক্লজ একসাথে কাজ করে: SELECT বলে কোন কলাম দেখাবো, FROM বলে কোন টেবিল, আর WHERE বলে কী শর্তে ডাটা নেবো।',
    keyLines: [
      'SELECT: কলাম নির্বাচন · FROM: টেবিল নির্ধারণ · WHERE: শর্ত আরোপ',
      'উদাহরণ: SELECT ENAME, Sal FROM Emp WHERE Sal > 2000;',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৬–৯৭',
    order: 11,
  },
  {
    bookQuestionNo: '৩',
    category: 'medium',
    questionText: 'SQL-এর বিভিন্ন অংশগুলো উল্লেখ কর।',
    alternativeQuestions: ['অথবা, SQL-এর বিভিন্ন অংশগুলোর নাম লেখ।'],
    answerType: 'structured',
    answerText: 'SQL যে-সব অংশসমূহের সমন্বয়ে গঠিত, তা হলো—',
    answerPoints: [
      { title: '১। DDL (Data Definition Language)', text: '(i) Create, (ii) Drop, (iii) Alter, (iv) Rename statement' },
      { title: '২। DML (Data Manipulation Language)', text: '(i) Insert, (ii) Update, (iii) Delete, (iv) Truncate, (v) Merge statement' },
      { title: '৩। ইনটিগ্রিটি (Integrity)', text: '(i) Entity integrity, (ii) Domain integrity, (iii) Referential integrity' },
      { title: '৪। ভিউ ডেফিনিশন (View Definition)', text: 'লজিক্যাল বা ভার্চুয়াল টেবিল তৈরির অংশ' },
      { title: '৫। ট্রানজেকশন কন্ট্রোল (Transaction control)', text: '(i) Start transaction, (ii) Commit, (iii) Rollback' },
      { title: '৬–৮। অন্যান্য অংশ', text: '৬। এমবেডেড SQL (Embedded SQL), ৭। ডাইনামিক SQL (Dynamic SQL) ও ৮। অথোরাইজেশন (Authorization)।' },
    ],
    easySummary:
      'SQL-এর ৮টি প্রধান অংশ: DDL, DML, Integrity, View Definition, Transaction Control, Embedded SQL, Dynamic SQL ও Authorization।',
    keyLines: [
      'প্রধান ৮টি অংশ: DDL, DML, Integrity, View Definition, Transaction Control, Embedded SQL, Dynamic SQL ও Authorization',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৭',
    order: 12,
  },
  {
    bookQuestionNo: '৭',
    category: 'medium',
    questionText: 'SQL-এর অ্যাগ্রিগেট ফাংশনের ব্যবহার লেখ।',
    alternativeQuestions: [
      'অথবা, SQL-এর Aggregate function (MAX, COUNT)-এর ব্যবহার লেখ।',
      'অথবা, SQL-এর Aggregate ফাংশন (Avg, Min)-এর ব্যবহার লেখ।',
      'অথবা, Aggregate ফাংশনগুলোর নাম লেখ।',
    ],
    answerType: 'structured',
    answerText:
      'SQL-এর অ্যাগ্রিগেট ফাংশনগুলো ডাটাবেসের একাধিক রো থেকে গাণিতিক ও পরিসংখ্যানমূলক হিসাব করে একটি সংক্ষিপ্ত ফলাফল প্রদান করে। ধরা যাক Employees টেবিলে ৫ জন কর্মচারীর Salary যথাক্রমে 50000, 52000, 55000, 60000 ও 48000—',
    answerPoints: [
      { title: 'COUNT()', text: 'মোট রো সংখ্যা গণনা করে। যেমন: SELECT COUNT(Employee_ID) FROM Employees; → Output: 5' },
      { title: 'SUM()', text: 'নির্দিষ্ট কলামের সব সংখ্যার যোগফল দেয়। যেমন: SELECT SUM(Salary) FROM Employees; → Output: 265000' },
      { title: 'AVG()', text: 'নির্দিষ্ট কলামের গড় মান দেয়। যেমন: SELECT AVG(Salary) FROM Employees; → Output: 53000' },
      { title: 'MIN() ও MAX()', text: 'যথাক্রমে সর্বনিম্ন ও সর্বোচ্চ মান দেয়। SELECT MIN(Salary) → 48000 এবং SELECT MAX(Salary) → 60000' },
    ],
    easySummary:
      'একটি কলামের সব সারি মিলিয়ে মোট সংখ্যা গুনতে COUNT(), যোগ করতে SUM(), গড় করতে AVG(), সবচেয়ে ছোট মান নিতে MIN() এবং সবচেয়ে বড় মান নিতে MAX() ব্যবহার হয়।',
    keyLines: [
      'COUNT() = সারি গণনা · SUM() = যোগফল · AVG() = গড়',
      'MIN() = সর্বনিম্ন মান · MAX() = সর্বোচ্চ মান',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৮–৯৯',
    order: 13,
  },
  {
    bookQuestionNo: '৮',
    category: 'medium',
    questionText: 'DDL ও DML-এর মৌলিক অপারেশনগুলো বর্ণনা লেখ।',
    alternativeQuestions: [
      'অথবা, SQL Statement সংক্ষেপে লেখ।',
      'অথবা, DDL ও DML-এর অপারেশন বর্ণনা কর।',
      'অথবা, DML-এর অপারেশনগুলো লেখ।',
      'অথবা, DDL-এর মৌলিক অপারেশনগুলোর ব্যবহার লেখ।',
    ],
    answerType: 'structured',
    answerText: 'DDL এবং DML-এর মৌলিক Operation-গুলোর বর্ণনা নিচে দেয়া হলো—',
    answerPoints: [
      {
        title: 'DDL-এর মৌলিক অপারেশন',
        text: '(ক) CREATE: নতুন টেবিল তৈরি করে → CREATE TABLE table_name (col datatype(size));\n(খ) DROP: পুরো টেবিল মুছে ফেলে → DROP TABLE table_name;\n(গ) ALTER: টেবিলের কলাম যোগ বা মডিফাই করে → ALTER TABLE table_name ADD(col datatype(size));\n(ঘ) RENAME: টেবিলের নাম পরিবর্তন করে → RENAME old_tablename TO new_tablename;',
      },
      {
        title: 'DML-এর মৌলিক অপারেশন',
        text: '(ক) INSERT: নতুন সারি যোগ করে → INSERT INTO table_name (cols) VALUES (vals);\n(খ) UPDATE: বিদ্যমান ডাটা পরিবর্তন করে → UPDATE table_name SET col = val WHERE condition;\n(গ) DELETE: টেবিলের নির্দিষ্ট রেকর্ড মুছে ফেলে → DELETE FROM table_name WHERE condition;\n(ঘ) TRUNCATE ও (ঙ) MERGE: দ্রুত সব ডাটা মুছতে TRUNCATE ও ডাটা একত্র করতে MERGE (Upsert) ব্যবহৃত হয়।',
      },
    ],
    easySummary:
      'DDL কমান্ডগুলো হলো CREATE, DROP, ALTER, RENAME (টেবিল/কাঠামো নিয়ে কাজ); আর DML কমান্ডগুলো হলো INSERT, UPDATE, DELETE, TRUNCATE, MERGE (ভেতরের ডাটা নিয়ে কাজ)।',
    keyLines: [
      'DDL: CREATE, DROP, ALTER, RENAME',
      'DML: INSERT, UPDATE, DELETE, TRUNCATE, MERGE',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৯৯–১০০',
    order: 14,
  },
  {
    bookQuestionNo: '১০',
    category: 'medium',
    questionText:
      'Student_Info টেবিল হতে একটি ছাত্র খুঁজে বের করার জন্য SQL কমান্ডটি লিখ যার নাম "Bob" এবং যার মায়ের নাম "Alice"।',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      "SELECT *\nFROM Student_Info\nWHERE StudentName = 'Bob'\nAND MotherName = 'Alice';",
    easySummary:
      'Student_Info টেবিল থেকে দুটি শর্তই একসাথে পূরণ করতে WHERE ক্লজের মাঝে AND ব্যবহার করে StudentName এবং MotherName পরীক্ষা করতে হবে।',
    keyLines: [
      "SELECT * FROM Student_Info WHERE StudentName = 'Bob' AND MotherName = 'Alice';",
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ১০০',
    order: 15,
  },

  // ================= LARGE (রচনামূলক - 4) =================
  {
    bookQuestionNo: '১',
    category: 'large',
    questionText: 'SQL-এর Clause-গুলো উদাহরণসহ বর্ণনা কর।',
    alternativeQuestions: [
      'অথবা, SQL-এর তিনটি Clause-এর বিস্তারিত ব্যাখ্যা লেখ।',
      'অথবা, SQL-এর মৌলিক ক্লোজ তিনটি উদাহরণসহ বর্ণনা কর।',
      'অথবা, SQL-এর পাঁচটি Clause-এর বিস্তারিত ব্যাখ্যা লেখ।',
    ],
    answerType: 'structured',
    answerText:
      'SQL কুয়েরিতে ডাটা নির্বাচন, শর্ত আরোপ, গ্রুপ করা এবং সাজানোর জন্য বিভিন্ন Clause ব্যবহৃত হয়। নিচে ৫টি প্রধান ক্লজ উদাহরণসহ বর্ণনা করা হলো—',
    answerPoints: [
      {
        title: '১। SELECT Clause',
        text: 'টেবিলের কোন কোন কলাম প্রদর্শন করা হবে তা নির্ধারণ করে (সব কলামের জন্য * ব্যবহৃত হয়)।\nউদাহরণ: SELECT Name, Salary FROM Employees;',
      },
      {
        title: '২। FROM Clause',
        text: 'কোন টেবিল বা টেবিলসমূহ থেকে ডাটা আনা হবে তা উল্লেখ করে।\nউদাহরণ: FROM Employees;',
      },
      {
        title: '৩। WHERE Clause',
        text: 'নির্দিষ্ট শর্ত সাপেক্ষে সারিগুলো ফিল্টার করে।\nউদাহরণ: SELECT Name, Salary FROM Employees WHERE Salary > 50000;',
      },
      {
        title: '৪। GROUP BY ও HAVING Clause',
        text: 'GROUP BY একই মানের সারিগুলোকে গ্রুপ করে (যেমন ডিপার্টমেন্ট অনুযায়ী) এবং HAVING সেই গ্রুপগুলোর ওপর এগ্রিগেট শর্ত প্রয়োগ করে।\nউদাহরণ: SELECT Department, COUNT(Employee_ID) FROM Employees GROUP BY Department HAVING COUNT(Employee_ID) > 1;',
      },
      {
        title: '৫। ORDER BY Clause',
        text: 'ফলাফলকে ছোট থেকে বড় (ASC) বা বড় থেকে ছোট (DESC) ক্রমে সাজায়।\nউদাহরণ: SELECT Name, Salary FROM Employees ORDER BY Salary DESC;',
      },
    ],
    visualKey: 'sql-playground-lab',
    easySummary:
      '৫টি ক্লজের কাজ: SELECT (কলাম বাছা), FROM (টেবিল বাছা), WHERE (সারিতে শর্ত), GROUP BY + HAVING (গ্রুপ করে শর্ত), এবং ORDER BY (ফলাফল সাজানো)।',
    keyLines: [
      'মৌলিক ৩ ক্লজ: SELECT, FROM, WHERE',
      'অতিরিক্ত ২ ক্লজ: GROUP BY / HAVING (গ্রুপ ও ফিল্টার) এবং ORDER BY (সাজানো)',
      'সঠিক ক্রম: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৫.৪ (পৃষ্ঠা ১০১)',
    order: 16,
  },
  {
    bookQuestionNo: '২',
    category: 'large',
    questionText: 'SQL-এর Aggregate ফাংশনগুলোর ব্যবহার উদাহরণসহ বর্ণনা কর।',
    alternativeQuestions: [
      'অথবা, SQL Aggregate function (Count)-এর ব্যবহার লেখ।',
      'অথবা, SQL-এর Aggregate ফাংশনগুলোর ব্যবহার উদাহরণসহ বর্ণনা কর। (avg, min, max, sum ও count)',
    ],
    answerType: 'structured',
    answerText:
      'যে ফাংশনগুলো একসাথে একাধিক সারির (Rows) মানের ওপর হিসাব করে একটি মাত্র সারসংক্ষেপ মান (Single value) ফেরত দেয়, তাদের Aggregate বা Group ফাংশন বলে। Employees টেবিলের উদাহরণের সাহায্যে ৫টি ফাংশনের ব্যবহার নিচে দেওয়া হলো—',
    answerPoints: [
      {
        title: '১। COUNT() ফাংশন',
        text: 'নির্দিষ্ট কলামে মোট কতটি রেকর্ড (NULL বাদে) আছে তা গণনা করে।\nউদাহরণ: SELECT COUNT(Employee_ID) FROM Employees; → ফলাফল: 5',
      },
      {
        title: '২। SUM() ফাংশন',
        text: 'নির্দিষ্ট সংখ্যাসূচক কলামের সব মানের যোগফল বের করে।\nউদাহরণ: SELECT SUM(Salary) FROM Employees; → ফলাফল: 265000',
      },
      {
        title: '৩। AVG() ফাংশন',
        text: 'নির্দিষ্ট কলামের সব মানের গাণিতিক গড় (Average) নির্ণয় করে।\nউদাহরণ: SELECT AVG(Salary) FROM Employees; → ফলাফল: 53000',
      },
      {
        title: '৪। MIN() ফাংশন',
        text: 'নির্দিষ্ট কলামের সবচেয়ে ছোট মানটি খুঁজে বের করে।\nউদাহরণ: SELECT MIN(Salary) FROM Employees; → ফলাফল: 48000',
      },
      {
        title: '৫। MAX() ফাংশন',
        text: 'নির্দিষ্ট কলামের সবচেয়ে বড় মানটি খুঁজে বের করে।\nউদাহরণ: SELECT MAX(Salary) FROM Employees; → ফলাফল: 60000',
      },
    ],
    visualKey: 'sql-playground-lab',
    easySummary:
      'টেবিলের সব কর্মচারীর মোট সংখ্যা গুনতে COUNT, মোট বেতন বের করতে SUM, গড় বেতন বের করতে AVG, সর্বনিম্ন বেতন বের করতে MIN এবং সর্বোচ্চ বেতন বের করতে MAX ব্যবহৃত হয়।',
    keyLines: [
      '৫টি ফাংশন: COUNT(), SUM(), AVG(), MIN(), MAX()',
      'একাধিক সারিকে প্রক্রিয়া করে একটিমাত্র ফলাফল প্রদান করে',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৫.৭ (পৃষ্ঠা ১০১)',
    order: 17,
  },
  {
    bookQuestionNo: '৩',
    category: 'large',
    questionText: 'SQL এর Set operation-এর বর্ণনা কর।',
    alternativeQuestions: [],
    answerType: 'structured',
    answerText:
      'দুই বা ততোধিক SELECT স্টেটমেন্টের ফলাফলকে একত্রিত করা, সাধারণ সারি খোঁজা বা একটি থেকে অন্যটি বাদ দেওয়ার জন্য SQL-এ Set Operation ব্যবহৃত হয়। এজন্য উভয় SELECT স্টেটমেন্টে কলামের সংখ্যা ও ডাটা টাইপ সমান হতে হয়। নিচে ৪টি Set অপারেশন বর্ণনা করা হলো—',
    answerPoints: [
      {
        title: '১। UNION (∪)',
        text: 'দুটি SELECT কুয়েরির ফলাফল একত্র করে এবং ডুপ্লিকেট সারিগুলো স্বয়ংক্রিয়ভাবে বাদ দেয়।\nউদাহরণ: SELECT city FROM Customers UNION SELECT city FROM Suppliers;',
      },
      {
        title: '২। UNION ALL',
        text: 'দুটি কুয়েরির সকল ফলাফল একত্র করে, তবে এখানে ডুপ্লিকেট সারিগুলো বাদ দেয় না—সবগুলোই দেখায় (এটি UNION-এর চেয়ে দ্রুত কাজ করে)।',
      },
      {
        title: '৩। INTERSECT (∩)',
        text: 'উভয় SELECT কুয়েরির ফলাফলের মধ্যে শুধুমাত্র কমন বা সাধারণ সারিগুলো প্রদর্শন করে।\nউদাহরণ: SELECT name FROM Cricket_Team INTERSECT SELECT name FROM Football_Team;',
      },
      {
        title: '৪। EXCEPT / MINUS (−)',
        text: 'প্রথম SELECT কুয়েরিতে আছে কিন্তু দ্বিতীয় কুয়েরিতে নেই—এমন সারিগুলো প্রদর্শন করে।\nউদাহরণ: SELECT id FROM All_Students EXCEPT SELECT id FROM Passed_Students;',
      },
    ],
    visualKey: 'sql-playground-lab',
    easySummary:
      'UNION = দুটো তালিকা জোড়া (ডুপ্লিকেট বাদ), UNION ALL = সবগুলোসহ জোড়া, INTERSECT = শুধু উভয় জায়গার কমনগুলো, আর EXCEPT/MINUS = প্রথমটিতে আছে কিন্তু দ্বিতীয়টিতে নেই।',
    keyLines: [
      'UNION (ডুপ্লিকেট ছাড়া সংযোগ) vs UNION ALL (ডুপ্লিকেটসহ সংযোগ)',
      'INTERSECT (উভয়ের কমন সারি) ও EXCEPT/MINUS (বিয়োগফল)',
      'শর্ত: উভয় SELECT-এ কলাম সংখ্যা ও ডাটাটাইপ মিলতে হবে',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৫.৫ (পৃষ্ঠা ১০১)',
    order: 18,
  },
  {
    bookQuestionNo: '৪',
    category: 'large',
    questionText: 'SQL-এর বিভিন্ন অংশের বর্ণনা কর।',
    alternativeQuestions: [],
    answerType: 'structured',
    answerText:
      'SQL (Structured Query Language) কেবল তথ্য খোঁজার ভাষা নয়; এটি ডাটাবেস তৈরি, পরিবর্তন, নিরাপত্তা, ট্রানজেকশন ও অ্যাপ্লিকেশন সংযোগের পূর্ণাঙ্গ সমাধান। নিচে SQL-এর প্রধান অংশগুলোর বর্ণনা দেওয়া হলো—',
    answerPoints: [
      {
        title: '১। DDL (Data Definition Language)',
        text: 'রিলেশনাল স্কিমা বা টেবিল তৈরি (CREATE), মুছে ফেলা (DROP), পরিবর্তন (ALTER) ও নাম বদলানোর (RENAME) কমান্ড সরবরাহ করে।',
      },
      {
        title: '২। DML (Data Manipulation Language)',
        text: 'টেবিলের ভেতরে ডাটা প্রবেশ (INSERT), পরিবর্তন (UPDATE), মোছা (DELETE), পুনরুদ্ধার (SELECT) ও একত্র করার (MERGE) কাজে ব্যবহৃত হয়।',
      },
      {
        title: '৩। ইনটিগ্রিটি (Integrity)',
        text: 'ডাটাবেসের ডাটা সঠিক ও বৈধ রাখতে শর্ত আরোপ করে—Entity Integrity (Primary Key), Domain Integrity (মানের সীমা) ও Referential Integrity (Foreign Key)।',
      },
      {
        title: '৪। ভিউ ডেফিনিশন (View Definition) ও অথোরাইজেশন (Authorization)',
        text: 'CREATE VIEW দিয়ে নিরাপত্তা ও সুবিধার জন্য ভার্চুয়াল টেবিল তৈরি করা হয় এবং GRANT/REVOKE কমান্ডের মাধ্যমে ব্যবহারকারীদের প্রবেশাধিকার নিয়ন্ত্রণ করা হয়।',
      },
      {
        title: '৫। ট্রানজেকশন কন্ট্রোল ও Embedded/Dynamic SQL',
        text: 'COMMIT ও ROLLBACK-এর মাধ্যমে ট্রানজেকশন নিয়ন্ত্রণ করা হয়; আর C, Java বা Python প্রোগ্রামের ভেতরে SQL চালানোর জন্য Embedded ও Dynamic SQL ব্যবহৃত হয়।',
      },
    ],
    easySummary:
      'SQL-এর মূল অংশগুলো হলো: টেবিল গড়ার DDL, ডাটা চালানোর DML, ডাটা সঠিক রাখার Integrity, ভার্চুয়াল টেবিলের View, নিরাপত্তা দেওয়ার Authorization ও লেনদেন সামলানোর Transaction Control।',
    keyLines: [
      'DDL (টেবিল কাঠামো) ও DML (ডাটা ম্যানিপুলেশন)',
      'Integrity (Entity, Domain, Referential), View Definition ও Authorization',
      'Transaction Control (COMMIT/ROLLBACK), Embedded SQL ও Dynamic SQL',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৫.২ (পৃষ্ঠা ১০১)',
    order: 19,
  },
];
