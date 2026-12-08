import { SeedQuestionItem } from './networking-ch1.js';

export const dbmsCh4Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 5) =================
  {
    bookQuestionNo: '১',
    category: 'small',
    questionText: 'রিলেশনাল অ্যালজেবরার ফান্ডামেন্টাল (মৌলিক) অপারেশনগুলোর নাম লেখ।',
    alternativeQuestions: [
      'অথবা, রিলেশনাল অ্যালজেবরার মৌলিক অপারেশনগুলো কী কী?',
      'অথবা, Relational algebra-এর Basic operationগুলো লেখ।',
    ],
    answerType: 'list',
    answerText: 'রিলেশনাল অ্যালজেবরার ফান্ডামেন্টাল (মৌলিক) অপারেশনসমূহের নাম হলো—',
    answerPoints: [
      { text: '(i) Select (σ)' },
      { text: '(ii) Project (π)' },
      { text: '(iii) Union (∪)' },
      { text: '(iv) Set Difference (−)' },
      { text: '(v) Cartesian Product (×) এবং' },
      { text: '(vi) Rename (ρ)।' },
    ],
    easySummary:
      'রিলেশনাল অ্যালজেবরার ৬টি মূল অপারেশন আছে: Select, Project, Union, Set Difference, Cartesian Product এবং Rename।',
    keyLines: [
      '৬টি মৌলিক অপারেশন: Select (σ), Project (π), Union (∪), Set Difference (−), Cartesian Product (×), Rename (ρ)',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৮১',
    order: 1,
  },
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'রিলেশনাল ডাটা মডেল বলতে কী বুঝায়?',
    alternativeQuestions: ['অথবা, Relational data model কী?'],
    answerType: 'text',
    answerText:
      'যে ডাটা মডেলে ডাটাকে কালেকশন অব টেবিল দ্বারা উপস্থাপন করা হয়ে থাকে, তাকেই রিলেশনাল ডাটা মডেল বলে।',
    easySummary:
      'সারি ও কলামের একাধিক টেবিলের মাধ্যমে তথ্য ও তাদের সম্পর্ক সাজিয়ে রাখার মডেলই রিলেশনাল ডাটা মডেল।',
    keyLines: [
      'ডাটাকে Collection of tables দ্বারা উপস্থাপন করা হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৮১',
    order: 2,
  },
  {
    bookQuestionNo: '৩',
    category: 'small',
    questionText: 'রিলেশন ডাটা ব্যবহারের সুবিধা লেখ।',
    alternativeQuestions: ['অথবা, রিলেশনাল ডাটা মডেলের সুবিধা লেখ।'],
    answerType: 'list',
    answerText: 'রিলেশনাল ডাটা মডেলের সুবিধাসমূহ—',
    answerPoints: [
      { text: '১। টেবিলে ডাটা এন্ট্রি করা যায়।' },
      { text: '২। এক ডাটাবেস থেকে অন্য ডাটাবেসের সাথে তথ্য আদান-প্রদান করা যায়।' },
      { text: '৩। অসংখ্য ডাটা থেকে প্রয়োজনীয় ডাটা খুঁজে বের করা যায়।' },
      { text: '৪। রিপোর্ট তৈরি করা যায়।' },
      { text: '৫। লেবেল তৈরি করা যায় এবং প্রিন্ট করা যায়।' },
      { text: '৬। ডাটাকে ঊর্ধ্বক্রম ও নিম্নক্রম অনুসারে সাজানো যায়।' },
    ],
    easySummary:
      'রিলেশনাল টেবিলে সহজে ডাটা এন্ট্রি করা, খোঁজা, সাজানো (Sort), রিপোর্ট বানানো এবং অন্য ডাটাবেসের সাথে তথ্য বিনিময় করা যায়।',
    keyLines: [
      'সহজে ডাটা এন্ট্রি, অনুসন্ধান ও ঊর্ধ্বক্রম/নিম্নক্রমে সাজানো যায়',
      'রিপোর্ট ও লেবেল তৈরি এবং তথ্য আদান-প্রদান সহজ',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৮১',
    order: 3,
  },
  {
    bookQuestionNo: '৪',
    category: 'small',
    questionText: 'রিলেশনাল অ্যালজেবরা বলতে কী বুঝায়?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'রিলেশনাল অ্যালজেবরা হলো একটি প্রসিডিউরাল (Procedural) কুয়েরি ল্যাংগুয়েজ। এটি এমন এক সেট অপারেশন নিয়ে গঠিত হয়, যারা এক বা একাধিক রিলেশনকে ইনপুট হিসেবে গ্রহণ করে এবং একটি নতুন রিলেশনকে আউটপুট হিসেবে প্রেরণ করে।',
    easySummary:
      'গাণিতিক প্রতীক ও অপারেশনের সাহায্যে এক বা একাধিক টেবিল থেকে নতুন ফলাফল টেবিল তৈরি করার প্রক্রিয়াগত কুয়েরি ভাষাই হলো রিলেশনাল অ্যালজেবরা।',
    keyLines: [
      'একটি Procedural query language',
      'এক বা একাধিক রিলেশন ইনপুট নিয়ে একটি নতুন রিলেশন আউটপুট দেয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৮১',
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
      'ডাটাবেস থেকে বাড়তি তথ্য মুছে ফেলা, নতুন তথ্য যোগ করা ও পুরনো তথ্যে সংশোধন করাকেই ডাটাবেস আপডেটিং বলে।',
    keyLines: [
      'অতিরিক্ত ডাটা মুছে ফেলা, নতুন ডাটা ইনসার্ট ও আংশিক পরিবর্তন করা',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৮১',
    order: 5,
  },

  // ================= MEDIUM (সংক্ষিপ্ত - 2) =================
  {
    bookQuestionNo: '১',
    category: 'medium',
    questionText: 'বাইনারি অপারেশনগুলোর নাম লেখ।',
    alternativeQuestions: [
      'অথবা, রিলেশনাল অ্যালজেবরার Union অপারেশন বর্ণনা কর।',
      'অথবা, বাইনারি অপারেশন কী?',
      'অথবা, Binary Operation-গুলোর নাম লেখ।',
    ],
    answerType: 'structured',
    answerText: 'বাইনারি অপারেশনগুলোর নাম ও বর্ণনা নিম্নরূপ—',
    answerPoints: [
      {
        title: 'ইউনিয়ন অপারেশন (Union operation)',
        text: 'ইউনিয়ন অপারেশনকে মূলত দুইটি রিলেশনের মধ্যে কুয়েরি ডিজাইনের ক্ষেত্রে ব্যবহার করা হয়। এজন্য একে বাইনারি অপারেশন বলা হয়। একে সেট থিওরির ∪ চিহ্ন বা প্রতীক দ্বারা ডিনোট করা হয়ে থাকে। যখন দুইটি টেবিলের ইনফরমেশন প্রয়োজন অনুযায়ী প্রদর্শন করার দরকার হয়, তখনই ইউনিয়ন অপারেশন দ্বারা তাদেরকে একত্রিত করা হয়।',
      },
      {
        title: 'সেট ডিফারেন্স অপারেশন (Set difference operations)',
        text: 'সেট ডিফারেন্স অপারেশনকে "−" চিহ্ন দ্বারা ডিনোট করা হয়। এটি একটি বাইনারি অপারেশন। এ অপারেশনের সাহায্যে আমরা এমন সব টাপল (tuple)-কে খুঁজে বের করতে পারি, যারা একটি রিলেশনে আছে কিন্তু অন্য রিলেশনে নেই।',
      },
      {
        title: 'কার্তেসীয় প্রডাক্ট অপারেশন (Cartesian product operation)',
        text: 'কার্তেসীয় প্রডাক্টকে ক্রস (×) চিহ্ন দ্বারা প্রকাশ করা হয়। এটি একটি বাইনারি অপারেশন। কারণ এটি দুইটি রিলেশনের ওপর কাজ করে থাকে। অর্থাৎ, এর সাহায্যে দুইটি রিলেশন হতে প্রাপ্ত ইনফরমেশনকে যুক্ত করা যায়।',
      },
    ],
    easySummary:
      'যেসব অপারেশন দুটি টেবিলের ওপর একসাথে কাজ করে সেগুলোই বাইনারি অপারেশন—প্রধান ৩টি হলো Union (∪), Set Difference (−) ও Cartesian Product (×)।',
    keyLines: [
      'বাইনারি অপারেশন দুটি রিলেশনের ওপর কাজ করে',
      'প্রধান ৩টি: Union (∪), Set Difference (−) ও Cartesian Product (×)',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৮১',
    order: 6,
  },
  {
    bookQuestionNo: '৩',
    category: 'medium',
    questionText: 'Relational algebra-এর মৌলিক ধারণা লেখ।',
    alternativeQuestions: [],
    answerType: 'structured',
    answerText:
      'রিলেশনাল অ্যালজেবরা হলো প্রসিডিউরাল কুয়েরি ল্যাংগুয়েজ (Procedural query language)। এটি এক সেট অপারেশনের সমন্বয়ে গঠিত। এ অপারেশনসমূহ এক অথবা দুইটি রিলেশনকে ইনপুট হিসাবে গ্রহণ করে থাকে এবং একটি নতুন রিলেশন আউটপুট হিসাবে দিয়ে থাকে। এর অপারেশনসমূহকে দুইটি ভাগে বিভক্ত করা যায়; যথা—',
    answerPoints: [
      { title: '১। ইউনারি অপারেশন (Unary operation)', text: 'যেসব অপারেশন একটিমাত্র রিলেশনের ওপর অপারেট হয়ে থাকে, তাকে ইউনারি অপারেশন বলে। যেমন— Select (σ), Project (π) ও Rename (ρ) operation।' },
      { title: '২। বাইনারি অপারেশন (Binary operation)', text: 'যেসব অপারেশন জোড়া রিলেশনের ওপর অপারেট হয়ে থাকে, তাকে বাইনারি অপারেশন বলে। যেমন— Union (∪), Set difference (−), Cartesian product (×) ইত্যাদি।' },
    ],
    easySummary:
      'রিলেশনাল অ্যালজেবরার অপারেশন ২ প্রকার: ১টি টেবিলের ওপর কাজ করলে Unary (Select, Project, Rename) আর ২টি টেবিলের ওপর কাজ করলে Binary (Union, Difference, Product)।',
    keyLines: [
      'Procedural query language যা ইনপুট হিসেবে রিলেশন নিয়ে আউটপুটেও রিলেশন দেয়',
      'Unary (১টি রিলেশন): Select, Project, Rename · Binary (২টি রিলেশন): Union, Set Difference, Cartesian Product',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৮২',
    order: 7,
  },

  // ================= LARGE (রচনামূলক - 2) =================
  {
    bookQuestionNo: '১',
    category: 'large',
    questionText: 'রিলেশনাল অ্যালজেবরার মৌলিক অপারেশন বর্ণনা কর।',
    alternativeQuestions: ['অথবা, Relational algebra-এর প্রাথমিক অপারেশনগুলো উদাহরণসহ বর্ণনা কর।'],
    answerType: 'structured',
    answerText:
      'রিলেশনাল অ্যালজেবরা হলো একটি প্রসিডিউরাল কুয়েরি ল্যাংগুয়েজ, যাতে ৬টি মৌলিক (Fundamental) অপারেশন রয়েছে— ৩টি ইউনারি (Select, Project, Rename) ও ৩টি বাইনারি (Union, Set Difference, Cartesian Product)। নিচে উদাহরণসহ বর্ণনা দেওয়া হলো—',
    answerPoints: [
      {
        title: '১। সিলেক্ট অপারেশন (Select · σ)',
        text: 'কোনো টেবিল থেকে নির্দিষ্ট শর্ত পূরণকারী সারিগুলো (Tuples/Rows) বাছাই করার জন্য σ (সিগমা) ব্যবহৃত হয়।\nউদাহরণ: σ_dept="CST"(Student) — শুধুমাত্র CST বিভাগের ছাত্রদের সারি দেখাবে।',
      },
      {
        title: '২। প্রজেক্ট অপারেশন (Project · π)',
        text: 'কোনো টেবিলের সব কলামের বদলে শুধু নির্দিষ্ট কিছু কলাম (Attributes) প্রদর্শন ও অপ্রয়োজনীয় কলাম বাদ দেওয়ার জন্য π (পাই) ব্যবহৃত হয়।\nউদাহরণ: π_name,cgpa(Student) — শুধু নাম ও সিজিপিএ কলাম দেখাবে।',
      },
      {
        title: '৩। রিনেম অপারেশন (Rename · ρ)',
        text: 'ফলাফল হিসেবে পাওয়া রিলেশন বা টেবিলের নতুন নাম দেওয়ার জন্য ρ (রো) ব্যবহৃত হয়।\nউদাহরণ: ρ_TopStudents(π_name(Student))।',
      },
      {
        title: '৪। ইউনিয়ন (Union · ∪) ও সেট ডিফারেন্স (Set Difference · −)',
        text: '• Union (R ∪ S): একই গঠনযুক্ত দুটি টেবিলের সব সারি একত্র করে (ডুপ্লিকেট বাদ দিয়ে)।\n• Set Difference (R − S): প্রথম টেবিল R-এ আছে কিন্তু দ্বিতীয় টেবিল S-এ নেই এমন সারিগুলো বের করে।',
      },
      {
        title: '৫। কার্তেসীয় প্রডাক্ট (Cartesian Product · ×)',
        text: 'দুটি টেবিলের প্রতিটি সারির সাথে অন্য টেবিলের প্রতিটি সারিকে গুণ করে জোড়া লাগিয়ে (R × S) সব তথ্য একসাথে করে।',
      },
    ],
    visualKey: 'relational-algebra-lab',
    easySummary:
      'Select (σ) মানে শর্ত দিয়ে সারি বাছা, Project (π) মানে দরকারি কলাম বাছা, Rename (ρ) মানে নাম বদলানো, Union (∪) মানে দুটো টেবিল জোড়া দেওয়া, Difference (−) মানে বিয়োগ করা, আর Product (×) মানে সব সারির গুণফল তৈরি করা।',
    keyLines: [
      'Unary: Select (σ — Row বাছাই), Project (π — Column বাছাই), Rename (ρ — নাম পরিবর্তন)',
      'Binary: Union (∪ — সংযোগ), Set Difference (− — বিয়োগ), Cartesian Product (× — গুণ)',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৪.৩ (পৃষ্ঠা ৮২)',
    order: 8,
  },
  {
    bookQuestionNo: '২',
    category: 'large',
    questionText: 'SQL, QBE ও Data log-এর পার্থক্য লেখ।',
    alternativeQuestions: ['অথবা, SQL, QBE ও Data log-এর বর্ণনা দাও।'],
    answerType: 'table',
    answerText:
      'রিলেশনাল ডাটাবেস থেকে তথ্য খোঁজা ও পরিচালনার জন্য ব্যবহৃত তিনটি জনপ্রিয় কমার্শিয়াল কুয়েরি ল্যাঙ্গুয়েজ হলো SQL, QBE ও Datalog। নিচে এদের তুলনামূলক পার্থক্য দেওয়া হলো—',
    answerTable: {
      headers: ['তুলনার বিষয়', 'SQL (Structured Query Language)', 'QBE (Query by Example)', 'Datalog'],
      rows: [
        ['১। মূল ভিত্তি', 'Tuple Relational Calculus ও Relational Algebra-র মিশ্রণ', 'Domain Relational Calculus-এর ওপর ভিত্তি করে তৈরি', 'Prolog বা যুক্তিভিত্তিক (Logic programming) ভাষার ওপর ভিত্তি করে তৈরি'],
        ['২। লেখার ধরন', 'টেক্সট বা ইংরেজি কমান্ড-ভিত্তিক (SELECT ... FROM ... WHERE)', 'গ্রাফিক্যাল বা টেবিলের উদাহরণ (Skeleton table) পূরণ করে কুয়েরি করা হয়', 'নিয়ম বা রুল-ভিত্তিক (Rules & Facts: Head :- Body)'],
        ['৩। ব্যবহারের সহজতা', 'কোড লিখতে হয়, প্রোগ্রামার ও অ্যাডমিনদের মাঝে সবচেয়ে জনপ্রিয়', 'কোনো কোড মুখস্থ না করেই সাধারণ ব্যবহারকারী সহজে ব্যবহার করতে পারে', 'গণিত ও যুক্তি-ভিত্তিক হওয়ায় সাধারণ ব্যবহারকারীর জন্য তুলনামূলক কঠিন'],
        ['৪। রিকার্সিভ কুয়েরি', 'সাধারণ SQL-এ সীমিত (SQL:1999 থেকে CTE-তে সমর্থিত)', 'রিকার্সিভ কুয়েরি সমর্থন করে না', 'স্বাভাবিকভাবেই শক্তিশালী রিকার্সিভ কুয়েরি সমর্থন করে'],
        ['৫। ব্যবহার ক্ষেত্র', 'প্রায় সকল আধুনিক RDBMS (MySQL, Oracle, PostgreSQL)', 'MS Access ও ভিজ্যুয়াল কুয়েরি বিল্ডারে ব্যবহৃত হয়', 'এক্সপার্ট সিস্টেম ও ডিডাক্টিভ ডাটাবেসে ব্যবহৃত হয়'],
      ],
    },
    easySummary:
      'SQL হলো টেক্সট কমান্ডের ভাষা (সবচেয়ে জনপ্রিয়), QBE হলো ছবি বা টেবিলের ঘরে উদাহরণ লিখে খোঁজার ভিজ্যুয়াল ভাষা, আর Datalog হলো লজিক বা যুক্তিনির্ভর রুল-ভিত্তিক ভাষা।',
    keyLines: [
      'SQL = Structured Query Language (টেক্সট-ভিত্তিক, Tuple Calculus)',
      'QBE = Query by Example (গ্রাফিক্যাল/টেবিল-ভিত্তিক, Domain Calculus)',
      'Datalog = Logic/Prolog-ভিত্তিক ভাষা (রিকার্সিভ কুয়েরির জন্য শক্তিশালী)',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৪.২ (পৃষ্ঠা ৮২)',
    order: 9,
  },
];
