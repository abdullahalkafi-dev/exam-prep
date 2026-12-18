import mongoose from 'mongoose';
import { config } from '../app/config/index.js';
import { Chapter } from '../app/modules/chapter/chapter.model.js';
import { Note } from '../app/modules/note/note.model.js';
import { Question } from '../app/modules/question/question.model.js';
import { Semester } from '../app/modules/semester/semester.model.js';
import { Subject } from '../app/modules/subject/subject.model.js';
import { User } from '../app/modules/user/user.model.js';
import { dbmsCh1Questions } from './data/dbms-ch1.js';
import { dbmsCh2Questions } from './data/dbms-ch2.js';
import { dbmsCh3Questions } from './data/dbms-ch3.js';
import { dbmsCh4Questions } from './data/dbms-ch4.js';
import { dbmsCh5Questions } from './data/dbms-ch5.js';
import { imCh1Questions } from './data/industrial-ch1.js';
import { imCh2Questions } from './data/industrial-ch2.js';
import { imCh3Questions } from './data/industrial-ch3.js';
import { imCh4Questions } from './data/industrial-ch4.js';
import { imCh5Questions } from './data/industrial-ch5.js';
import { imCh6Questions } from './data/industrial-ch6.js';
import { imCh7Questions } from './data/industrial-ch7.js';
import { imCh8Questions } from './data/industrial-ch8.js';
import { imCh9Questions } from './data/industrial-ch9.js';
import { imCh10Questions } from './data/industrial-ch10.js';
import { survCh1Questions } from './data/surveillance-ch1.js';
import { survCh2Questions } from './data/surveillance-ch2.js';
import { survCh3Questions } from './data/surveillance-ch3.js';
import { survCh4Questions } from './data/surveillance-ch4.js';
import { survCh5Questions } from './data/surveillance-ch5.js';
import { mktCh1Questions } from './data/marketing-ch1.js';
import { mktCh2Questions } from './data/marketing-ch2.js';
import { mktCh3Questions } from './data/marketing-ch3.js';
import { mktCh4Questions } from './data/marketing-ch4.js';
import { mktCh5Questions } from './data/marketing-ch5.js';
import { mktCh6Questions } from './data/marketing-ch6.js';
import { mcCh1Questions } from './data/microcontroller-ch1.js';
import { mcCh2Questions } from './data/microcontroller-ch2.js';
import { mcCh3Questions } from './data/microcontroller-ch3.js';
import { mcCh4Questions } from './data/microcontroller-ch4.js';
import { mcCh5Questions } from './data/microcontroller-ch5.js';
import { ch1Questions, SeedQuestionItem } from './data/networking-ch1.js';
import { iotCh1Questions } from './data/sensor-ch1.js';
import { iotCh2Questions } from './data/sensor-ch2.js';
import { iotCh3Questions } from './data/sensor-ch3.js';
import { iotCh4Questions } from './data/sensor-ch4.js';
import { iotCh5Questions } from './data/sensor-ch5.js';
import { ch2Questions } from './data/networking-ch2.js';
import { ch3Questions } from './data/networking-ch3.js';
import { ch4Questions } from './data/networking-ch4.js';
import { ch5Questions } from './data/networking-ch5.js';

