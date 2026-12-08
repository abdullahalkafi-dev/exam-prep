import { SeedQuestionItem } from './networking-ch1.js';

export const mcCh2Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 4) =================
  {
    bookQuestionNo: '১',
    category: 'small',
    questionText: 'PIC মাইক্রোকন্ট্রোলার কী?',
    alternativeQuestions: ['অথবা, PIC বলতে কী বুঝায়?'],
    answerType: 'text',
    answerText:
      'Peripheral Interface Controller-কে সংক্ষেপে PIC বলে। এটি Microchip Technology-এর তৈরি Modified Harvard Architecture-ভিত্তিক একটি জনপ্রিয় মাইক্রোকন্ট্রোলার পরিবার।',
    easySummary:
      'PIC হলো Microchip কোম্পানির তৈরি Modified Harvard আর্কিটেকচারের একটি সাশ্রয়ী ও দ্রুতগতির মাইক্রোকন্ট্রোলার।',
    keyLines: [
      'PIC = Peripheral Interface Controller (Microchip Technology, ১৯৯৩)',
      'এটি Modified Harvard Architecture ব্যবহার করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৭',
    order: 1,
  },
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'PIC Microcontroller কেন ব্যবহার করা হয়?',
    alternativeQuestions: ['অথবা, PIC ব্যবহারের সুবিধাগুলো লেখ।'],
    answerType: 'text',
    answerText:
      'কম খরচ, ব্যাপক প্রাপ্যতা, ব্যবহারকারীর নিকট জনপ্রিয়তা, Application Note-এর বিস্তৃত সংগ্রহ, বিনামূল্যে বা কম খরচে Development Tool-এর প্রাপ্যতা, Serial Programming এবং পুনরায় প্রোগ্রামযোগ্য Flash Memory-র সুবিধার কারণে PIC মাইক্রোকন্ট্রোলার ব্যবহৃত হয়।',
    easySummary:
      'সস্তা দাম, সহজলভ্যতা, ফ্রি সফটওয়্যার টুল এবং সহজে বারবার প্রোগ্রাম (Flash/ISP) করার সুবিধার জন্য PIC সবচেয়ে বেশি ব্যবহৃত হয়।',
    keyLines: [
      'কম খরচ, ব্যাপক প্রাপ্যতা ও বিনামূল্যে ডেভেলপমেন্ট টুল (MPLAB)',
      'Serial Programming ও পুনঃপ্রোগ্রামযোগ্য Flash মেমরি সুবিধা',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৭',
    order: 2,
  },
  {
    bookQuestionNo: '৩',
    category: 'small',
    questionText: 'পূর্ণরূপ লেখ : PIC, MIPS, USART.',
    alternativeQuestions: ['অথবা, PIC, MIPS ও USART-এর পূর্ণ নাম লেখ।'],
    answerType: 'list',
    answerText: 'পূর্ণরূপসমূহ নিচে দেওয়া হলো—',
    answerPoints: [
      { title: 'PIC', text: 'Peripheral Interface Controller' },
      { title: 'MIPS', text: 'Millions Instructions Per Second' },
      {
        title: 'USART',
        text: 'Universal Synchronous / Asynchronous Receiver Transmitter',
      },
    ],
    easySummary:
      'PIC = Peripheral Interface Controller, MIPS = প্রতি সেকেন্ডে মিলিয়ন ইনস্ট্রাকশন, USART = সিরিয়াল ডাটা গ্রহণ ও প্রেরণকারী ইউনিট।',
    keyLines: [
      'PIC = Peripheral Interface Controller',
      'MIPS = Millions Instructions Per Second',
      'USART = Universal Synchronous/Asynchronous Receiver Transmitter',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৭',
    order: 3,
  },
  {
    bookQuestionNo: '৪',
    category: 'small',
    questionText: 'PIC মাইক্রোকন্ট্রোলার কত প্রকার এবং কী কী?',
    alternativeQuestions: ['অথবা, অভ্যন্তরীণ গঠনের উপর ভিত্তি করে PIC-এর প্রকারভেদ লেখ।'],
    answerType: 'list',
    answerText: 'অভ্যন্তরীণ গঠনের উপর ভিত্তি করে PIC মাইক্রোকন্ট্রোলার প্রধানত ৪ প্রকার—',
    answerPoints: [
      { text: '১। বেসলাইন PIC (Baseline PIC)' },
      { text: '২। মিড-রেঞ্জ PIC (Mid-range PIC)' },
      { text: '৩। এনহ্যান্সড মিড-রেঞ্জ PIC (Enhanced Mid-range PIC)' },
      { text: '৪। PIC 18 সিরিজ' },
    ],
    easySummary:
      'PIC মূলত ৪ শ্রেণির: Baseline, Mid-range, Enhanced Mid-range এবং PIC 18 (এছাড়া ১৬/৩২-বিট হিসেবে PIC24 ও PIC32 আছে)।',
    keyLines: [
      '৪ প্রকার: Baseline, Mid-range, Enhanced Mid-range ও PIC 18',
      'PIC16F877A একটি Mid-range PIC মাইক্রোকন্ট্রোলার',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৭',
    order: 4,
  },

  // ================= MEDIUM (সংক্ষিপ্ত - 2) =================
  {
    bookQuestionNo: '১',
    category: 'medium',
    questionText: 'PWRT ও OST-এর সংজ্ঞা দাও।',
    alternativeQuestions: ['অথবা, Power-up Timer ও Oscillator Start-up Timer বলতে কী বুঝায়?'],
    answerType: 'table',
    answerText:
      'মাইক্রোকন্ট্রোলারে পাওয়ার অন বা রিসেট হওয়ার পর নিরাপদভাবে প্রোগ্রাম শুরু করার জন্য PWRT ও OST বিল্ট-ইন টাইমার হিসেবে কাজ করে—',
    answerPoints: [
      {
        title: 'PWRT (Power-up Timer)',
        text: 'এটি মাইক্রোকন্ট্রোলারের একটি বিল্ট-ইন বৈশিষ্ট্য, যা পাওয়ার দেওয়ার পর গণনা শুরু করে এবং পাওয়ার সাপ্লাই ভোল্টেজ সম্পূর্ণ স্থিতিশীল না হওয়া পর্যন্ত চিপটিকে একটি পূর্বনির্ধারিত সময় (নামমাত্র প্রায় ৭২ মিলিসেকেন্ড) রিসেট অবস্থায় ধরে রাখে।',
      },
      {
        title: 'OST (Oscillator Start-up Timer)',
        text: 'এটি সাধারণত ইন্টারনাল অসিলেটরের মধ্যে থাকা এমন একটি টাইমার, যা পাওয়ার দেওয়া বা রিসেট হলে গণনা শুরু করে এবং অসিলেটর স্থিতিশীল ও নির্দিষ্ট ফ্রিকুয়েন্সিতে পৌঁছেছে কি না তা নিশ্চিত না হওয়া পর্যন্ত কোড এক্সিকিউশন বিলম্বিত রাখে।',
      },
    ],
    answerTable: {
      headers: ['তুলনার বিষয়', 'PWRT (Power-up Timer)', 'OST (Oscillator Start-up Timer)'],
      rows: [
        ['কখন শুরু হয়?', 'পাওয়ার দেওয়ার পর গণনা শুরু করে', 'পাওয়ার দেওয়া বা Reset হলে শুরু হয়'],
        ['মূল উদ্দেশ্য', 'ভোল্টেজ স্থিতিশীল না হওয়া পর্যন্ত অপেক্ষা', 'অসিলেটরের ক্লক স্থিতিশীল হয়েছে কি না নিশ্চিত করা'],
        ['সময়কাল', 'নামমাত্র ~৭২ ms (RC oscillator)', 'অসিলেটর স্থির হতে প্রয়োজনীয় ক্লক সাইকেল'],
        ['না থাকলে ক্ষতি', 'অস্বাভাবিক আচরণ ও ডাটা দুর্নীতি', 'অবিশ্বস্ত অপারেশন ও টাইমিং ত্রুটি'],
      ],
    },
    easySummary:
      'আগে PWRT প্রায় ৭২ মিলিসেকেন্ড অপেক্ষা করে ভোল্টেজ স্থির করে, তারপর OST অসিলেটরের ক্লক স্থির করে—তারপরই CPU প্রোগ্রাম চালানো শুরু করে।',
    keyLines: [
      'PWRT = Power-up Timer (ভোল্টেজ স্থির করতে ~৭২ ms Reset ধরে রাখে)',
      'OST = Oscillator Start-up Timer (ক্লক ফ্রিকুয়েন্সি স্থির নিশ্চিত করে)',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৩৮',
    order: 5,
  },
  {
    bookQuestionNo: '৬',
    category: 'medium',
    questionText: 'PIC16F877A-এর পিন ডায়াগ্রাম অঙ্কন কর।',
    alternativeQuestions: ['অথবা, ৪০-পিন PIC16F877A-এর পিন লেআউট দেখাও।'],
    answerType: 'structured',
    answerText:
      'PIC16F877A একটি ৪০-পিনের DIP (Dual In-line Package) মাইক্রোকন্ট্রোলার, যেখানে মোট ৩৩টি I/O পিন ৫টি পোর্টে বিভক্ত—',
    answerPoints: [
      {
        title: 'বাম দিকের পিন (পিন ১ থেকে ২০)',
        text: '• পিন ১: MCLR/VPP (Reset ও প্রোগ্রামিং ভোল্টেজ)\n• পিন ২–৭: RA0–RA5 (PORTA, অ্যানালগ ও ডিজিটাল)\n• পিন ৮–১০: RE0–RE2 (PORTE)\n• পিন ১১–১২: VDD (+5V) ও VSS (GND)\n• পিন ১৩–১৪: OSC1/CLKIN ও OSC2/CLKOUT (ক্রিস্টাল)\n• পিন ১৫–১৮: RC0–RC3 (PORTC — Timer1, PWM CCP2/CCP1, SPI/I2C)\n• পিন ১৯–২০: RD0–RD1 (PORTD)',
      },
      {
        title: 'ডান দিকের পিন (পিন ৪০ থেকে ২১)',
        text: '• পিন ৪০–৩৩: RB7–RB0 (PORTB — PGD, PGC, PGM ও RB0/INT এক্সটার্নাল ইন্টারাপ্ট)\n• পিন ৩২–৩১: VDD (+5V) ও VSS (GND)\n• পিন ৩০–২৭ ও ২২–২১: RD7–RD4 ও RD3–RD2 (PORTD)\n• পিন ২৬–২৩: RC7–RC4 (USART RX/TX ও SPI/I2C)',
      },
    ],
    diagramKey: 'pic16f877a-pinout',
    easySummary:
      'PIC16F877A-তে মোট ৪০টি পিন আছে: বামে ১–২০ এবং ডানে ২১–৪০। পিন ১ হলো MCLR (Reset), ১১-১২ ও ৩১-৩২ হলো VDD/VSS, ১৩-১৪ হলো অসিলেটর এবং বাকি পিনগুলো PORT A–E।',
    keyLines: [
      'মোট ৪০ পিন (DIP): ৫টি পোর্ট (PORTA, PORTB, PORTC, PORTD, PORTE)',
      'পিন ১ = MCLR/VPP • পিন ১১,৩২ = VDD • পিন ১২,৩১ = VSS • পিন ১৩,১৪ = OSC1/OSC2',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪১',
    order: 6,
  },

  // ================= LARGE (রচনামূলক - 2) =================
  {
    bookQuestionNo: '১',
    category: 'large',
    questionText: 'Watchdog timer অপারেশন ব্যাখ্যা কর।',
    alternativeQuestions: ['অথবা, Watchdog timer-এর কার্যাবলি চিত্রসহ বর্ণনা কর।'],
    answerType: 'structured',
    answerText:
      'Watchdog Timer (WDT) হলো একটি হার্ডওয়্যার টাইমার ও সুরক্ষা ব্যবস্থা (পাহারাদার কুকুরের মতো), যা সফটওয়্যার ত্রুটি বা অসীম লুপে মাইক্রোকন্ট্রোলার হ্যাং হয়ে গেলে স্বয়ংক্রিয়ভাবে সিস্টেমকে রিসেট করে পুনরুদ্ধার করে। এটি একটি কাউন্টারের উপর ভিত্তি করে নির্দিষ্ট মান থেকে শূন্য পর্যন্ত গণনা করে। এর কার্যপ্রণালি ৫টি ধাপে সম্পন্ন হয়—',
    answerPoints: [
      {
        title: '১। Configuration (কনফিগারেশন)',
        text: 'অ্যাপ্লিকেশন কোড শুরু হওয়ার আগেই WDT কনফিগার করতে হয় এবং একটি Timeout Period নির্ধারণ করা হয়—যার মধ্যে রিসেট না করলে অ্যাকশন ঘটবে।',
      },
      {
        title: '২। WDT Reset / Restart (স্বাভাবিক অবস্থায় পুনরায় চালু)',
        text: 'মূল প্রোগ্রাম সঠিকভাবে চলার সময় Timeout শেষ হওয়ার আগেই সফটওয়্যার নিয়মিত WDT কাউন্টারকে রিসেট (যেমন CLRWDT নির্দেশ দিয়ে) বা রিস্টার্ট করে।',
      },
      {
        title: '৩। Timeout শনাক্তকরণ (Timeout Detection)',
        text: 'যদি কোনো বাগ, অসীম লুপ বা সফটওয়্যার হ্যাংয়ের কারণে নির্ধারিত সময়ের মধ্যে WDT রিসেট না হয়, তবে কাউন্টার শূন্যে পৌঁছে Timeout ঘটে।',
      },
      {
        title: '৪। Timeout Action (সিস্টেম রিসেট বা ইন্টারাপ্ট)',
        text: 'Timeout ঘটলে দুই ধরনের পদক্ষেপ হতে পারে:\nক) System Reset: প্রসেসরের রিসেট সিগন্যাল সক্রিয় করে প্রোগ্রামকে শুরু থেকে পুনরায় চালু করে।\nখ) Interrupt: বিশেষ ISR চালিয়ে ত্রুটি লগ বা জরুরি রিকভারি কাজ করে।',
      },
      {
        title: '৫। Periodic Reset (নিয়মিত রিসেট)',
        text: 'অ্যাপ্লিকেশন কোডকে পর্যায়ক্রমে ক্রমাগত WDT রিসেট করতে হয়, যা প্রমাণ করে যে সিস্টেমটি সক্রিয় ও সঠিকভাবে কাজ করছে।',
      },
    ],
    examTip: 'WDT হলো হার্ডওয়্যার টাইমার, আর Watchdog Reset হলো এর Timeout-এর ফলাফল। চিত্র আঁকলে Clock → WDT → Reset → Processor এবং Restart ফিডব্যাক দেখাবে।',
    diagramKey: 'watchdog-timer-diagram',
    visualKey: 'pic-mcu-lab',
    easySummary:
      'WDT একটি কাউন্টডাউন টাইমার: প্রোগ্রাম সুস্থ থাকলে নিয়মিত CLRWDT করে একে রিসেট রাখে; কিন্তু প্রোগ্রাম হ্যাং হয়ে রিসেট করতে ভুলে গেলে কাউন্টার ০-তে নেমে MCU-কে রিসেট করে সচল করে।',
    keyLines: [
      '৫ ধাপ: Configuration → WDT Reset/Restart → Timeout শনাক্তকরণ → System Reset/Interrupt → Periodic Reset',
      'সফটওয়্যার হ্যাং বা অসীম লুপ থেকে স্বয়ংক্রিয় পুনরুদ্ধারের জন্য WDT অপরিহার্য',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪১',
    order: 7,
  },
  {
    bookQuestionNo: '২',
    category: 'large',
    questionText: 'বিভিন্ন ধরনের ইন্টারাপ্ট সোর্স এবং তাদের ফাংশন বর্ণনা কর।',
    alternativeQuestions: ['অথবা, Interrupt source-এর বিভিন্ন কাজ বর্ণনা কর।'],
    answerType: 'structured',
    answerText:
      'Interrupt হলো মাইক্রোকন্ট্রোলারের এমন একটি বৈশিষ্ট্য, যা কোনো বাহ্যিক বা অভ্যন্তরীণ ঘটনার প্রেক্ষিতে চলমান কাজ থামিয়ে দ্রুত জরুরি কাজ (ISR) সম্পাদন করতে বাধ্য করে। যে-সব অভ্যন্তরীণ বা বাহ্যিক পেরিফেরাল ইন্টারাপ্ট অনুরোধ পাঠায়, তাদের Interrupt Source বলে। আর যে হার্ডওয়্যার সংকেত দ্বারা এটি ঘটে, তাকে Interrupt Trigger বলে। প্রধান ৬ ধরনের ইন্টারাপ্ট সোর্স ও তাদের ফাংশন নিচে দেওয়া হলো—',
    answerPoints: [
      {
        title: '১। External Interrupts (বাহ্যিক ইন্টারাপ্ট)',
        text: 'বাইরের কোনো ইভেন্ট বা সিগন্যাল (যেমন পুশ বাটন চাপা, সেন্সর বা বাহ্যিক ডিভাইস) থেকে আসে। রিয়েল-টাইম ঘটনায় তাৎক্ষণিক সাড়া দিতে ব্যবহৃত হয়।',
      },
      {
        title: '২। Timer Interrupts (টাইমার ইন্টারাপ্ট)',
        text: 'অভ্যন্তরীণ Timer/Counter-এর মান পূর্ণ (Overflow) বা নির্দিষ্ট সময় হলে ঘটে। সময় পরিমাপ, নির্দিষ্ট ডিলে তৈরি, PWM ও নিয়মিত পর্যায়ক্রমিক কাজে ব্যবহৃত হয়।',
      },
      {
        title: '৩। UART Interrupts (সিরিয়াল কমিউনিকেশন)',
        text: 'সিরিয়াল ডাটা গ্রহণ (Receive) বা প্রেরণ (Transmit) সম্পন্ন হলে ঘটে। ইনকামিং ডাটা হ্যান্ডলিং এবং কমিউনিকেশন ত্রুটি ব্যবস্থাপনায় ব্যবহৃত হয়।',
      },
      {
        title: '৪। SPI / I2C Interrupts',
        text: 'SPI ও I2C প্রোটোকলের ডাটা আদান-প্রদান বা প্রোটোকল-নির্ধারিত অবস্থা (যেমন Stop condition) শনাক্ত হলে পেরিফেরাল ডিভাইসের সাথে দক্ষ যোগাযোগের জন্য ঘটে।',
      },
      {
        title: '৫। ADC Interrupts (Analog-to-Digital)',
        text: 'অ্যানালগ থেকে ডিজিটাল রূপান্তর শেষ হলে ইন্টারাপ্ট জেনারেট করে। সেন্সরের মান সংগ্রহ ও অ্যাসিনক্রোনাসভাবে প্রসেস করতে ব্যবহৃত হয়।',
      },
      {
        title: '৬। Watchdog Timer (WDT) Interrupts',
        text: 'নির্ধারিত সময়ের মধ্যে WDT রিসেট না হয়ে মেয়াদ শেষ হলে সফটওয়্যার হ্যাং বা অসীম লুপ প্রতিরোধে রিসেট বা ইন্টারাপ্ট তৈরি করে।',
      },
    ],
    examTip: 'উপসংহারে লিখবে: ইন্টারাপ্ট ব্যবহারের ফলে CPU-কে বারবার পোলিং (Polling) করতে হয় না, ফলে সময় ও বিদ্যুৎ সাশ্রয় হয়।',
    easySummary:
      'ইন্টারাপ্ট সোর্স প্রধানত ৬টি: External (বাটন/সেন্সর), Timer (সময়/ওভারফ্লো), UART (সিরিয়াল), SPI/I2C (পেরিফেরাল), ADC (রূপান্তর সম্পন্ন) এবং Watchdog Timer (হ্যাং সুরক্ষা)।',
    keyLines: [
      '৬টি সোর্স: External, Timer, UART, SPI/I2C, ADC ও Watchdog Timer',
      'পোলিং এড়িয়ে রিয়েল-টাইম সাড়া দিতে এবং CPU-র সময় বাঁচাতে ইন্টারাপ্ট ব্যবহৃত হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৪১',
    order: 8,
  },
];
