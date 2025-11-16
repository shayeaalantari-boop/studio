export type Subscriber = {
  id: string;
  name: string;
  meterNumber: string;
  phoneNumber: string;
  status: 'active' | 'inactive' | 'suspended' | 'disconnected';
  balance: number;
  lastReading: number;
  lastReadingDate: string;
  address: string;
};

export const subscribers: Subscriber[] = [
  { id: 'USR001', name: 'محمد علي', meterNumber: 'MTR001', phoneNumber: '777111222', status: 'active', balance: -500, lastReading: 1205, lastReadingDate: '2024-05-01', address: 'شارع تعز، صنعاء' },
  { id: 'USR002', name: 'فاطمة الزهراء', meterNumber: 'MTR002', phoneNumber: '777333444', status: 'active', balance: 0, lastReading: 850, lastReadingDate: '2024-05-01', address: 'حي الأصبحي، صنعاء' },
  { id: 'USR003', name: 'أحمد خالد', meterNumber: 'MTR003', phoneNumber: '777555666', status: 'inactive', balance: 2500, lastReading: 340, lastReadingDate: '2023-12-01', address: 'شارع الخمسين، صنعاء' },
  { id: 'USR004', name: 'سارة عبدالله', meterNumber: 'MTR004', phoneNumber: '777777888', status: 'suspended', balance: -12000, lastReading: 2100, lastReadingDate: '2024-05-01', address: 'حدة، صنعاء' },
  { id: 'USR005', name: 'يوسف حسن', meterNumber: 'MTR005', phoneNumber: '777999000', status: 'disconnected', balance: -35000, lastReading: 1500, lastReadingDate: '2024-02-01', address: 'شارع الرباط، صنعاء' },
  { id: 'USR006', name: 'ليلى مراد', meterNumber: 'MTR006', phoneNumber: '777123456', status: 'active', balance: -200, lastReading: 950, lastReadingDate: '2024-05-01', address: 'شملان، صنعاء' },
  { id: 'USR007', name: 'خالد وليد', meterNumber: 'MTR007', phoneNumber: '777654321', status: 'active', balance: 0, lastReading: 1300, lastReadingDate: '2024-05-01', address: 'شارع المطار، صنعاء' },
  { id: 'USR008', name: 'نورة سالم', meterNumber: 'MTR008', phoneNumber: '777888999', status: 'inactive', balance: 0, lastReading: 500, lastReadingDate: '2024-01-01', address: 'الصافية، صنعاء' },
];

export type Reading = {
  id: string;
  subscriberId: string;
  subscriberName: string;
  meterNumber: string;
  readingValue: number;
  readingDate: string;
  consumption: number;
  anomalous?: boolean;
  anomalyReason?: string;
}

export const readings: Reading[] = [
    { id: 'RD001', subscriberId: 'USR001', subscriberName: 'محمد علي', meterNumber: 'MTR001', readingValue: 1215, readingDate: '2024-06-01', consumption: 10 },
    { id: 'RD002', subscriberId: 'USR002', subscriberName: 'فاطمة الزهراء', meterNumber: 'MTR002', readingValue: 862, readingDate: '2024-06-01', consumption: 12 },
    { id: 'RD003', subscriberId: 'USR004', subscriberName: 'سارة عبدالله', meterNumber: 'MTR004', readingValue: 2105, readingDate: '2024-06-01', consumption: 5, anomalous: true },
    { id: 'RD004', subscriberId: 'USR006', subscriberName: 'ليلى مراد', meterNumber: 'MTR006', readingValue: 965, readingDate: '2024-06-01', consumption: 15 },
    { id: 'RD005', subscriberId: 'USR007', subscriberName: 'خالد وليد', meterNumber: 'MTR007', readingValue: 1310, readingDate: '2024-06-01', consumption: 10 },
]

export const averageConsumption = 11;

export type Employee = {
    id: string;
    name: string;
    jobTitle: string;
    salary: number;
};

export const employees: Employee[] = [
    { id: 'EMP001', name: 'عبدالرحمن قائد', jobTitle: 'مدير النظام', salary: 150000 },
    { id: 'EMP002', name: 'علي محسن', jobTitle: 'موزع فواتير', salary: 80000 },
    { id: 'EMP003', name: 'صالح أحمد', jobTitle: 'قارئ عدادات', salary: 75000 },
];

export type Withdrawal = {
    id: string;
    description: string;
    amount: number;
    date: string;
    withdrawnBy: string;
}

export const withdrawals: Withdrawal[] = [
    { id: 'WD001', description: 'مصاريف تشغيلية', amount: 50000, date: '2024-06-05', withdrawnBy: 'عبدالرحمن قائد' },
    { id: 'WD002', description: 'شراء مضخة جديدة', amount: 250000, date: '2024-05-20', withdrawnBy: 'عبدالرحمن قائد' },
    { id: 'WD003', description: 'أجور نقل', amount: 15000, date: '2024-05-15', withdrawnBy: 'علي محسن' },
];