const subjectsSeed = [
  {
    code: '28562',
    name: 'কম্পিউটার নেটওয়ার্কিং',
    englishName: 'Computer Networking',
    slug: 'computer-networking',
    teacher: 'M A A Wadut Chowdhury',
    theoryCredits: 4,
    practicalCredits: 2,
    description:
      'অধ্যায় ১–৫: নেটওয়ার্কের ভিত্তি, টপোলজি, ওএসআই মডেল, প্রটোকল ও ফিজিক্যাল/ডাটা লিংক লেয়ার।',
    hasContent: true,
    order: 1,
  },
  {
    code: '28561',
    name: 'ডাটাবেজ ম্যানেজমেন্ট সিস্টেম',
    englishName: 'Database Management System',
    slug: 'database-management-system',
    teacher: 'Jobayer Ahmed (JA)',
    theoryCredits: 3,
    practicalCredits: 2,
    description:
      'অধ্যায় ১–৫: ডাটাবেস প্রাথমিক ধারণা, ভাষা ও DBA, ডাটা মডেল ও E-R ডায়াগ্রাম, রিলেশনাল অ্যালজেবরা এবং SQL।',
    hasContent: true,
    order: 2,
  },
  {
    code: '28564',
    name: 'মাইক্রোকন্ট্রোলার',
    englishName: 'Microcontroller',
    slug: 'microcontroller',
    teacher: 'Sherjunul Islam (SI)',
    theoryCredits: 3,
    practicalCredits: 2,
    description:
      'অধ্যায় ১–৫: মাইক্রোকন্ট্রোলার পরিচিতি, PIC সিরিজ ও Watchdog Timer, এমবেডেড ডেভেলপমেন্ট টুলস, টাইমার/কাউন্টার এবং ইন্টারাপ্ট।',
    hasContent: true,
    order: 3,
  },
  {
    code: '28563',
    name: 'সেন্সর ও আইওটি সিস্টেম',
    englishName: 'Sensor & IoT System',
    slug: 'sensor-and-iot-system',
    teacher: 'Mohosina Akter Biva (MAB)',
    theoryCredits: 4,
    practicalCredits: 2,
    description:
      'অধ্যায় ১–৫: IoT ও IoT আর্কিটেকচার, IoT ডিভাইস ও সেন্সর, রাস্পবেরি পাই ও আরডুইনো, ম্যানুফ্যাকচারিং-এ IIoT এবং কৃষিক্ষেত্রে IoT।',
    hasContent: true,
    order: 4,
  },
  {
    code: '28565',
    name: 'সার্ভেইল্যান্স সিকিউরিটি',
    englishName: 'Surveillance Security',
    slug: 'surveillance-security',
    teacher: 'Adrita Sarker (AS)',
    theoryCredits: 2,
    practicalCredits: 2,
    description: 'সিসিটিভি, অ্যাক্সেস কন্ট্রোল এবং আধুনিক নিরাপত্তা ব্যবস্থা।',
    hasContent: true,
    order: 5,
  },
  {
    code: '28566',
    name: 'ওয়েব ডেভেলপমেন্ট প্রজেক্ট',
    englishName: 'Web Development Project',
    slug: 'web-development-project',
    teacher: 'Mohosina Akter Biva (MAB)',
    theoryCredits: 0,
    practicalCredits: 4,
    description: 'প্র্যাকটিক্যাল-ভিত্তিক ফুল-স্ট্যাক ওয়েব প্রজেক্ট ও ডকুমেন্টেশন।',
    hasContent: false,
    order: 6,
  },
  {
    code: '25851',
    name: 'প্রিন্সিপাল অব মার্কেটিং',
    englishName: 'Principle of Marketing',
    slug: 'principle-of-marketing',
    teacher: 'Sudesna Saha (SS)',
    theoryCredits: 2,
    practicalCredits: 0,
    description: 'মার্কেটিংয়ের মৌলিক নীতিমালা, বাজার বিশ্লেষণ ও কৌশল।',
    hasContent: true,
    order: 7,
  },
  {
    code: '25852',
    name: 'ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট',
    englishName: 'Industrial Management',
    slug: 'industrial-management',
    teacher: 'Sudesna Saha (SS)',
    theoryCredits: 2,
    practicalCredits: 0,
    description:
      'অধ্যায় ১–১০: সংগঠন, ব্যবস্থাপনা, উৎপাদন ও উৎপাদনশীলতা, পরিকল্পনা, সাপ্লাই চেইন, HRM, নেতৃত্ব ও প্রেষণা, কর্ম বণ্টন এবং সিদ্ধান্ত গ্রহণ।',
    hasContent: true,
    order: 8,
  },
];

interface ChapterSeedItem {
  chapterNumber: number;
  title: string;
  englishTitle: string;
  summary: string;
  visualKey?: string;
  audioUrl?: string;
  videoUrl?: string;
  mediaNote?: string;
  questions: SeedQuestionItem[];
}

const networkingChaptersSeed: ChapterSeedItem[] = [
  {
    chapterNumber: 1,
    title: 'কম্পিউটার নেটওয়ার্ক',
    englishTitle: 'Computer Network Fundamentals',
    summary:
      'কম্পিউটার নেটওয়ার্কের সংজ্ঞা, মৌলিক উপাদান, পিয়ার-টু-পিয়ার বনাম ক্লায়েন্ট-সার্ভার এবং LAN, MAN ও WAN-এর তুলনা।',
    visualKey: 'lan-man-wan',
    audioUrl: '/uploads/media/networking/audio/chapter_1.m4a',
    videoUrl: '/uploads/media/networking/video/chapter_1.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: ch1Questions,
  },
  {
    chapterNumber: 2,
    title: 'নেটওয়ার্ক টপোলজি',
    englishTitle: 'Network Topology',
    summary:
      'ফিজিক্যাল ও লজিক্যাল টপোলজি, বাস-স্টার-রিং-মেশ-ট্রি-হাইব্রিড টপোলজি, টোকেন, পয়েন্ট-টু-পয়েন্ট বনাম মাল্টিপয়েন্ট এবং টপোলজি নির্বাচনের বিষয়সমূহ।',
    visualKey: 'topology-lab',
    audioUrl: '/uploads/media/networking/audio/chapter_2.m4a',
    videoUrl: '/uploads/media/networking/video/chapter_2.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: ch2Questions,
  },
  {
    chapterNumber: 3,
    title: 'ওএসআই (OSI) মডেল',
    englishTitle: 'The OSI Reference Model',
    summary:
      'আন্তর্জাতিক স্ট্যান্ডার্ড সংস্থাসমূহ (ISO, IEEE, IETF), DoD মডেল, OSI বনাম DoD তুলনা এবং OSI-এর ৭টি স্তরের পূর্ণাঙ্গ কার্যাবলি।',
    visualKey: 'osi-lab',
    audioUrl: '/uploads/media/networking/audio/chapter_3.m4a',
    videoUrl: '/uploads/media/networking/video/chapter_3.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: ch3Questions,
  },
  {
    chapterNumber: 4,
    title: 'কমিউনিকেশন এবং নেটওয়ার্ক প্রটোকল',
    englishTitle: 'Communication & Network Protocols',
    summary:
      'প্রটোকলের সংজ্ঞা, Syntax-Semantics-Timing, প্রটোকলের ১০টি ফাংশন, TCP/IP ৪-স্তরের আর্কিটেকচার এবং OSI বনাম TCP/IP সম্পর্ক।',
    visualKey: 'tcpip-lab',
    audioUrl: '/uploads/media/networking/audio/chapter_4.m4a',
    videoUrl: '/uploads/media/networking/video/chapter_4.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: ch4Questions,
  },
  {
    chapterNumber: 5,
    title: 'ফিজিক্যাল লেয়ার এবং ডাটা লিংক লেয়ার',
    englishTitle: 'Physical Layer & Data Link Layer',
    summary:
      'ফিজিক্যাল লেয়ারের অপারেশন, ডাটা লিংক লেয়ারের অবস্থান, Frame ও Flow Control, LLC ও MAC সাব-লেয়ার, ATM মডেল এবং Ethernet (10Base5/2/T/FL)।',
    visualKey: 'physical-datalink-lab',
    audioUrl: '/uploads/media/networking/audio/chapter_5.m4a',
    videoUrl: '/uploads/media/networking/video/chapter_5.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: ch5Questions,
  },
];

