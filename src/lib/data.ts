import type { HealthMetric, Medicine } from "@/lib/types";

export const dailyMedicines: Medicine[] = [
  { id: "med1", name: "Lisinopril", dosage: "10mg", time: "8:00 AM" },
  { id: "med2", name: "Metformin", dosage: "500mg", time: "8:00 AM" },
  { id: "med3", name: "Atorvastatin", dosage: "20mg", time: "8:00 PM" },
  { id: "med4", name: "Aspirin", dosage: "81mg", time: "8:00 PM" },
];

export const healthMetrics: HealthMetric[] = [
  { date: "Mon", heartRate: 72, sleep: 7.5 },
  { date: "Tue", heartRate: 68, sleep: 7 },
  { date: "Wed", heartRate: 75, sleep: 6.5 },
  { date: "Thu", heartRate: 70, sleep: 8 },
  { date: "Fri", heartRate: 69, sleep: 7.2 },
  { date: "Sat", heartRate: 78, sleep: 6 },
  { date: "Sun", heartRate: 74, sleep: 7.8 },
];

export const vitalsHistory: HealthMetric[] = [
    { date: '2024-05-01', heartRate: 75, bloodPressure: { systolic: 120, diastolic: 80 } },
    { date: '2024-05-02', heartRate: 72, bloodPressure: { systolic: 118, diastolic: 78 } },
    { date: '2024-05-03', heartRate: 80, bloodPressure: { systolic: 122, diastolic: 82 } },
    { date: '2024-05-04', heartRate: 68, bloodPressure: { systolic: 115, diastolic: 75 } },
    { date: '2024-05-05', heartRate: 73, bloodPressure: { systolic: 119, diastolic: 79 } },
    { date: '2024-05-06', heartRate: 76, bloodPressure: { systolic: 121, diastolic: 81 } },
    { date: '2024-05-07', heartRate: 71, bloodPressure: { systolic: 117, diastolic: 77 } },
];
