import { SeedQuestionItem } from './networking-ch1.js';

export const mcCh4Questions: SeedQuestionItem[] = [
  // ================= SMALL (অতি সংক্ষিপ্ত - 2) =================
  {
    bookQuestionNo: '১',
    category: 'small',
    questionText: 'মাইক্রোকন্ট্রোলারে টাইমারের কাজ কী?',
    alternativeQuestions: ['অথবা, টাইমারের ব্যবহার লেখ।'],
    answerType: 'text',
    answerText:
      'মাইক্রোকন্ট্রোলারে টাইমারের প্রধান কাজ হলো নির্ভুল সময় পরিমাপ (Timekeeping), নির্দিষ্ট সময়ের ডিলে তৈরি (Delay Generation), বাহ্যিক পালস বা ইভেন্ট গণনা (Event Counting), PWM সিগন্যাল তৈরি, স্কয়ার ওয়েভ/ফ্রিকুয়েন্সি উৎপাদন এবং নির্দিষ্ট সময় পর ইন্টারাপ্ট জেনারেট করা।',
    easySummary:
      'সময় মাপা, ডিলে তৈরি করা, পালস গোনা, মোটর/LED-এর জন্য PWM বানানো ও সময়মতো ইন্টারাপ্ট পাঠানোই টাইমারের মূল কাজ।',
    keyLines: [
      'মূল কাজ: Timekeeping, Delay তৈরি, Event Counting ও Interrupt জেনারেশন',
      'মোটর ও পাওয়ার নিয়ন্ত্রণে PWM সিগন্যাল তৈরিতেও টাইমার ব্যবহৃত হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৮',
    order: 1,
  },
  {
    bookQuestionNo: '২',
    category: 'small',
    questionText: 'টাইমার বলতে কী বুঝায়?',
    alternativeQuestions: ['অথবা, Timer in microcontroller বলতে কী বোঝায়?'],
    answerType: 'text',
    answerText:
      'টাইমার হলো একটি বিশেষ ধরনের ডিজিটাল কাউন্টার, যা নির্দিষ্ট সময়সীমার জন্য গণনা করে। এটি সাধারণত মাইক্রোকন্ট্রোলারের মধ্যে অন্তর্ভুক্ত থাকে এবং হার্ডওয়্যার ও সফটওয়্যার উভয়ের দ্বারা নিয়ন্ত্রিত হতে পারে।',
    easySummary:
      'মাইক্রোকন্ট্রোলারের ভেতরের ক্লক পালস গুনে নির্দিষ্ট সময় পরিমাপ করার ডিজিটাল কাউন্টার সার্কিটই হলো টাইমার।',
    keyLines: [
      'একটি বিশেষ ধরনের ডিজিটাল কাউন্টার যা নির্দিষ্ট সময়সীমার জন্য গণনা করে',
      'এটি মাইক্রোকন্ট্রোলারে বিল্ট-ইন থাকে এবং হার্ডওয়্যার ও সফটওয়্যারে নিয়ন্ত্রিত হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৮',
    order: 2,
  },

  // ================= LARGE (রচনামূলক - 2) =================
  {
    bookQuestionNo: '১',
    category: 'large',
    questionText: 'টাইমার ব্যবহার করে নির্দিষ্ট পরিমাণ সময় ডিলে তৈরির প্রোগ্রাম লেখ।',
    alternativeQuestions: [
      'অথবা, Timer0 ব্যবহার করে ১ সেকেন্ডের ডিলে তৈরির C প্রোগ্রাম লেখ ও ব্যাখ্যা কর।',
    ],
    answerType: 'structured',
    answerText:
      'নিচে PIC মাইক্রোকন্ট্রোলারের Timer0 ব্যবহার করে Port-B এর পিনগুলো প্রতি ১ সেকেন্ড পরপর অন/অফ (ডিলে তৈরি) করার সম্পূর্ণ C প্রোগ্রাম ও ব্যাখ্যা দেওয়া হলো—',
    answerPoints: [
      {
        title: 'Timer0 ডিলে প্রোগ্রাম (PIC C)',
        text: `#include <pic.h>
void t0delay ( );

void main ( )
{
  TRISB = 0;
  OPTION_REG = 0x07;     // Prescaler value = 256, fclk = 11.0592 MHz
  while (1) {
    PORTB = 0xff;
    t0delay ( );
    PORTB = 0x00;
    t0delay ( );
  }
}

void t0delay ( )          // 1 second
{
  int i;
  for (i = 0; i < 42; i++) {
    while (!T0IF);
    T0IF = 0;
  }
}`,
      },
      {
        title: 'প্রোগ্রামের মূল লাইনগুলোর ব্যাখ্যা',
        text: '• TRISB = 0; → PORTB-এর সব ৮টি পিনকে আউটপুট হিসেবে কনফিগার করে।\n• OPTION_REG = 0x07; → Timer0-কে অভ্যন্তরীণ ক্লকে (Fosc/4) এবং Prescaler অনুপাত 1:256 সেট করে।\n• while (!T0IF); → Timer0 ওভারফ্লো হয়ে T0IF ফ্ল্যাগ ১ না হওয়া পর্যন্ত অপেক্ষা করে।\n• T0IF = 0; → পরবর্তী গণনার জন্য সফটওয়্যারে ওভারফ্লো ফ্ল্যাগ শূন্য করে দেয়।\n• for (i = 0; i < 42; i++) → ১১.০৫৯২ MHz ক্রিস্টালে ১টি ওভারফ্লো ≈ ২৩.৭ ms হয়; তাই ৪২টি ওভারফ্লো মিলিয়ে ≈ ১ সেকেন্ড ডিলে তৈরি হয়।',
      },
    ],
    examTip:
      'PIC16F877A-তে অভ্যন্তরীণ টাইমার ক্লক Fosc/4 হওয়ায় ১১.০৫৯২ MHz ÷ ৪ = ২.৭৬৪৮ MHz হয়; ২৫৬ Prescaler ও ২৫৬ গণনায় প্রতি ওভারফ্লো ≈ ২৩.৭ ms × ৪২ ≈ ১ সেকেন্ড।',
    visualKey: 'timer-counter-lab',
    easySummary:
      'OPTION_REG = 0x07 দিয়ে Timer0-কে 1:256 প্রিস্কেলারে সেট করা হয়। প্রতি ওভারফ্লোতে T0IF=1 হলে ফ্ল্যাগ ক্লিয়ার করে—এভাবে লুপে ৪২ বার ওভারফ্লো গুনে ১ সেকেন্ড ডিলে তৈরি হয়।',
    keyLines: [
      'OPTION_REG = 0x07 → অভ্যন্তরীণ ক্লক + 1:256 Prescaler',
      'while (!T0IF); T0IF = 0; লুপে ৪২ বার চললে প্রায় ১ সেকেন্ড ডিলে হয়',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৬৯',
    order: 3,
  },
  {
    bookQuestionNo: '২',
    category: 'large',
    questionText: 'ব্লক ডায়াগ্রামসহ টাইমারের মূল উপাদানসমূহ ব্যাখ্যা কর।',
    alternativeQuestions: ['অথবা, চিত্রসহ টাইমার সার্কিটের গঠন ও উপাদান বর্ণনা কর।'],
    answerType: 'structured',
    answerText:
      'টাইমার সার্কিটের মাধ্যমে নির্দিষ্ট সময় পরিমাপ ও ইভেন্ট গণনা করা হয়। নিচে টাইমারের ব্লক ডায়াগ্রামের মূল উপাদানগুলোর বর্ণনা দেওয়া হলো—',
    answerPoints: [
      {
        title: '১। কাউন্টার রেজিস্টার (Counter Register)',
        text: 'এটি টাইমার মডিউলের হৃদয় বা মূল অংশ। সিস্টেম ক্লকের সাথে সিনক্রোনাইজ হয়ে নিয়মিত মান বৃদ্ধি বা হ্রাস করে এবং নির্দিষ্ট সীমায় (যেমন ৮-বিটে ২৫৫ বা ১৬-বিটে ৬৫৫৩৫) পৌঁছে শূন্যে রোলওভার হয়।',
      },
      {
        title: '২। প্রিস্কেলার (Prescaler)',
        text: 'ইনপুট ক্লক সিগন্যালকে নির্দিষ্ট অনুপাতে (যেমন ১:২, ১:৮, ১:২৫৬) ভাগ করে কাউন্টার রেজিস্টারে দেয়। ফলে গণনার গতি ধীর করে বড় সময়ের পরিসর ও নির্ভুল রেজোলিউশন পাওয়া যায়।',
      },
      {
        title: '৩। কম্পেয়ার / মডুলাস রেজিস্টার (Compare / Modulus Register)',
        text: 'এটি একটি নির্দিষ্ট লক্ষ্য মান ধরে রাখে এবং কাউন্টার রেজিস্টারের মানের সাথে তুলনা করে। উভয় মান সমান হলে ইন্টারাপ্ট বা আউটপুট ট্রিগার ঘটে।',
      },
      {
        title: '৪। ঘড়ির উৎস (Clock Source ও MUX)',
        text: 'কাউন্টার চালানোর জন্য অভ্যন্তরীণ সিস্টেম ক্লক (CLK A / CLK B) অথবা বাহ্যিক পিনের (Input Pin) পালস সরবরাহ করে, যা MUX-এর মাধ্যমে নির্বাচন করা হয়।',
      },
      {
        title: '৫। ইন্টারাপ্ট সিস্টেম (Interrupt Controller)',
        text: 'কাউন্টার ওভারফ্লো হলে বা কম্পেয়ার ম্যাচে পৌঁছালে CPU-তে ইন্টারাপ্ট সিগন্যাল পাঠিয়ে রিয়েল-টাইম সাড়া নিশ্চিত করে।',
      },
      {
        title: '৬। কন্ট্রোল রেজিস্টার (Control Register)',
        text: 'টাইমার চালু/বন্ধ করা, টাইমার বনাম কাউন্টার মোড নির্বাচন এবং আউটপুট পিন বা DMA/ADC ট্রিগার নিয়ন্ত্রণ করে।',
      },
    ],
    diagramKey: 'timer-block-diagram',
    easySummary:
      'ক্লক সোর্স (CLK/Pin) MUX হয়ে Prescaler-এ যায় → ভাগ হয়ে Main Counter-এ পৌঁছে → Modulus/Compare রেজিস্টার ও Control-এর মাধ্যমে Overflow/Output/Interrupt তৈরি করে।',
    keyLines: [
      '৬ উপাদান: Counter Register, Prescaler, Compare/Modulus Register, Clock Source (MUX), Interrupt ও Control',
      'প্রবাহ: CLK/Input Pin → MUX → Prescaler → Main Counter → Interrupt/Output',
    ],
    isImportant: true,
    pageRef: 'পৃষ্ঠা ৭০',
    order: 4,
  },
];