const dbmsChaptersSeed: ChapterSeedItem[] = [
  {
    chapterNumber: 1,
    title: 'ডাটাবেস সিস্টেমের প্রাথমিক ধারণা',
    englishTitle: 'Introduction to Database System',
    summary:
      'ডাটাবেস, DBMS, স্কিমা ও অ্যাবস্ট্রাকশন, কনভেনশনাল ফাইল প্রসেসিং সিস্টেমের অসুবিধা ও DBMS-এর সাথে পার্থক্য এবং প্রয়োগক্ষেত্র।',
    visualKey: 'dbms-abstraction-lab',
    audioUrl: '/uploads/media/dbms/audio/chapter_1.m4a',
    videoUrl: '/uploads/media/dbms/video/chapter_1.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: dbmsCh1Questions,
  },
  {
    chapterNumber: 2,
    title: 'ডাটাবেসের ভাষা, ব্যবহারকারী, ম্যানেজার ও অ্যাডমিনিস্ট্রেটর',
    englishTitle: 'Database Languages, Users, Manager & DBA',
    summary:
      'DDL ও DML-এর পার্থক্য ও অপারেশন, ডাটা ডিকশনারি, ডাটাবেস অ্যাডমিনিস্ট্রেটর (DBA)-এর কার্যাবলি এবং DBMS-এর ফাংশনাল কম্পোনেন্টস।',
    visualKey: 'dbms-language-arch-lab',
    audioUrl: '/uploads/media/dbms/audio/chapter_2.m4a',
    videoUrl: '/uploads/media/dbms/video/chapter_2.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: dbmsCh2Questions,
  },
  {
    chapterNumber: 3,
    title: 'ডাটা মডেল ও ই-আর (E-R) ডায়াগ্রাম',
    englishTitle: 'Data Models & E-R Diagram',
    summary:
      'প্রাইমারি ও ফরেন কী, এনটিটি ও অ্যাট্রিবিউট, স্ট্রং বনাম উইক এনটিটি, E-R সিম্বল, ম্যাপিং কার্ডিনালিটি এবং E-R থেকে টেবিল রূপান্তর।',
    visualKey: 'er-cardinality-lab',
    audioUrl: '/uploads/media/dbms/audio/chapter_3.m4a',
    videoUrl: '/uploads/media/dbms/video/chapter_3.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: dbmsCh3Questions,
  },
  {
    chapterNumber: 4,
    title: 'রিলেশনাল ডাটাবেস কুয়েরি ল্যাংগুয়েজ',
    englishTitle: 'Relational Database Query Languages',
    summary:
      'রিলেশনাল ডাটা মডেল, রিলেশনাল অ্যালজেবরার ইউনারি ও বাইনারি অপারেশন (Select, Project, Union, Difference, Product, Rename) এবং SQL-QBE-Datalog।',
    visualKey: 'relational-algebra-lab',
    questions: dbmsCh4Questions,
  },
  {
    chapterNumber: 5,
    title: 'SQL এবং PL/SQL',
    englishTitle: 'Structured Query Language (SQL & PL/SQL)',
    summary:
      'SQL-এর ক্লজ (SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY), অ্যাগ্রিগেট ফাংশন (COUNT, SUM, AVG, MIN, MAX), Set অপারেশন এবং DDL/DML কমান্ড।',
    visualKey: 'sql-playground-lab',
    questions: dbmsCh5Questions,
  },
];

