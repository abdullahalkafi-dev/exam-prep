import { SeedQuestionItem } from './networking-ch1.js';

export const ch4Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 6) =================
  {
    bookQuestionNo: '১',
    category: 'small',
    questionText: 'প্রটোকল বলতে কী বুঝায়?',
    alternativeQuestions: [
      'অথবা, নেটওয়ার্ক প্রটোকল কাকে বলে?',
      'অথবা, নেটওয়ার্ক প্রটোকল কী?',
      'অথবা, Protocol কী?',
      'অথবা, Network protocol কী?',
    ],
    answerType: 'text',
    answerText:
      'কম্পিউটার নেটওয়ার্কে অসংখ্য সিস্টেম সংযোগ দেওয়া হয়। সিস্টেম বলতে কম্পিউটার, টার্মিনাল, দূরবর্তী সেন্সর বা ডাটা প্রেরণ ও গ্রহণ করতে পারে এমন যন্ত্র বুঝায়। এসব যন্ত্রপাতি একই উৎপাদনকারী প্রতিষ্ঠান কর্তৃক তৈরি নাও হতে পারে। ঠিক তেমনি নেটওয়ার্ক বিভিন্ন ধরনের নেটওয়ার্কের সমন্বয়ে গঠিত হতে পারে। এক সিস্টেম হতে ডাটা প্রেরিত হয়ে নেটওয়ার্কের ভিতর দিয়ে প্রবাহিত হওয়ার পর অন্য সিস্টেমে নির্ভুলভাবে এবং বোধগম্যভাবে গৃহীত হতে হলে কিছু রীতিনীতি অনুসরণ করে সিস্টেম নির্মাণ করতে হয়, নেটওয়ার্ক প্রতিষ্ঠা করতে হয় এবং সফটওয়্যার তৈরি করতে হয়। এক সিস্টেম হতে অন্য সিস্টেমে সঠিকভাবে তথ্য বিনিময়ের এই রীতিনীতিকে প্রটোকল বলা হয়।',
    easySummary:
      'ভিন্ন ভিন্ন কোম্পানির কম্পিউটার ও ডিভাইস যেন একসাথে নির্ভুলভাবে তথ্য বিনিময় করতে পারে, সেজন্য নির্ধারিত নিয়মকানুনই হলো নেটওয়ার্ক প্রটোকল।',
    keyLines: [
      'এক সিস্টেম হতে অন্য সিস্টেমে সঠিকভাবে তথ্য বিনিময়ের রীতিনীতিকেই প্রটোকল বলে',
      'ভিন্নধর্মী হার্ডওয়্যার ও সফটওয়্যার নির্ভুল যোগাযোগের জন্য এই নিয়ম মেনে চলে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৮',
    order: 1,
  },
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'TCP/IP প্রটোকল কী?',
    alternativeQuestions: [
      'অথবা, TCP/IP বলতে কী বুঝায়?',
      'অথবা, TCP/IP প্রটোকল কাকে বলে?',
      'অথবা, TCP/IP protocol interface বলতে কী বুঝায়?',
    ],
    answerType: 'text',
    answerText:
      'এটি একটি কমিউনিকেশন প্রটোকল, যা নেটওয়ার্কিং-এর জন্য ব্যবহৃত হয়। যদিও টিসিপি/আইপি আপাত দৃষ্টিতে একটি প্রটোকলের নাম নির্দেশ করে থাকে, আসলে এটি দু’টি প্রটোকলের সমন্বয়। একটি ট্রান্সমিশন কন্ট্রোল প্রটোকল এবং অপরটি ইন্টারনেট প্রটোকল। একে TCP/IP প্রটোকল সুইটও বলা হয়।',
    easySummary:
      'TCP/IP আসলে দুটি প্রধান প্রটোকলের (TCP এবং IP) সমন্বয়ে তৈরি ইন্টারনেটের মূল কমিউনিকেশন প্রটোকল সুইট।',
    keyLines: [
      'TCP (Transmission Control Protocol) ও IP (Internet Protocol)-এর সমন্বয়',
      'একে TCP/IP প্রটোকল সুইটও বলা হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৮',
    order: 2,
  },
  {
    bookQuestionNo: '৩',
    category: 'small',
    questionText: 'আইপি (IP) অর্থ কী?',
    alternativeQuestions: [
      'অথবা, Router protocol IP বলতে কী বুঝায়?',
      'অথবা, রাউটেড প্রটোকল IP ও IPX বলতে কী বুঝায়?',
    ],
    answerType: 'structured',
    answerText: 'IP এবং IPX সম্পর্কে নিচে উল্লেখ করা হলো—',
    answerPoints: [
      {
        title: 'IP',
        text: 'এটি এক ধরনের নেটওয়ার্ক প্রটোকল, যা TCP/IP প্রটোকল সুইট হিসেবে ব্যবহৃত হয়। এটি মূলত Datagram delivery এবং রাউটিং-এর কাজ করে থাকে। এটির পূর্ণ অর্থ হলো Internet protocol.',
      },
      {
        title: 'IPX',
        text: 'নোভেলের প্রধান নেটওয়ার্ক লেয়ার প্রটোকল হচ্ছে আইপিএক্স, যা নেটওয়ার্কের অ্যাড্রেসিং রুট নির্বাচন এবং সংযোগ প্রদানের কাজ করে।',
      },
    ],
    easySummary:
      'IP-এর পূর্ণরূপ Internet Protocol, যা নেটওয়ার্ক লেয়ারে ডাটাগ্রাম ডেলিভারি ও রাউটিং (পথ ঠিক করা)-এর কাজ করে।',
    keyLines: [
      'IP = Internet Protocol (TCP/IP সুইটের অংশ)',
      'মূল কাজ: Datagram delivery এবং রাউটিং',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৮',
    order: 3,
  },
  {
    bookQuestionNo: '৪',
    category: 'small',
    questionText: 'পিং (Ping) কী?',
    alternativeQuestions: [],
    answerType: 'text',
    answerText:
      'প্যাকেট ইন্টারনেট গোফার বা পিং হচ্ছে একটি ইউটিলিটি, যার মাধ্যমে একটি সিস্টেমে কোন ব্যবহারকারী অন্য সিস্টেমের অবস্থান নিরূপণ করতে পারে এবং ঐ হোস্ট থেকে কোন মেসেজ পেতে কত সময় লাগে তা নির্ণয় করতে পারে।',
    easySummary:
      'Ping (Packet Internet Groper) হলো নেটওয়ার্ক পরীক্ষা করার একটি ছোট টুল, যা দিয়ে অন্য কম্পিউটার বা সার্ভার চালু আছে কি না এবং পৌঁছাতে কত সময় লাগে তা মাপা হয়।',
    keyLines: [
      'Ping = Packet Internet Groper (একটি নেটওয়ার্ক ইউটিলিটি)',
      'অন্য হোস্টের অবস্থান নিরূপণ ও মেসেজ পৌঁছানোর সময় (Latency) নির্ণয় করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৮',
    order: 4,
  },
  {
    bookQuestionNo: '৬',
    category: 'small',
    questionText: 'প্রটোকলের প্রধান উপাদানগুলো কী কী?',
    alternativeQuestions: [
      'অথবা, নেটওয়ার্ক প্রটোকলের উপাদানগুলো কী কী?',
      'অথবা, Network protocol-এর উপাদানগুলো কী কী?',
      'অথবা, Protocol-এর উপাদানগুলো কী কী?',
      'অথবা, Protocol-এর প্রধান উপাদানগুলো কী কী?',
    ],
    answerType: 'list',
    answerText: 'প্রটোকলের প্রধান উপাদানগুলো হলো—',
    answerPoints: [
      { title: '(ক) সিনট্যাক্স (Syntax)', text: 'ডাটার গঠন বা ফরম্যাট' },
      { title: '(খ) সিম্যানটিক (Semantics)', text: 'ডাটার প্রতিটি অংশের অর্থ' },
      { title: '(গ) টাইমিং (Timing)', text: 'কখন ও কত দ্রুত ডাটা পাঠানো হবে।' },
    ],
    easySummary:
      'যেকোনো প্রটোকলের ৩টি মূল স্তম্ভ আছে: কী ফরম্যাটে পাঠাবো (Syntax), তার অর্থ কী (Semantics) এবং কখন ও কত গতিতে পাঠাবো (Timing)।',
    keyLines: [
      'প্রধান উপাদান ৩টি: (ক) Syntax, (খ) Semantics, (গ) Timing',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৮',
    order: 5,
  },
  {
    bookQuestionNo: '১৬',
    category: 'small',
    questionText: 'পূর্ণনাম লেখ : ISDN, DNS, ISO, ASK.',
    alternativeQuestions: [],
    answerType: 'list',
    answerText: 'প্রদত্ত সংক্ষিপ্ত রূপগুলোর পূর্ণনাম নিম্নরূপ—',
    answerPoints: [
      { title: 'ISDN', text: 'Integrated Services Digital Network' },
      { title: 'DNS', text: 'Domain Name System' },
      { title: 'ISO', text: 'International Standard Organization' },
      { title: 'ASK', text: 'Amplitude Shift Key' },
    ],
    easySummary:
      'ওয়েবসাইটের নামকে IP-তে রূপান্তর করে DNS, ডিজিটাল টেলিফোন নেটওয়ার্ক ISDN, আন্তর্জাতিক মান সংস্থা ISO এবং সিগন্যাল মডুলেশন পদ্ধতি ASK।',
    keyLines: [
      'ISDN = Integrated Services Digital Network · DNS = Domain Name System',
      'ISO = International Standard Organization · ASK = Amplitude Shift Key',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৯',
    order: 6,
  },

  // ================= MEDIUM (সংক্ষিপ্ত - 6) =================
  {
    bookQuestionNo: '১',
    category: 'medium',
    questionText: 'TCP/IP Protocol-এর কয়টি লেয়ার এবং কী কী?',
    alternativeQuestions: ['অথবা, TCP/IP model-এর Layer-গুলোর নাম লেখ।'],
    answerType: 'list',
    answerText: 'TCP/IP Protocol-এর লেয়ার ৪টি, যথা—',
    answerPoints: [
      { title: '(i)', text: 'অ্যাপ্লিকেশন লেয়ার (Application Layer)' },
      { title: '(ii)', text: 'ট্রান্সপোর্ট লেয়ার (Transport Layer)' },
      { title: '(iii)', text: 'ইন্টারনেট লেয়ার (Internet Layer)' },
      { title: '(iv)', text: 'নেটওয়ার্ক অ্যাক্সেস লেয়ার (Network Access Layer)।' },
    ],
    easySummary:
      'OSI মডেলের ৭টি স্তরের বিপরীতে TCP/IP মডেলে ৪টি স্তর রয়েছে: Application, Transport, Internet এবং Network Access Layer।',
    keyLines: [
      'TCP/IP মডেলের লেয়ার ৪টি',
      'অ্যাপ্লিকেশন → ট্রান্সপোর্ট → ইন্টারনেট → নেটওয়ার্ক অ্যাক্সেস লেয়ার',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৭০',
    order: 7,
  },
  {
    bookQuestionNo: '২',
    category: 'medium',
    questionText: 'TCP/IP এর বর্ণনা দাও।',
    alternativeQuestions: [
      'অথবা, TCP/IP প্রটোকলের কাজ লেখ।',
      'অথবা, TCP/IP প্রটোকলের ফাংশন লেখ।',
      'অথবা, TCP/IP Protocol এর কাজ লেখ।',
      'অথবা, TCP/IP প্রটোকলের কাজ কী?',
      'অথবা, TCP/IP এর কাজ কী?',
    ],
    answerType: 'text',
    answerText:
      'Transmission Control Protocol/Internet Protocol-কে সংক্ষেপে TCP/IP বলে। TCP/IP সারাবিশ্বে ইন্টারনেটের জন্য ব্যবহৃত একটি আদর্শ প্রটোকল। এখানে TCP এবং IP দুটি প্রটোকল একসাথে কাজ করে। IP নেটওয়ার্ক বা ইন্টারনেটের সাথে যুক্ত কম্পিউটারের নাম বা ঠিকানা লজিক্যাল অ্যাড্রেস নির্দেশ করে এবং TCP সেই ঠিকানামতো তথ্য প্রেরণের ব্যবস্থা করে।',
    easySummary:
      'TCP/IP ইন্টারনেটের মূল প্রটোকল। এর মধ্যে IP প্রতিটি ডিভাইসের ঠিকানা (লজিক্যাল অ্যাড্রেস) চিনে রাখে, আর TCP সেই ঠিকানায় নির্ভুলভাবে ডাটা পৌঁছে দেওয়ার দায়িত্ব পালন করে।',
    keyLines: [
      'TCP/IP = Transmission Control Protocol / Internet Protocol',
      'IP কম্পিউটারের লজিক্যাল অ্যাড্রেস নির্দেশ করে',
      'TCP সেই ঠিকানামতো নির্ভুলভাবে তথ্য প্রেরণের ব্যবস্থা করে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৭০',
    order: 8,
  },
  {
    bookQuestionNo: '৩',
    category: 'medium',
    questionText: 'OSI এবং TCP/IP মডেলের সম্পর্ক দেখাও?',
    alternativeQuestions: [],
    answerType: 'table',
    answerText: 'OSI ও TCP/IP মডেলের লেয়ারগুলোর মধ্যে তুলনামূলক সম্পর্ক ও চিত্র নিচে দেখানো হলো—',
    answerTable: {
      headers: ['OSI মডেল (৭টি স্তর)', 'TCP/IP মডেল (৪টি স্তর)'],
      rows: [
        ['Application + Presentation + Session (স্তর ৭, ৬ ও ৫)', 'Application Layer (অ্যাপ্লিকেশন লেয়ার)'],
        ['Transport Layer (স্তর ৪)', 'Transport Layer (ট্রান্সপোর্ট লেয়ার)'],
        ['Network Layer (স্তর ৩)', 'Internet Layer (ইন্টারনেট লেয়ার)'],
        ['Data Link + Physical (স্তর ২ ও ১)', 'Network Access Layer (নেটওয়ার্ক অ্যাক্সেস লেয়ার)'],
      ],
    },
    diagramKey: 'osi-vs-tcpip',
    easySummary:
      'OSI মডেলের উপরের ৩টি স্তর (Application, Presentation, Session) মিলে TCP/IP-এর ১টি Application স্তর, মাঝের Transport ও Network একই থাকে, আর নিচের ২টি (Data Link ও Physical) মিলে Network Access স্তর গঠিত হয়।',
    keyLines: [
      'OSI-এর (Application + Presentation + Session) = TCP/IP-এর Application',
      'OSI-এর Transport = TCP/IP-এর Transport; OSI-এর Network = TCP/IP-এর Internet',
      'OSI-এর (Data Link + Physical) = TCP/IP-এর Network Access',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৭০',
    order: 9,
  },
  {
    bookQuestionNo: '৪',
    category: 'medium',
    questionText:
      'নিম্নোক্ত নেটওয়ার্কিং আইটেমগুলোর সম্প্রসারিত রূপ লেখ : CSMA, ICMP, FHSS, WEP, IGRP, GPRS and WDMA.',
    alternativeQuestions: [],
    answerType: 'list',
    answerText: 'প্রদত্ত নেটওয়ার্কিং আইটেমগুলোর পূর্ণরূপ নিম্নরূপ—',
    answerPoints: [
      { title: 'CSMA', text: 'Carrier Sense Multiple Access' },
      { title: 'ICMP', text: 'Internet Control Message Protocol' },
      { title: 'FHSS', text: 'Frequency Hopping Spread Spectrum' },
      { title: 'WEP', text: 'Wired Equivalent Privacy' },
      { title: 'IGRP', text: 'Interior Gateway Routing Protocol' },
      { title: 'GPRS', text: 'General Packet Radio Service' },
      { title: 'WDMA', text: 'Wavelength Division Multiple Access' },
    ],
    easySummary:
      'এগুলো পরীক্ষার জন্য গুরুত্বপূর্ণ ৭টি নেটওয়ার্কিং অ্যাব্রিভিয়েশন (DUET ও বোর্ড পরীক্ষায় এসেছে)।',
    keyLines: [
      'CSMA = Carrier Sense Multiple Access · ICMP = Internet Control Message Protocol',
      'WEP = Wired Equivalent Privacy · GPRS = General Packet Radio Service',
      'FHSS, IGRP, WDMA — প্রতিটি শব্দের বানান ভালোভাবে দেখে নেবে',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৭০',
    order: 10,
  },
  {
    bookQuestionNo: '৬',
    category: 'medium',
    questionText: 'পূর্ণরূপ লেখ : FTP, SMTP, TCP/IP, IPX/SPX, SMB, DLC.',
    alternativeQuestions: [],
    answerType: 'list',
    answerText: 'প্রদত্ত প্রটোকলগুলোর পূর্ণরূপ নিম্নরূপ—',
    answerPoints: [
      { title: 'FTP', text: 'File Transfer Protocol' },
      { title: 'SMTP', text: 'Simple Mail Transfer Protocol' },
      { title: 'TCP/IP', text: 'Transmission Control Protocol/Internet Protocol' },
      { title: 'IPX/SPX', text: 'Internetwork Packet Exchange/Sequenced Packet Exchange' },
      { title: 'SMB', text: 'Server Message Blocks' },
      { title: 'DLC', text: 'Data Link Control' },
    ],
    easySummary:
      'ফাইল আদান-প্রদানে FTP, ইমেইলে SMTP, ইন্টারনেটে TCP/IP, নোভেল নেটওয়ার্কে IPX/SPX, উইন্ডোজ ফাইল শেয়ারিংয়ে SMB এবং ডাটা লিংকে DLC ব্যবহৃত হয়।',
    keyLines: [
      'FTP, SMTP, TCP/IP সবচেয়ে কমন ৩টি পূর্ণরূপ',
      'IPX/SPX = Internetwork Packet Exchange/Sequenced Packet Exchange',
      'SMB = Server Message Blocks · DLC = Data Link Control',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৭১',
    order: 11,
  },
  {
    bookQuestionNo: '৮',
    category: 'medium',
    questionText: 'প্রটোকলের ফাংশনগুলো কী কী?',
    alternativeQuestions: [
      'অথবা, প্রটোকলের কাজ কী?',
      'অথবা, প্রটোকলের অংশগুলো লেখ।',
    ],
    answerType: 'list',
    answerText: 'নেটওয়ার্ক প্রটোকলের প্রধান ফাংশনগুলো নিম্নরূপ—',
    answerPoints: [
      { text: '(ক) সেগমেন্টেশন ও রিঅ্যাসেম্বলি (Segmentation and reassembly)' },
      { text: '(খ) এনক্যাপসুলেশন (Encapsulation)' },
      { text: '(গ) সংযোগ নিয়ন্ত্রণ (Connection control)' },
      { text: '(ঘ) আদেশ সরবরাহ (Ordered delivery)' },
      { text: '(ঙ) প্রবাহ নিয়ন্ত্রণ (Flow control)' },
      { text: '(চ) ত্রুটি নিয়ন্ত্রণ (Error control)' },
      { text: '(ছ) সিনক্রোনাইজেশন (Synchronization)' },
      { text: '(জ) অ্যাড্রেসিং (Addressing)' },
      { text: '(ঝ) মাল্টিপ্লেক্সিং (Multiplexing)' },
      { text: '(ঞ) ট্রান্সমিশন সার্ভিসেস (Transmission services)।' },
    ],
    easySummary:
      'ডাটাকে ছোট টুকরো করা, হেডার যোগ করা, ঠিকানা বসানো, গতি ও ত্রুটি সামলানো এবং ক্রমানুসারে গন্তব্যে পৌঁছে দেওয়াই প্রটোকলের ১০টি কাজ।',
    keyLines: [
      'সেগমেন্টেশন-রিঅ্যাসেম্বলি, এনক্যাপসুলেশন, সংযোগ নিয়ন্ত্রণ, অর্ডার্ড ডেলিভারি',
      'ফ্লো কন্ট্রোল, এরর কন্ট্রোল, সিনক্রোনাইজেশন, অ্যাড্রেসিং, মাল্টিপ্লেক্সিং ও ট্রান্সমিশন সার্ভিস',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৭১',
    order: 12,
  },

  // ================= LARGE (রচনামূলক - 4) =================
  {
    bookQuestionNo: '১',
    category: 'large',
    questionText: 'নেটওয়ার্ক প্রটোকলের নাম ও বৈশিষ্ট্যসমূহ লেখ।',
    alternativeQuestions: ['অথবা, বিভিন্ন প্রকার নেটওয়ার্ক প্রটোকলের নাম লেখ।'],
    answerType: 'structured',
    answerText:
      'কম্পিউটার নেটওয়ার্কে বিভিন্ন ধরনের কাজ (ওয়েব ব্রাউজিং, ফাইল ট্রান্সফার, ইমেইল, রাউটিং) সম্পন্ন করার জন্য ভিন্ন ভিন্ন প্রটোকল ব্যবহৃত হয়। নিচে প্রধান নেটওয়ার্ক প্রটোকলগুলোর নাম ও বৈশিষ্ট্যসমূহ দেওয়া হলো—',
    answerPoints: [
      {
        title: 'প্রধান নেটওয়ার্ক প্রটোকলসমূহের নাম',
        text: '• TCP/IP (Transmission Control Protocol / Internet Protocol)\n• HTTP ও HTTPS (ওয়েব ব্রাউজিং প্রটোকল)\n• FTP (File Transfer Protocol)\n• SMTP, POP3 ও IMAP (ই-মেইল প্রটোকল)\n• DNS (Domain Name System)\n• UDP (User Datagram Protocol)\n• IPX/SPX, NetBEUI ও HDLC।',
      },
      {
        title: 'নেটওয়ার্ক প্রটোকলের বৈশিষ্ট্যসমূহ',
        text: '১। দুটি এন্টিটি বা ডিভাইসের মধ্যে সঠিকভাবে যোগাযোগ স্থাপন করতে পারে।\n২। ডাটা স্ট্রিম বা প্যাকেটকে নিয়ম মেনে এক্সচেঞ্জ করাই এর প্রধান কাজ।\n৩। প্রটোকল সিস্টেম ও ইউজার লেভেলে বিভিন্ন ধরনের নিরাপত্তা (Security/Encryption) বিধান করে থাকে।\n৪। প্রটোকলের কার্যপদ্ধতি মূলত তিনটি প্রধান উপাদান— Syntax, Semantics ও Timing-এর মাধ্যমে সম্পন্ন হয়।\n৫। এটি ত্রুটিমুক্ত, ধারাবাহিক এবং নির্ধারিত গতিতে ডাটা আদান-প্রদান নিশ্চিত করে।',
      },
    ],
    easySummary:
      'প্রধান প্রটোকল হলো TCP/IP, HTTP, FTP, SMTP, DNS ও UDP। আর প্রটোকলের মূল বৈশিষ্ট্য হলো ডিভাইসগুলোর মধ্যে সংযোগ তৈরি করা, নিরাপত্তা দেওয়া এবং নির্দিষ্ট ফরম্যাট ও সময়ে ডাটা বিনিময় করা।',
    keyLines: [
      'প্রধান প্রটোকল: TCP/IP, HTTP/HTTPS, FTP, SMTP, DNS, UDP',
      'বৈশিষ্ট্য: যোগাযোগ স্থাপন, ডাটা এক্সচেঞ্জ, সিস্টেম/ইউজার নিরাপত্তা, এবং Syntax-Semantics-Timing মেনে কাজ করা',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৪.৩ (পৃষ্ঠা ৭২)',
    order: 13,
  },
  {
    bookQuestionNo: '২',
    category: 'large',
    questionText: 'টিসিপি/আইপি প্রটোকল আর্কিটেকচারের বর্ণনা দাও।',
    alternativeQuestions: ['অথবা, TCP/IP প্রটোকলের বর্ণনা দাও।'],
    answerType: 'structured',
    answerText:
      'TCP/IP (Transmission Control Protocol / Internet Protocol) হলো ইন্টারনেট এবং আধুনিক কম্পিউটার নেটওয়ার্কের ভিত্তি। এটি ৪টি স্তরের (Layer) সমন্বয়ে গঠিত একটি ব্যবহারিক প্রটোকল সুইট। নিচে এর আর্কিটেকচারের প্রতিটি স্তরের বর্ণনা দেওয়া হলো—',
    answerPoints: [
      {
        title: '১। অ্যাপ্লিকেশন লেয়ার (Application Layer · ৪র্থ স্তর)',
        text: 'এটি ব্যবহারকারীর সবচেয়ে কাছের স্তর (OSI-এর Session, Presentation ও Application-এর সমতুল্য)। এখানে ওয়েব, ইমেইল ও ফাইল স্থানান্তরের মতো অ্যাপ্লিকেশন প্রটোকল কাজ করে। প্রধান প্রটোকল: HTTP, HTTPS, FTP, SMTP, DNS, Telnet।',
      },
      {
        title: '২। ট্রান্সপোর্ট লেয়ার (Transport Layer · ৩য় স্তর)',
        text: 'এক হোস্টের অ্যাপ্লিকেশন থেকে অন্য হোস্টের অ্যাপ্লিকেশনে (End-to-End) নির্ভরযোগ্যভাবে ডাটা পৌঁছানো এ স্তরের কাজ। এখানে দুটি প্রটোকল কাজ করে— (ক) TCP (Connection-oriented, নির্ভুল ডেলিভারি নিশ্চিত করে) এবং (খ) UDP (Connectionless, দ্রুত ডেলিভারি দেয়)।',
      },
      {
        title: '৩। ইন্টারনেট লেয়ার (Internet Layer · ২য় স্তর)',
        text: 'এ স্তর লজিক্যাল অ্যাড্রেস (IP Address) ব্যবহার করে ডাটা প্যাকেটকে এক নেটওয়ার্ক থেকে অন্য নেটওয়ার্কে পাঠানোর পথ (Routing) নির্ধারণ করে। প্রধান প্রটোকল: IP (IPv4/IPv6), ICMP, ARP, IGMP।',
      },
      {
        title: '৪। নেটওয়ার্ক অ্যাক্সেস লেয়ার (Network Access Layer · ১ম স্তর)',
        text: 'এটি সর্বনিম্ন স্তর (OSI-এর Physical ও Data Link-এর সমতুল্য)। এটি ফিজিক্যাল মাধ্যম (ক্যাবল বা ওয়্যারলেস) দিয়ে MAC অ্যাড্রেস ব্যবহার করে ফ্রেম ও বিট আকারে ডাটা পাঠায়। উদাহরণ: Ethernet, Wi-Fi, PPP।',
      },
    ],
    visualKey: 'tcpip-lab',
    easySummary:
      'TCP/IP আর্কিটেকচারের ৪টি তলা আছে: সবার উপরে Application (HTTP/FTP/SMTP), তার নিচে Transport (TCP/UDP), তার নিচে Internet (IP/ICMP), আর সবার নিচে Network Access (Ethernet/Wi-Fi)।',
    keyLines: [
      '৪ স্তরের ব্যবহারিক মডেল: Application → Transport → Internet → Network Access',
      'Application-এ HTTP/FTP/SMTP/DNS; Transport-এ TCP/UDP; Internet-এ IP/ICMP',
      'পরীক্ষায় ৪ স্তরের ব্লক ডায়াগ্রামসহ OSI-এর সাথে সম্পর্ক এঁকে দেবে',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৪.৬ (পৃষ্ঠা ৭২)',
    order: 14,
  },
  {
    bookQuestionNo: '৩',
    category: 'large',
    questionText: 'টিসিপি/আইপির উপাদানসমূহের বর্ণনা দাও।',
    alternativeQuestions: ['অথবা, TCP/IP-এর উপাদানগুলো বর্ণনা দাও।'],
    answerType: 'structured',
    answerText:
      'TCP/IP প্রটোকল সুইটের চারটি স্তরে অসংখ্য প্রটোকল ও উপাদান একসাথে কাজ করে। এর প্রধান উপাদানসমূহের বর্ণনা নিচে দেওয়া হলো—',
    answerPoints: [
      {
        title: '১। TCP (Transmission Control Protocol)',
        text: 'এটি ট্রান্সপোর্ট লেয়ারের একটি Connection-oriented প্রটোকল। এটি বড় ডাটাকে সেগমেন্টে ভাগ করে, প্রাপকের কাছে প্রতিটি সেগমেন্ট সঠিকভাবে পৌঁছেছে কি না তা নিশ্চিত করে (Acknowledgement) এবং হারিয়ে গেলে পুনরায় পাঠায়।',
      },
      {
        title: '২। UDP (User Datagram Protocol)',
        text: 'এটি একটি Connectionless ও দ্রুতগতির ট্রান্সপোর্ট প্রটোকল। অডিও-ভিডিও স্ট্রিমিং ও অনলাইন গেমিংয়ের মতো কাজে যেখানে গতির গুরুত্ব বেশি সেখানে UDP ব্যবহৃত হয়।',
      },
      {
        title: '৩। IP (Internet Protocol)',
        text: 'এটি ইন্টারনেট লেয়ারের মূল প্রটোকল, যা প্রতিটি কম্পিউটার বা ডিভাইসকে একটি অদ্বিতীয় লজিক্যাল ঠিকানা (IP Address) দেয় এবং রাউটারের মাধ্যমে প্যাকেটকে গন্তব্যে পৌঁছে দেয়।',
      },
      {
        title: '৪। ICMP ও ARP',
        text: 'ICMP (Internet Control Message Protocol) নেটওয়ার্কের ত্রুটি বার্তা ও Ping পরীক্ষা পরিচালনা করে। আর ARP (Address Resolution Protocol) IP অ্যাড্রেস থেকে ফিজিক্যাল MAC অ্যাড্রেস খুঁজে বের করে।',
      },
      {
        title: '৫। অ্যাপ্লিকেশন লেয়ার উপাদান (HTTP, FTP, SMTP, DNS)',
        text: 'HTTP ওয়েব পেজ প্রদর্শন করে, FTP ফাইল আপলোড/ডাউনলোড করে, SMTP ইমেইল পাঠায় এবং DNS ডোমেইন নামকে (যেমন google.com) IP অ্যাড্রেসে রূপান্তর করে।',
      },
    ],
    visualKey: 'tcpip-lab',
    easySummary:
      'TCP/IP-এর মূল উপাদানগুলো হলো: নির্ভুল ডেলিভারির জন্য TCP, দ্রুত স্ট্রিমিংয়ের জন্য UDP, ঠিকানা ও রাউটিংয়ের জন্য IP, ত্রুটি পরীক্ষা ও Ping-এর জন্য ICMP, MAC খোঁজার জন্য ARP এবং অ্যাপ সেবার জন্য HTTP/FTP/SMTP/DNS।',
    keyLines: [
      'TCP (Connection-oriented, নির্ভুল) ও UDP (Connectionless, দ্রুত)',
      'IP (লজিক্যাল ঠিকানা ও রাউটিং), ICMP (Error ও Ping), ARP (IP→MAC)',
      'HTTP (ওয়েব), FTP (ফাইল), SMTP (মেইল), DNS (ডোমেইন→IP)',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৪.৬ (পৃষ্ঠা ৭২)',
    order: 15,
  },
  {
    bookQuestionNo: '৪',
    category: 'large',
    questionText: 'নেটওয়ার্ক প্রটোকলের কার্যাবলি লেখ।',
    alternativeQuestions: [
      'অথবা, প্রটোকলের ফাংশনগুলোর সংক্ষিপ্ত বর্ণনা কর।',
      'অথবা, নেটওয়ার্ক প্রটোকল ফাংশনগুলো ব্যাখ্যা কর।',
      'অথবা, নেটওয়ার্ক প্রটোকল কী? এর কাজগুলো বর্ণনা কর।',
      'অথবা, Network protocol-এর Key element-গুলো বর্ণনা কর।',
      'অথবা, নেটওয়ার্ক প্রটোকলের মৌলিক কার্যাবলি বর্ণনা কর।',
    ],
    answerType: 'structured',
    answerText:
      'উৎস থেকে গন্তব্যে নিরাপদ, নির্ভুল ও সুশৃঙ্খলভাবে ডাটা পৌঁছানোর জন্য নেটওয়ার্ক প্রটোকল গুরুত্বপূর্ণ কিছু কার্যাবলি বা ফাংশন সম্পন্ন করে। নিচে প্রধান কার্যাবলি বর্ণনা করা হলো—',
    answerPoints: [
      {
        title: '১। সেগমেন্টেশন ও রিঅ্যাসেম্বলি (Segmentation & Reassembly)',
        text: 'বড় ডাটাকে নেটওয়ার্কের উপযোগী ছোট ছোট ব্লক বা প্যাকেটে ভাগ করাকে সেগমেন্টেশন বলে এবং গন্তব্যে পৌঁছে সেগুলোকে পুনরায় একত্র করে মূল ডাটা তৈরি করাকে রিঅ্যাসেম্বলি বলে।',
      },
      {
        title: '২। এনক্যাপসুলেশন (Encapsulation)',
        text: 'প্রতিটি ডাটা ব্লকের সাথে ঠিকানা, ত্রুটি-নিয়ন্ত্রণ কোড ও কন্ট্রোল ইনফরমেশন (Header ও Trailer) যুক্ত করে প্যাকেট বা ফ্রেম তৈরি করাকে এনক্যাপসুলেশন বলে।',
      },
      {
        title: '৩। সংযোগ নিয়ন্ত্রণ ও ক্রমানুসারে সরবরাহ (Connection Control & Ordered Delivery)',
        text: 'প্রেরক ও গ্রাহকের মধ্যে সংযোগ তৈরি, বজায় রাখা ও সমাপ্ত করা এবং প্যাকেটগুলো যেন সঠিক ক্রম (Sequence) অনুযায়ী পৌঁছে তা নিশ্চিত করা।',
      },
      {
        title: '৪। প্রবাহ নিয়ন্ত্রণ (Flow Control)',
        text: 'প্রেরকের ডাটা পাঠানোর গতি এবং গ্রাহকের গ্রহণ করার গতির মধ্যে সামঞ্জস্য বজায় রাখা, যাতে দ্রুতগতির প্রেরকের কারণে ধীরগতির গ্রাহকের ডাটা হারিয়ে না যায়।',
      },
      {
        title: '৫। ত্রুটি নিয়ন্ত্রণ (Error Control)',
        text: 'ডাটা পাঠানোর সময় রাস্তায় কোনো বিট নষ্ট বা হারিয়ে গেলে তা শনাক্ত (Detection) করে পুনরায় প্রেরণের মাধ্যমে সংশোধন (Correction) করা।',
      },
      {
        title: '৬। অ্যাড্রেসিং, সিনক্রোনাইজেশন ও মাল্টিপ্লেক্সিং',
        text: 'প্রাপকের সঠিক ঠিকানা (IP/MAC) যুক্ত করা, প্রেরক-গ্রাহকের টাইমিং মিলিয়ে নেওয়া (Synchronization) এবং একটি একক চ্যানেলের মধ্য দিয়ে একাধিক সিগন্যাল একসাথে পাঠানো (Multiplexing)।',
      },
    ],
    easySummary:
      'প্রটোকলের মূল কাজ হলো: বড় ডাটাকে ছোট টুকরো করা (Segmentation), হেডার মোড়ানো (Encapsulation), ঠিকানা বসানো (Addressing), গতি সামলানো (Flow Control), ভুল ধরা (Error Control) এবং সঠিক সিরিয়ালে গন্তব্যে পৌঁছে দেওয়া।',
    keyLines: [
      'সেগমেন্টেশন ও রিঅ্যাসেম্বলি + এনক্যাপসুলেশন',
      'ফ্লো কন্ট্রোল (গতির সামঞ্জস্য) ও এরর কন্ট্রোল (ভুল সংশোধন)',
      'অ্যাড্রেসিং, অর্ডার্ড ডেলিভারি, সিনক্রোনাইজেশন ও মাল্টিপ্লেক্সিং',
    ],
    isImportant: true,
    pageRef: 'অনুচ্ছেদ ৪.৪ (পৃষ্ঠা ৭২)',
    order: 16,
  },
];
