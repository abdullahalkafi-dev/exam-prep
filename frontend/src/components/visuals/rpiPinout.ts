// Raspberry Pi 40-pin GPIO header (matches the book figure on page 67).
export type TPinKind = 'power3' | 'power5' | 'ground' | 'i2c' | 'spi' | 'uart' | 'pwm' | 'gpio' | 'eeprom';

export interface IRpiPin {
  pin: number;
  label: string;
  kind: TPinKind;
}

export const RPI_PINS: IRpiPin[] = [
  { pin: 1, label: '3V3 power', kind: 'power3' },
  { pin: 2, label: '5V power', kind: 'power5' },
  { pin: 3, label: 'GPIO 2 (SDA)', kind: 'i2c' },
  { pin: 4, label: '5V power', kind: 'power5' },
  { pin: 5, label: 'GPIO 3 (SCL)', kind: 'i2c' },
  { pin: 6, label: 'Ground', kind: 'ground' },
  { pin: 7, label: 'GPIO 4 (GPCLK0)', kind: 'gpio' },
  { pin: 8, label: 'GPIO 14 (TXD)', kind: 'uart' },
  { pin: 9, label: 'Ground', kind: 'ground' },
  { pin: 10, label: 'GPIO 15 (RXD)', kind: 'uart' },
  { pin: 11, label: 'GPIO 17', kind: 'gpio' },
  { pin: 12, label: 'GPIO 18 (PCM_CLK)', kind: 'pwm' },
  { pin: 13, label: 'GPIO 27', kind: 'gpio' },
  { pin: 14, label: 'Ground', kind: 'ground' },
  { pin: 15, label: 'GPIO 22', kind: 'gpio' },
  { pin: 16, label: 'GPIO 23', kind: 'gpio' },
  { pin: 17, label: '3V3 power', kind: 'power3' },
  { pin: 18, label: 'GPIO 24', kind: 'gpio' },
  { pin: 19, label: 'GPIO 10 (MOSI)', kind: 'spi' },
  { pin: 20, label: 'Ground', kind: 'ground' },
  { pin: 21, label: 'GPIO 9 (MISO)', kind: 'spi' },
  { pin: 22, label: 'GPIO 25', kind: 'gpio' },
  { pin: 23, label: 'GPIO 11 (SCLK)', kind: 'spi' },
  { pin: 24, label: 'GPIO 8 (CE0)', kind: 'spi' },
  { pin: 25, label: 'Ground', kind: 'ground' },
  { pin: 26, label: 'GPIO 7 (CE1)', kind: 'spi' },
  { pin: 27, label: 'GPIO 0 (ID_SD)', kind: 'eeprom' },
  { pin: 28, label: 'GPIO 1 (ID_SC)', kind: 'eeprom' },
  { pin: 29, label: 'GPIO 5', kind: 'gpio' },
  { pin: 30, label: 'Ground', kind: 'ground' },
  { pin: 31, label: 'GPIO 6', kind: 'gpio' },
  { pin: 32, label: 'GPIO 12 (PWM0)', kind: 'pwm' },
  { pin: 33, label: 'GPIO 13 (PWM1)', kind: 'pwm' },
  { pin: 34, label: 'Ground', kind: 'ground' },
  { pin: 35, label: 'GPIO 19 (PCM_FS)', kind: 'pwm' },
  { pin: 36, label: 'GPIO 16', kind: 'gpio' },
  { pin: 37, label: 'GPIO 26', kind: 'gpio' },
  { pin: 38, label: 'GPIO 20 (PCM_DIN)', kind: 'gpio' },
  { pin: 39, label: 'Ground', kind: 'ground' },
  { pin: 40, label: 'GPIO 21 (PCM_DOUT)', kind: 'gpio' },
];

export const PIN_KIND_META: Record<TPinKind, { color: string; name: string; desc: string }> = {
  power3: { color: '#f59e0b', name: '3.3V Power', desc: 'সেন্সর ও মডিউলকে ৩.৩ ভোল্ট সরবরাহ করে। GPIO লজিকও ৩.৩V।' },
  power5: { color: '#dc2626', name: '5V Power', desc: '৫ ভোল্ট সরবরাহ পিন। সাবধান: এটি কোনো GPIO পিনে সরাসরি দেওয়া যাবে না।' },
  ground: { color: '#334155', name: 'Ground (GND)', desc: 'সার্কিটের কমন গ্রাউন্ড। প্রতিটি সেন্সরের GND এখানে যুক্ত হয়।' },
  i2c: { color: '#2563eb', name: 'I2C', desc: 'SDA (ডাটা) ও SCL (ক্লক): দুই তারে অনেক সেন্সর যুক্ত করা যায় (যেমন— BMP280, MPU6050)।' },
  spi: { color: '#db2777', name: 'SPI', desc: 'MOSI, MISO, SCLK, CE0/CE1: দ্রুত সিরিয়াল যোগাযোগ; MCP3008 ADC, SD কার্ড, TFT ডিসপ্লেতে ব্যবহৃত।' },
  uart: { color: '#7c3aed', name: 'UART', desc: 'TXD ও RXD: ক্লক ছাড়া সিরিয়াল যোগাযোগ; GPS ও Bluetooth মডিউলে ব্যবহৃত।' },
  pwm: { color: '#0d9488', name: 'PWM / PCM', desc: 'Pulse Width Modulation: LED-এর উজ্জ্বলতা বা সার্ভো মোটর নিয়ন্ত্রণ; PCM অডিওর জন্য।' },
  gpio: { color: '#16a34a', name: 'সাধারণ GPIO', desc: 'যেকোনো ডিজিটাল ইনপুট বা আউটপুট (HIGH/LOW): বাটন, PIR সেন্সর, LED, রিলে।' },
  eeprom: { color: '#64748b', name: 'ID EEPROM', desc: 'HAT বোর্ড শনাক্ত করার জন্য সংরক্ষিত (ID_SD/ID_SC); সাধারণ কাজে ব্যবহার করা হয় না।' },
};