const microcontrollerChaptersSeed: ChapterSeedItem[] = [
  {
    chapterNumber: 1,
    title: 'মাইক্রোকন্ট্রোলার পরিচিতি',
    englishTitle: 'Introduction to Microcontroller',
    summary:
      'Embedded System ও Microcontroller-এর ধারণা, ব্যবহার, CISC বনাম RISC, Microprocessor বনাম Microcontroller পার্থক্য, শ্রেণিবিভাগ এবং ব্লক ডায়াগ্রাম।',
    visualKey: 'mc-basics-lab',
    audioUrl: '/uploads/media/microcontroller/audio/chapter_1.m4a',
    videoUrl: '/uploads/media/microcontroller/video/chapter_1.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: mcCh1Questions,
  },
  {
    chapterNumber: 2,
    title: 'PIC সিরিজ মাইক্রোকন্ট্রোলার',
    englishTitle: 'PIC Series Microcontroller',
    summary:
      'PIC মাইক্রোকন্ট্রোলারের পরিচিতি ও প্রকারভেদ, PWRT ও OST, PIC16F877A পিন ডায়াগ্রাম, বিভিন্ন ইন্টারাপ্ট সোর্স এবং Watchdog Timer অপারেশন।',
    visualKey: 'pic-mcu-lab',
    audioUrl: '/uploads/media/microcontroller/audio/chapter_2.m4a',
    videoUrl: '/uploads/media/microcontroller/video/chapter_2.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: mcCh2Questions,
  },
  {
    chapterNumber: 3,
    title: 'এমবেডেড সিস্টেম ডেভেলপমেন্ট ও টুলস',
    englishTitle: 'Embedded System Development & Tools',
    summary:
      'ESDLC-এর ৭ ধাপ, সফটওয়্যার ও হার্ডওয়্যার ডেভেলপমেন্ট টুলস (IDE, Linker, Emulator) এবং এমবেডেড সফটওয়্যার বিল্ড প্রক্রিয়া।',
    visualKey: 'embedded-lifecycle-lab',
    audioUrl: '/uploads/media/microcontroller/audio/chapter_3.m4a',
    videoUrl: '/uploads/media/microcontroller/video/chapter_3.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: mcCh3Questions,
  },
  {
    chapterNumber: 4,
    title: 'টাইমার/কাউন্টার প্রোগ্রামিং',
    englishTitle: 'Timer / Counter Programming',
    summary:
      'মাইক্রোকন্ট্রোলারে টাইমার ও কাউন্টারের কাজ, টাইমারের ব্লক ডায়াগ্রাম ও মূল উপাদান, PIC16F877A-এর Timer0/1/2 এবং Timer0 ব্যবহার করে ১ সেকেন্ড ডিলে প্রোগ্রাম।',
    visualKey: 'timer-counter-lab',
    audioUrl: '/uploads/media/microcontroller/audio/chapter_4.m4a',
    videoUrl: '/uploads/media/microcontroller/video/chapter_4.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: mcCh4Questions,
  },
  {
    chapterNumber: 5,
    title: 'মাইক্রোকন্ট্রোলার ইন্টারাপ্ট',
    englishTitle: 'Microcontroller Interrupts',
    summary:
      'ইন্টারাপ্ট ও ISR-এর সংজ্ঞা, ইন্টারাপ্ট প্রায়োরিটি, ইন্টারাপ্ট Enable ও Disable করার প্রক্রিয়া (AVR/ARM উদাহরণসহ) এবং ইন্টারাপ্ট সম্পাদনের ৯টি ধাপ।',
    visualKey: 'interrupt-isr-lab',
    audioUrl: '/uploads/media/microcontroller/audio/chapter_5.m4a',
    videoUrl: '/uploads/media/microcontroller/video/chapter_5.mp4',
    mediaNote: 'বইয়ের অতিরিক্ত কনটেক্সটসহ',
    questions: mcCh5Questions,
  },
];

