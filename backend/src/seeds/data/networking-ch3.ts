import { SeedQuestionItem } from './networking-ch1.js';

export const ch3Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 5) =================
  {
    bookQuestionNo: '১',
    category: 'small',
    questionText: 'ডিওডি মডেল (DoD model) কাকে বলে?',
    alternativeQuestions: ['অথবা, DOD কী?'],
    answerType: 'text',
    answerText:
      'ডিপার্টমেন্ট অব ডিফেন্স (DoD) মডেলটি মূলত OSI মডেলের একটি সরল সংস্করণ। এই মডেলে OSI মডেলের সাতটি লেয়ারের পরিবর্তে চারটি লেয়ার থাকে। DoD মডেলে নেটওয়ার্ক অ্যাক্সেস লেয়ার, ইন্টারনেট লেয়ার, হোস্ট-টু-হোস্ট লেয়ার এবং অ্যাপ্লিকেশন লেয়ার থাকে। ডিপার্টমেন্ট অব ডিফেন্স (DoD) মডেলটি বিশেষভাবে IP এবং ইন্টারনেটে প্রয়োগ করা হয়।',
    easySummary:
      'মার্কিন প্রতিরক্ষা বিভাগ (DoD) তৈরি করা ৪-স্তরের একটি বাস্তব নেটওয়ার্ক মডেল (যেটি TCP/IP মডেল নামেও পরিচিত), যা ইন্টারনেট পরিচালনায় ব্যবহৃত হয়।',
    keyLines: [
      'DoD = Department of Defense; এটি OSI মডেলের ৪-স্তরের সরল সংস্করণ',
      '৪টি স্তর: Network Access, Internet, Host-to-Host এবং Process/Application',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৭',
    order: 1,
  },
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'OSI মডেল উন্নয়নের কারণ কী?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'বিভিন্ন প্রস্তুতকারক কর্তৃক প্রস্তুতকৃত বিভিন্নধর্মী হার্ডওয়্যার ও সফটওয়্যার সামগ্রীর মধ্যে সংগতি বিধানের লক্ষ্যে আন্তর্জাতিক প্রমাণ সংস্থা (ISO) ওএসআই (OSI) মডেলের উন্নয়ন করে।',
    easySummary:
      'ভিন্ন ভিন্ন কোম্পানির তৈরি কম্পিউটার, রাউটার ও সফটওয়্যার যেন একে অপরের সাথে ঝামেলা ছাড়াই যোগাযোগ করতে পারে—সেজন্যই ISO এই অভিন্ন OSI মডেল তৈরি করে।',
    keyLines: [
      'ভিন্নধর্মী হার্ডওয়্যার ও সফটওয়্যারের মধ্যে সংগতি (Compatibility) বিধান করা',
      'আন্তর্জাতিক সংস্থা ISO এটি উন্নয়ন করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৭',
    order: 2,
  },
  {
    bookQuestionNo: '৪',
    category: 'small',
    questionText: 'কমিউনিকেশন স্ট্যান্ডার্ড কাকে বলে?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'কমিউনিকেশন স্ট্যান্ডার্ড হলো নির্ধারিত নির্দেশিকা বা প্রটোকল, যা বিভিন্ন সিস্টেম, ডিভাইস এবং প্রতিষ্ঠানের মধ্যে কার্যকর এবং দক্ষভাবে তথ্য আদান-প্রদানের জন্য প্রয়োগ করা হয়।',
    easySummary:
      'সব কোম্পানির ডিভাইস যেন একই নিয়মে নির্ভুলভাবে কথা বলতে পারে, সেজন্য নির্ধারিত আন্তর্জাতিক নিয়মকানুনই কমিউনিকেশন স্ট্যান্ডার্ড।',
    keyLines: [
      'নির্ধারিত নির্দেশিকা বা প্রটোকল',
      'বিভিন্ন সিস্টেম ও ডিভাইসের মধ্যে কার্যকর তথ্য আদান-প্রদানে ব্যবহৃত হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৭',
    order: 3,
  },
  {
    bookQuestionNo: '৫',
    category: 'small',
    questionText: 'প্রটোকল কাকে বলে?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'উৎস থেকে গন্তব্যে যাওয়ার সময় ডাটা যাতে ত্রুটিমুক্তভাবে পৌঁছাতে পারে সেজন্য কিছু নিয়ম নির্ধারণ করা আছে। এই নিয়মগুলোকে প্রটোকল বলা হয়।',
    easySummary:
      'নেটওয়ার্কে এক কম্পিউটার থেকে আরেক কম্পিউটারে ডাটা পাঠানোর জন্য উভয় পক্ষের মেনে চলা নির্দিষ্ট নিয়মকানুনকেই প্রটোকল বলে।',
    keyLines: [
      'ডাটা ত্রুটিমুক্তভাবে গন্তব্যে পৌঁছানোর নির্ধারিত নিয়মাবলি',
      'উৎস ও গন্তব্য উভয় ডিভাইস এই নিয়ম মেনে চলে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৭',
    order: 4,
  },
  {
    bookQuestionNo: '৯',
    category: 'small',
    questionText: 'IEEE, ANSI, IETF, SCC, ISO, ITU এর পূর্ণরূপ লেখ।',
    alternativeQuestions: [],
    answerType: 'list',
    answerText: 'আন্তর্জাতিক স্ট্যান্ডার্ড সংস্থাসমূহের পূর্ণরূপ নিম্নরূপ—',
    answerPoints: [
      { title: 'IEEE', text: 'Institute of Electrical and Electronic Engineering' },
      { title: 'ANSI', text: 'American National Standard Institute' },
      { title: 'IETF', text: 'Internet Engineering Task Force' },
      { title: 'SCC', text: 'Standard Council of Canada' },
      { title: 'ISO', text: 'International Standard Organization' },
      { title: 'ITU', text: 'International Telecommunication Union' },
    ],
    easySummary:
      'নেটওয়ার্ক ও ইন্টারনেটের নিয়মকানুন তৈরিকারী ৬টি প্রধান আন্তর্জাতিক সংস্থার পূর্ণনাম এখানে একসাথে দেওয়া আছে—পরীক্ষায় প্রায়ই আসে।',
    keyLines: [
      'IEEE (ইলেকট্রিক্যাল ও নেটওয়ার্কিং), IETF (ইন্টারনেট), ISO (আন্তর্জাতিক স্ট্যান্ডার্ড)',
      'ANSI (আমেরিকা), SCC (কানাডা), ITU (টেলিকমিউনিকেশন)',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৭',
    order: 5,
  },

  // ================= MEDIUM (সংক্ষিপ্ত - 4) =================
  {
    bookQuestionNo: '১',
    category: 'medium',
    questionText: 'OSI model ও DoD model কেন ব্যবহার করা হয়?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'OSI এবং DoD (TCP/IP) Model নেটওয়ার্ক কমিউনিকেশনকে সহজভাবে বোঝা, ডিজাইন করা এবং পরিচালনা করার জন্য ব্যবহৃত হয়। OSI model একটি ধারণাগত মডেল, যা নেটওয়ার্কের কার্যপ্রক্রিয়াকে বিভিন্ন স্তরে ভাগ করে, ফলে ডাটা স্থানান্তর কীভাবে ঘটে তা সহজে বোঝা যায় এবং সমস্যার উৎস নির্ণয় করা সহজ হয়। এটি বিভিন্ন ডিভাইস ও প্রটোকলের মধ্যে যোগাযোগ নিশ্চিত করতেও সাহায্য করে। অন্যদিকে, DoD model একটি বাস্তবভিত্তিক মডেল, যা মূলত ইন্টারনেট ও বাস্তব নেটওয়ার্কের জন্য ব্যবহৃত হয়। এটি TCP/IP প্রটোকলের মাধ্যমে বিভিন্ন নেটওয়ার্ককে সংযুক্ত করে নির্ভরযোগ্যভাবে ডাটা আদান-প্রদান করে এবং ওয়েব, ইমেইল ও ফাইল ট্রান্সফারের মতো সেবাগুলোকে কার্যকরভাবে পরিচালনা করতে সাহায্য করে। তাই OSI মডেল ব্যবহৃত হয় শেখা ও বিশ্লেষণের জন্য, আর DoD Model ব্যবহৃত হয় বাস্তব নেটওয়ার্ক ও ইন্টারনেট পরিচালনার জন্য।',
    easySummary:
      'সহজ কথায়: নেটওয়ার্ক কীভাবে কাজ করে তা শেখা ও সমস্যা খুঁজে বের করতে OSI মডেল ব্যবহৃত হয়; আর বাস্তবে ইন্টারনেট চালাতে DoD (TCP/IP) মডেল ব্যবহৃত হয়।',
    keyLines: [
      'OSI হলো ধারণাগত (Conceptual) মডেল — শেখা ও বিশ্লেষণের জন্য ব্যবহৃত হয়',
      'DoD হলো বাস্তবভিত্তিক (Practical) মডেল — বাস্তব নেটওয়ার্ক ও ইন্টারনেট পরিচালনায় ব্যবহৃত হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৮',
    order: 6,
  },
  {
    bookQuestionNo: '২',
    category: 'medium',
    questionText: 'IEEE এর কার্যকারিতা বর্ণনা কর।',
    alternativeQuestions: ['অথবা, কম্পিউটার নেটওয়ার্কিং-এর ক্ষেত্রে IEEE-এর ভূমিকা কী?'],
    answerType: 'structured',
    answerText:
      'ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ার্স ইনস্টিটিউট (IEEE) হলো বিশ্বের বৃহত্তম পেশাদার সংস্থা, যা বিদ্যুৎ, ইলেকট্রনিক্স এবং কম্পিউটার বিজ্ঞানের ক্ষেত্রে কাজ করে। যোগাযোগ ও কম্পিউটার নেটওয়ার্ক শিল্পের অগ্রগতি ও উন্নয়নে IEEE-এর গুরুত্বপূর্ণ ভূমিকা রয়েছে। স্ট্যান্ডার্ড নির্ধারণ, গবেষণা, শিক্ষা, আন্তর্জাতিক সহযোগিতা এবং নীতিনির্ধারণ প্রক্রিয়ায় কাজ করে IEEE নিশ্চিত করে যে, এই ক্ষেত্রটি ক্রমাগত বিকশিত ও উদ্ভাবিত হচ্ছে। যার মধ্যে রয়েছে—',
    answerPoints: [
      { text: '• স্ট্যান্ডার্ড নির্ধারণ (যেমন— Ethernet 802.3 ও Wi-Fi 802.11)' },
      { text: '• গবেষণা ও উন্নয়ন' },
      { text: '• শিক্ষা ও প্রশিক্ষণ' },
      { text: '• আন্তর্জাতিক সহযোগিতা' },
      { text: '• নীতিনির্ধারণ প্রক্রিয়া।' },
    ],
    easySummary:
      'IEEE হলো বিশ্বের সবচেয়ে বড় ইঞ্জিনিয়ারিং সংস্থা, যারা ইথারনেট (802.3) ও ওয়াইফাই (802.11)-এর মতো আন্তর্জাতিক নেটওয়ার্কিং স্ট্যান্ডার্ড তৈরি করে ও গবেষণা পরিচালনা করে।',
    keyLines: [
      'IEEE বিশ্বের বৃহত্তম পেশাদার প্রকৌশল সংস্থা',
      'প্রধান কাজ: স্ট্যান্ডার্ড নির্ধারণ, গবেষণা ও উন্নয়ন, শিক্ষা ও আন্তর্জাতিক সহযোগিতা',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৮',
    order: 7,
  },
  {
    bookQuestionNo: '৩',
    category: 'medium',
    questionText: 'ওএসআই মডেলের লেয়ার কয়টি ও কী কী?',
    alternativeQuestions: ['অথবা, OSI reference মডেলের বিভিন্ন লেয়ারগুলি চিহ্নিত কর।'],
    answerType: 'list',
    answerText: 'OSI মডেলকে ৭টি লেয়ার বা স্তরে ভাগ করা হয়, যথা (উপর থেকে নিচে)—',
    answerPoints: [
      { title: 'Layer 7', text: 'Application layer (অ্যাপ্লিকেশন লেয়ার)' },
      { title: 'Layer 6', text: 'Presentation layer (প্রেজেন্টেশন লেয়ার)' },
      { title: 'Layer 5', text: 'Session layer (সেশন লেয়ার)' },
      { title: 'Layer 4', text: 'Transport layer (ট্রান্সপোর্ট লেয়ার)' },
      { title: 'Layer 3', text: 'Network layer (নেটওয়ার্ক লেয়ার)' },
      { title: 'Layer 2', text: 'Data link layer (ডাটা লিংক লেয়ার)' },
      { title: 'Layer 1', text: 'Physical layer (ফিজিক্যাল লেয়ার)' },
    ],
    easySummary:
      'OSI মডেলের মোট স্তর ৭টি। নিচ থেকে উপরে: Physical (1), Data Link (2), Network (3), Transport (4), Session (5), Presentation (6), Application (7)।',
    keyLines: [
      'OSI মডেলের মোট ৭টি লেয়ার',
      'মনে রাখার সূত্র: "প্রিয় দাদা নীরবে তার সেশন প্রেজেন্ট অ্যাপে দিলেন"',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৮',
    order: 8,
  },
  {
    bookQuestionNo: '৪',
    category: 'medium',
    questionText: 'ওএসআই মডেল ও ডিওডি মডেল-এর মধ্যে পার্থক্য লেখ।',
    alternativeQuestions: [],
    answerType: 'table',
    answerText: 'ওএসআই মডেল ও ডিওডি মডেল-এর মধ্যে পার্থক্য—',
    answerTable: {
      headers: ['ওএসআই মডেল (OSI model)', 'ডিওডি মডেল (DoD model)'],
      rows: [
        ['১। OSI এর পূর্ণরূপ হলো Open System Interconnection.', '১। DoD এর পূর্ণরূপ হলো Department of Defense.'],
        ['২। OSI মডেলটি ডেভেলপ করেন ISO (International Organization for Standardization).', '২। DoD মডেলটি ডেভেলপ করেন Department of Defense.'],
        ['৩। OSI মডেলের সাতটি স্তর রয়েছে।', '৩। DoD মডেলের চারটি স্তর রয়েছে।'],
        ['৪। OSI মডেল একটি কনসেপচুয়াল মডেল।', '৪। DoD মডেল একটি প্র্যাকটিক্যাল মডেল।'],
        ['৫। OSI মডেলটি DoD মডেলের চেয়ে জটিল।', '৫। DoD মডেলটি OSI মডেলের চেয়ে সরল।'],
        ['৬। OSI মডেল কম ব্যবহৃত হয়।', '৬। DoD মডেল ব্যাপকভাবে ব্যবহৃত হয়।'],
      ],
    },
    easySummary:
      'OSI তৈরি করেছে ISO, এর স্তর ৭টি এবং এটি শেখার তাত্ত্বিক মডেল। আর DoD তৈরি করেছে মার্কিন প্রতিরক্ষা বিভাগ, এর স্তর ৪টি এবং এটি বাস্তবে ইন্টারনেটে ব্যাপক ব্যবহৃত।',
    keyLines: [
      'স্তর: OSI-তে ৭টি vs DoD-তে ৪টি',
      'প্রকৃতি: OSI কনসেপচুয়াল ও জটিল vs DoD প্র্যাকটিক্যাল ও সরল',
      'নির্মাতা: ISO vs Department of Defense',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৫৮',
    order: 9,
  },

  // ================= LARGE (রচনামূলক - 1) =================
  {
    bookQuestionNo: '১',
    category: 'large',
    questionText: 'OSI রেফারেন্স মডেলের প্রতিটি স্তরের কার্যাবলি বর্ণনা কর।',
    alternativeQuestions: [
      'অথবা, OSI reference model-এর বিভিন্ন লেয়ারের বর্ণনা দাও।',
      'অথবা, OSI model-এর চিত্রসহ বর্ণনা দাও।',
    ],
    answerType: 'structured',
    answerText:
      'OSI (Open Systems Interconnection) মডেলটি আন্তর্জাতিক সংস্থা ISO (International Organization for Standardization) উদ্ভাবন করে। এক কম্পিউটার থেকে অন্য কম্পিউটারে নির্ভুলভাবে ডাটা পাঠানোর প্রক্রিয়াকে সহজ করার জন্য পুরো যোগাযোগ ব্যবস্থাকে নিচ থেকে উপরে ৭টি স্তরে ভাগ করা হয়েছে। নিচে প্রতিটি স্তরের কার্যাবলি বর্ণনা করা হলো—',
    answerPoints: [
      {
        title: '১। ফিজিক্যাল লেয়ার (Physical Layer · Layer 1)',
        text: 'এটি OSI মডেলের সর্বনিম্ন স্তর। এর কাজ হলো লজিক্যাল ০ এবং ১ বিটগুলোকে ইলেকট্রিক্যাল, অপটিক্যাল বা রেডিও সিগন্যালে রূপান্তর করে ক্যাবল বা ওয়্যারলেস মাধ্যম দিয়ে পাঠানো। এটি বিট সিনক্রোনাইজেশন, ট্রান্সমিশন মোড (Simplex/Half/Full Duplex) ও ভৌত টপোলজি নির্ধারণ করে। ব্যবহৃত ডিভাইস: Hub, Repeater, Cables।',
      },
      {
        title: '২। ডাটা লিংক লেয়ার (Data Link Layer · Layer 2)',
        text: 'এ স্তর নেটওয়ার্ক লেয়ার থেকে পাওয়া প্যাকেটকে ছোট ছোট ফ্রেমে (Frame) রূপান্তর করে এবং সোর্স ও ডেস্টিনেশন ফিজিক্যাল অ্যাড্রেস (MAC Address) যুক্ত করে। এর দুটি সাব-লেয়ার আছে— LLC ও MAC। এটি ফ্লো কন্ট্রোল ও এরর কন্ট্রোল করে। ব্যবহৃত ডিভাইস: Switch, Bridge, NIC।',
      },
      {
        title: '৩। নেটওয়ার্ক লেয়ার (Network Layer · Layer 3)',
        text: 'এ স্তরের প্রধান কাজ হলো ডাটা প্যাকেটে লজিক্যাল ঠিকানা (IP Address) যুক্ত করা এবং এক নেটওয়ার্ক থেকে অন্য নেটওয়ার্কে ডাটা পাঠানোর সবচেয়ে ভালো পথ (Routing) নির্ধারণ করা। এখানে ডাটা ইউনিট হলো Packet। ব্যবহৃত ডিভাইস: Router।',
      },
      {
        title: '৪। ট্রান্সপোর্ট লেয়ার (Transport Layer · Layer 4 — Heart of OSI)',
        text: 'একে Heart of OSI বলা হয়। এটি বড় মেসেজকে ছোট ছোট সেগমেন্টে (Segment) ভাগ করে, পোর্ট নম্বর (Port Address) যুক্ত করে এবং প্রেরক থেকে গ্রাহক পর্যন্ত (End-to-End) নির্ভুল ডেলিভারি নিশ্চিত করে। প্রটোকল: TCP (Connection-oriented) ও UDP (Connectionless)।',
      },
      {
        title: '৫। সেশন লেয়ার (Session Layer · Layer 5)',
        text: 'দুটি ডিভাইসের অ্যাপ্লিকেশনের মধ্যে যোগাযোগের সংযোগ (Session) তৈরি, পরিচালনা, সিনক্রোনাইজ (Checkpoints বসানো) এবং কাজ শেষে নিরাপদে সংযোগ বিচ্ছিন্ন করাই এ স্তরের কাজ।',
      },
      {
        title: '৬। প্রেজেন্টেশন লেয়ার (Presentation Layer · Layer 6)',
        text: 'ডাটাকে প্রাপকের বোঝার উপযোগী ফরম্যাটে অনুবাদ (Translation) করে। এছাড়া ডাটার নিরাপত্তার জন্য Encryption/Decryption এবং দ্রুত পাঠাতে Compression-এর কাজ করে।',
      },
      {
        title: '৭। অ্যাপ্লিকেশন লেয়ার (Application Layer · Layer 7)',
        text: 'এটি ব্যবহারকারীর সবচেয়ে কাছের স্তর। ওয়েব ব্রাউজিং (HTTP/HTTPS), ইমেইল (SMTP) এবং ফাইল স্থানান্তর (FTP)-এর মতো সরাসরি নেটওয়ার্ক সেবা প্রদান করে।',
      },
    ],
    visualKey: 'osi-lab',
    easySummary:
      'চিঠির মতো ভাবো: অ্যাপে মেসেজ লেখা হয় (L7), তালা/ভাষা ঠিক হয় (L6), সংযোগ চালু হয় (L5), টুকরো করে নম্বর বসে (L4), শহরের IP ঠিকানা বসে (L3), বাড়ির MAC ঠিকানা বসে (L2), আর শেষে রাস্তা/ক্যাবলে বিট চলে যায় (L1)।',
    keyLines: [
      'L1–L3 হলো Hardware/Lower Layer; L5–L7 হলো Software/Upper Layer',
      'L4 (Transport) হলো Heart of OSI — End-to-End ডেলিভারি নিশ্চিত করে',
      'PDU ক্রম: Data (L7-5) → Segment (L4) → Packet (L3) → Frame (L2) → Bits (L1)',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৩.৮ (পৃষ্ঠা ৬০)',
    order: 10,
  },
];