const industrialChaptersSeed: ChapterSeedItem[] = [
  {
    chapterNumber: 1,
    title: 'সংগঠনের মৌলিক বিষয়',
    englishTitle: 'Fundamentals of Organization',
    summary:
      'সংগঠন কাঠামো, সংগঠন চার্ট, সরলরৈখিক বনাম সরলরৈখিক ও উপদেষ্টা সংগঠন, কার্যভিত্তিক সংগঠন, কর্তৃত্ব-দায়িত্বের সমতা এবং তত্ত্বাবধান পরিসর।',
    visualKey: 'im-org-lab',
    questions: imCh1Questions,
  },
  {
    chapterNumber: 2,
    title: 'ব্যবস্থাপনার মৌলিক বিষয়',
    englishTitle: 'Fundamentals of Management',
    summary:
      'শিল্প ব্যবস্থাপনা, 6M উপাদান, POSDCORB, হেনরি ফেয়লের ১৪ নীতি, ব্যবস্থাপনার ৩টি স্তর এবং প্রশাসন-ব্যবস্থাপনা-সংগঠনের সম্পর্ক।',
    visualKey: 'im-mgmt-lab',
    questions: imCh2Questions,
  },
  {
    chapterNumber: 3,
    title: 'উৎপাদন ব্যবস্থাপনা',
    englishTitle: 'Production Management',
    summary:
      'উৎপাদন ব্যবস্থাপনার কার্যাবলি, মান নিয়ন্ত্রণ (QC), মোট মান ব্যবস্থাপনা (TQM), পূর্বাভাস, মজুদ নিয়ন্ত্রণ এবং বিপণন মিশ্রণের 4P।',
    visualKey: 'im-production-lab',
    questions: imCh3Questions,
  },
  {
    chapterNumber: 4,
    title: 'উৎপাদনশীলতার উন্নয়ন',
    englishTitle: 'Productivity Improvement',
    summary:
      'উৎপাদন ও উৎপাদনশীলতার পার্থক্য, Output/Input সূত্র, লিন ম্যানুফ্যাকচারিং (৭ অপচয়), কাইজেন নীতি, কানবান ও জাস্ট-ইন-টাইম (JIT)।',
    visualKey: 'im-productivity-lab',
    questions: imCh4Questions,
  },
  {
    chapterNumber: 5,
    title: 'পরিকল্পনা',
    englishTitle: 'Planning',
    summary:
      'স্থায়ী ও একার্থক পরিকল্পনা, স্বল্প-মধ্য-দীর্ঘমেয়াদি পরিকল্পনা, বাজেট, পরিকল্পনা প্রণয়নের ধাপ, উত্তম পরিকল্পনার বৈশিষ্ট্য এবং SMART লক্ষ্য।',
    visualKey: 'im-planning-lab',
    questions: imCh5Questions,
  },
  {
    chapterNumber: 6,
    title: 'সাপ্লাই চেইন ব্যবস্থাপনা',
    englishTitle: 'Supply Chain Management (SCM)',
    summary:
      'সাপ্লাই চেইন ও লজিস্টিক-এর ধারণা, সাপ্লাই চেইন ব্যবস্থাপনার ৫টি মূল উপাদান (Plan-Source-Make-Deliver-Return) এবং এর গুরুত্ব ও সুবিধা।',
    visualKey: 'im-supply-chain-lab',
    questions: imCh6Questions,
  },
  {
    chapterNumber: 7,
    title: 'মানব সম্পদ ব্যবস্থাপনা ও উন্নয়ন',
    englishTitle: 'Human Resource Management & Development',
    summary:
      'HRM ও HRD-এর কার্যাবলি, কর্মী সংগ্রহ ও নির্বাচনের ৮টি ধাপ, শ্রম ঘূর্ণায়মানতা, পদোন্নতি এবং কাজকালীন ও কাজের বাইরের প্রশিক্ষণ পদ্ধতি।',
    visualKey: 'im-hrm-lab',
    questions: imCh7Questions,
  },
  {
    chapterNumber: 8,
    title: 'কর্মী দলগত নেতৃত্ব ও প্রেষণা',
    englishTitle: 'Team Leadership & Motivation',
    summary:
      'আদর্শ নেতার গুণাবলি, নেতৃত্বের প্রকারভেদ, আর্থিক ও অনার্থিক প্রেষণা, মনোবল, মাসলোর চাহিদা সোপান, হার্জবার্গের দ্বি-উপাদান ও ম্যাকগ্রেগরের X-Y তত্ত্ব।',
    visualKey: 'im-motivation-lab',
    questions: imCh8Questions,
  },
  {
    chapterNumber: 9,
    title: 'কর্ম বণ্টন',
    englishTitle: 'Work Delegation & Goal Setting',
    summary:
      'স্বৈরতান্ত্রিক-গণতান্ত্রিক-মুক্ত নেতৃত্বে কর্ম বণ্টন, পরিবর্তনশীল ও লেনদেনমূলক নেতৃত্ব এবং জর্জ ডোরানের SMART লক্ষ্য নির্ধারণ পদ্ধতি।',
    visualKey: 'im-delegation-lab',
    questions: imCh9Questions,
  },
  {
    chapterNumber: 10,
    title: 'সমস্যা সমাধান এবং সিদ্ধান্ত গ্রহণ',
    englishTitle: 'Problem Solving & Decision Making',
    summary:
      'সমস্যা সমাধান ও সিদ্ধান্ত গ্রহণ, ব্রেইনস্টর্মিং, একক বনাম যৌথ সিদ্ধান্ত, সিদ্ধান্ত গ্রহণে প্রভাবক এবং সিদ্ধান্ত গ্রহণের ৬টি ধাপ।',
    visualKey: 'im-decision-lab',
    questions: imCh10Questions,
  },
];

const sensorIotChaptersSeed: ChapterSeedItem[] = [
  {
    chapterNumber: 1,
    title: 'আইওটি ও আইওটি আর্কিটেকচারের ধারণা',
    englishTitle: 'Concept of IoT & IoT Architecture',
    summary:
      'IoT-এর সংজ্ঞা ও কার্যপদ্ধতি, ৫টি আর্কিটেকচার লেয়ার (P-N-D-A-B), MQTT, Edge বনাম Cloud কম্পিউটিং এবং IoT-এর ব্যবহার।',
    visualKey: 'iot-architecture-lab',
    audioUrl: '/uploads/media/sensor-iot/audio/chapter_1.m4a',
    mediaNote: 'সহজ বাংলায় পুরো অধ্যায়',
    questions: iotCh1Questions,
  },
  {
    chapterNumber: 2,
    title: 'আইওটি ডিভাইস এবং সেন্সরসমূহ',
    englishTitle: 'IoT Devices & Sensors',
    summary:
      'বিভিন্ন ধরনের সেন্সর, সেন্সর বনাম অ্যাকচুয়েটর, ডাটা সংগ্রহে সেন্সর প্রযুক্তি, পরিধানযোগ্য ও Innovative IoT ডিভাইস।',
    visualKey: 'iot-sensor-lab',
    audioUrl: '/uploads/media/sensor-iot/audio/chapter_2.m4a',
    mediaNote: 'সহজ বাংলায় পুরো অধ্যায়',
    questions: iotCh2Questions,
  },
  {
    chapterNumber: 3,
    title: 'রাস্পবেরি পাই ও আরডুইনো',
    englishTitle: 'Raspberry Pi & Arduino',
    summary:
      'Arduino ও Raspberry Pi পরিচিতি, Pi-এর বৈশিষ্ট্য ও ৪০-পিন GPIO, UART, Arduino আর্কিটেকচার এবং Pi-এর সাথে সেন্সর ইন্টারফেসিং।',
    visualKey: 'rpi-arduino-lab',
    audioUrl: '/uploads/media/sensor-iot/audio/chapter_3.m4a',
    mediaNote: 'সহজ বাংলায় পুরো অধ্যায়',
    questions: iotCh3Questions,
  },
  {
    chapterNumber: 4,
    title: 'ম্যানুফ্যাকচারিং-এ আইআইওটি',
    englishTitle: 'IIoT in Manufacturing',
    summary:
      'স্মার্ট ম্যানুফ্যাকচারিং ও স্মার্ট ফ্যাক্টরি, ইন্ডাস্ট্রি 4.0-এর উপাদান, প্রেডিকটিভ মেইনটেন্যান্স, IIoT-এর চ্যালেঞ্জ এবং IoT/IIoT ল্যান্ডস্কেপ।',
    visualKey: 'iiot-factory-lab',
    audioUrl: '/uploads/media/sensor-iot/audio/chapter_4.m4a',
    mediaNote: 'সহজ বাংলায় পুরো অধ্যায়',
    questions: iotCh4Questions,
  },
  {
    chapterNumber: 5,
    title: 'কৃষিক্ষেত্রে আইওটি',
    englishTitle: 'IoT in Agriculture',
    summary:
      'যথার্থ চাষ (Precision farming), GIS ও GPS, ফসল ব্যবস্থাপনায় IoT-এর ব্যবহার এবং স্মার্ট এগ্রিকালচারের অসুবিধা।',
    visualKey: 'smart-agri-lab',
    audioUrl: '/uploads/media/sensor-iot/audio/chapter_5.m4a',
    mediaNote: 'সহজ বাংলায় পুরো অধ্যায়',
    questions: iotCh5Questions,
  },
];

const surveillanceChaptersSeed: ChapterSeedItem[] = [
  {
    chapterNumber: 1,
    title: 'নজরদারি পরিচিতি',
    englishTitle: 'Introduction to Surveillance Security',
    summary:
      'সার্ভেইল্যান্সের সংজ্ঞা, বৈশিষ্ট্য, সুবিধা-অসুবিধা এবং বায়োমেট্রিক নজরদারি।',
    questions: survCh1Questions,
  },
  {
    chapterNumber: 2,
    title: 'ভিডিও নজরদারি',
    englishTitle: 'Video Surveillance',
    summary:
      'সিসিটিভি সিস্টেমের উপাদান, ডিজিটাল ও অ্যানালগ পার্থক্য এবং ভিডিও স্ট্যান্ডার্ড।',
    questions: survCh2Questions,
  },
  {
    chapterNumber: 3,
    title: 'ক্যামেরা, লেন্স ও সেন্সর',
    englishTitle: 'Camera, Lens & Sensor',
    summary:
      'আইপি ক্যামেরা, লেন্সের প্রকার, ডিএসপি ও ক্যামেরার অংশ।',
    questions: survCh3Questions,
  },
  {
    chapterNumber: 4,
    title: 'ডিভিআর, এনভিআর ইন্টারফেস এবং রিমোট অ্যাক্সেস',
    englishTitle: 'DVR, NVR Interface & Remote Access',
    summary:
      'DVR/NVR, রিমোট অ্যাক্সেস, নোড ও অ্যাটেনডেন্স ডিভাইস।',
    questions: survCh4Questions,
  },
  {
    chapterNumber: 5,
    title: 'নজরদারি সিস্টেম ইনস্টলেশন',
    englishTitle: 'Surveillance System Installation',
    summary:
      'ট্রান্সমিশন মিডিয়া, ফাইবার অপটিক, প্রয়োজনীয় সরঞ্জাম ও অ্যাটেনডেন্স ডিভাইস।',
    questions: survCh5Questions,
  },
];

const marketingChaptersSeed: ChapterSeedItem[] = [
  {
    chapterNumber: 1,
    title: 'বাজারজাতকরণ পরিচিতি',
    englishTitle: 'Introduction to Marketing',
    summary:
      'বাজারজাতকরণের সংজ্ঞা, কার্যাবলি, বৈশিষ্ট্য, বিক্রয়ের সাথে পার্থক্য এবং পোশাকশিল্পে গুরুত্ব।',
    questions: mktCh1Questions,
  },
  {
    chapterNumber: 2,
    title: 'বাজারজাতকরণের তত্ত্ব ও কৌশল',
    englishTitle: 'Marketing Concepts & Strategies',
    summary:
      'প্রয়োজন-অভাব-চাহিদা, ক্রেতা ভ্যালু ও সন্তুষ্টি, মার্কেটিং মিশ্রণ (4P, 4C, 7P) এবং SWOT।',
    questions: mktCh2Questions,
  },
  {
    chapterNumber: 3,
    title: 'বাজারজাতকরণ পরিবেশ ও আন্তর্জাতিক বাজারজাতকরণ',
    englishTitle: 'Marketing Environment & International Marketing',
    summary:
      'ব্যষ্টিক ও সামষ্টিক পরিবেশ এবং আন্তর্জাতিক বাজারে প্রবেশ।',
    questions: mktCh3Questions,
  },
  {
    chapterNumber: 4,
    title: 'পণ্য ও সেবা বাজারজাতকরণ',
    englishTitle: 'Product & Service Marketing',
    summary:
      'পণ্য ও সেবার বৈশিষ্ট্য ও পার্থক্য, বাট্টা এবং পণ্যের জীবনচক্র।',
    questions: mktCh4Questions,
  },
  {
    chapterNumber: 5,
    title: 'বণ্টন কৌশল',
    englishTitle: 'Distribution Strategy',
    summary:
      'বণ্টন প্রণালি, পাইকারি ও খুচরা ব্যবসায়, প্যাকেজিং এবং প্রণালি নির্বাচন।',
    questions: mktCh5Questions,
  },
  {
    chapterNumber: 6,
    title: 'বিভক্তিকরণ, লক্ষ্যায়ন ও অবস্থান গ্রহণ',
    englishTitle: 'Segmentation, Targeting & Positioning',
    summary:
      'বাজার বিভক্তিকরণের ভিত্তি, পজিশনিং ও রিপজিশনিং।',
    questions: mktCh6Questions,
  },
];

async function seedSubjectChaptersAndQuestions(
  subjectId: mongoose.Types.ObjectId,
  chaptersSeed: ChapterSeedItem[],
) {
  let processed = 0;
  for (const chSeed of chaptersSeed) {
    const chapterDoc = await Chapter.findOneAndUpdate(
      { subjectId, chapterNumber: chSeed.chapterNumber },
      {
        $set: {
          subjectId,
          chapterNumber: chSeed.chapterNumber,
          title: chSeed.title,
          englishTitle: chSeed.englishTitle,
          summary: chSeed.summary,
          audioUrl: chSeed.audioUrl,
          videoUrl: chSeed.videoUrl,
          mediaNote: chSeed.mediaNote,
          visualKey: chSeed.visualKey,
          order: chSeed.chapterNumber,
        },
      },
      { upsert: true, new: true },
    );

    // Build expected keys for idempotent cleanup of stale questions if any were removed
    const validKeys = chSeed.questions.map((q) => `${q.category}::${q.bookQuestionNo}`);
    const existingForChapter = await Question.find({ chapterId: chapterDoc._id }).select(
      '_id category bookQuestionNo',
    );
    for (const ex of existingForChapter) {
      if (!validKeys.includes(`${ex.category}::${ex.bookQuestionNo}`)) {
        await Question.findByIdAndDelete(ex._id);
      }
    }

    for (const q of chSeed.questions) {
      await Question.findOneAndUpdate(
        {
          chapterId: chapterDoc._id,
          category: q.category,
          bookQuestionNo: q.bookQuestionNo,
        },
        {
          $set: {
            chapterId: chapterDoc._id,
            subjectId,
            bookQuestionNo: q.bookQuestionNo,
            category: q.category,
            questionText: q.questionText,
            alternativeQuestions: q.alternativeQuestions,
            answerType: q.answerType,
            answerText: q.answerText,
            answerTable: q.answerTable,
            answerPoints: q.answerPoints,
            examTip: q.examTip,
            diagramKey: q.diagramKey,
            visualKey: q.visualKey,
            easySummary: q.easySummary,
            keyLines: q.keyLines,
            isImportant: q.isImportant,
            pageRef: q.pageRef,
            order: q.order,
          },
        },
        { upsert: true, new: true },
      );
      processed++;
    }
  }
  return processed;
}

async function runSeed() {
  try {
    await mongoose.connect(config.databaseUrl);
    console.log('Connected to MongoDB for seeding...');

    // 1. Default Super Admin
    let adminUser = await User.findOne({ username: config.superAdminUsername });
    if (!adminUser) {
      adminUser = await User.create({
        username: config.superAdminUsername,
        password: config.superAdminPassword,
        role: 'super_admin',
        displayName: 'Super Admin',
        isActive: true,
      });
      console.log(`Created super_admin "${adminUser.username}"`);
    } else {
      console.log(`Super admin "${adminUser.username}" already exists`);
    }

    // 2. 6th Semester
    const semester = await Semester.findOneAndUpdate(
      { slug: '6th-semester' },
      {
        $set: {
          number: 6,
          name: '৬ষ্ঠ সেমিস্টার',
          englishName: '6th Semester',
          department: 'CST',
          slug: '6th-semester',
          isActive: true,
          order: 6,
        },
      },
      { upsert: true, new: true },
    );

    // 3. All 8 CST 6th Semester Subjects
    const subjectMap = new Map<string, mongoose.Types.ObjectId>();
    for (const sub of subjectsSeed) {
      const doc = await Subject.findOneAndUpdate(
        { slug: sub.slug },
        { $set: { semesterId: semester._id, ...sub } },
        { upsert: true, new: true },
      );
      subjectMap.set(sub.slug, doc._id);
    }

    const networkingSubjectId = subjectMap.get('computer-networking');
    const dbmsSubjectId = subjectMap.get('database-management-system');
    const microcontrollerSubjectId = subjectMap.get('microcontroller');
    const surveillanceSubjectId = subjectMap.get('surveillance-security');
    const marketingSubjectId = subjectMap.get('principle-of-marketing');
    const industrialSubjectId = subjectMap.get('industrial-management');
    const sensorIotSubjectId = subjectMap.get('sensor-and-iot-system');
    if (
      !networkingSubjectId ||
      !dbmsSubjectId ||
      !microcontrollerSubjectId ||
      !industrialSubjectId ||
      !sensorIotSubjectId ||
      !marketingSubjectId ||
      !surveillanceSubjectId
    ) {
      throw new Error(
        'Failed to upsert Computer Networking, DBMS, Microcontroller, Industrial Management, Sensor & IoT, Marketing, or Surveillance subject',
      );
    }

    // 4. Initial Global Note
    const existingGlobalNotes = await Note.countDocuments({
      semesterId: semester._id,
      subjectId: null,
    });
    if (existingGlobalNotes === 0) {
      await Note.create({
        semesterId: semester._id,
        subjectId: null,
        title: '৬ষ্ঠ সেমিস্টার প্রস্তুতি নির্দেশনা (CST)',
        content:
          'কম্পিউটার নেটওয়ার্কিং (২৮৫৬২), ডাটাবেজ ম্যানেজমেন্ট সিস্টেম (২৮৫৬১), মাইক্রোকন্ট্রোলার (২৮৫৬৪) এবং ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট (২৫৮৫২)-এর নির্বাচিত প্রশ্ন, সহজ সারসংক্ষেপ, মনে রাখার মূল লাইন এবং ইন্টারেক্টিভ ভিজ্যুয়াল ল্যাব এখানে সাজানো আছে।',
        isPinned: true,
        createdBy: adminUser._id,
      });
    }

    // 5. Seed Networking, DBMS, Microcontroller (Ch 1–5) & Industrial Management (Ch 1–10)
    await seedSubjectChaptersAndQuestions(networkingSubjectId, networkingChaptersSeed);
    await seedSubjectChaptersAndQuestions(dbmsSubjectId, dbmsChaptersSeed);
    await seedSubjectChaptersAndQuestions(microcontrollerSubjectId, microcontrollerChaptersSeed);
    await seedSubjectChaptersAndQuestions(industrialSubjectId, industrialChaptersSeed);
    await seedSubjectChaptersAndQuestions(sensorIotSubjectId, sensorIotChaptersSeed);

    await seedSubjectChaptersAndQuestions(marketingSubjectId, marketingChaptersSeed);
    await seedSubjectChaptersAndQuestions(surveillanceSubjectId, surveillanceChaptersSeed);

    const logSubjectCounts = async (label: string, sId: mongoose.Types.ObjectId) => {
      const total = await Question.countDocuments({ subjectId: sId });
      const small = await Question.countDocuments({ subjectId: sId, category: 'small' });
      const medium = await Question.countDocuments({ subjectId: sId, category: 'medium' });
      const large = await Question.countDocuments({ subjectId: sId, category: 'large' });
      const chapters = await Chapter.countDocuments({ subjectId: sId });
      console.log(
        `- ${label}: ${chapters} chapters | ${total} questions (Small: ${small}, Medium: ${medium}, Large: ${large})`,
      );
    };

    console.log('Seed complete!');
    console.log(`- Subjects: ${await Subject.countDocuments({ semesterId: semester._id })}`);
    await logSubjectCounts('Computer Networking (28562)', networkingSubjectId);
    await logSubjectCounts('Database Management System (28561)', dbmsSubjectId);
    await logSubjectCounts('Microcontroller (28564)', microcontrollerSubjectId);
    await logSubjectCounts('Industrial Management (25852)', industrialSubjectId);
    await logSubjectCounts('Sensor & IoT System (28563)', sensorIotSubjectId);
    await logSubjectCounts('Principle of Marketing (25851)', marketingSubjectId);
    await logSubjectCounts('Surveillance Security (28565)', surveillanceSubjectId);
    console.log(`- Total DB Questions: ${await Question.countDocuments()}`);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
