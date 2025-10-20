export type Medicine = {
  id: string;
  name: string;
  dosage: string;
  time: string;
};

export type MedicineReminder = {
  id: string;
  name: string;
  dosage: string;
  schedule: string;
  notes?: string;
  taken?: boolean;
};

export type HealthMetric = {
  date: string;
  heartRate?: number;
  bloodPressure?: {
    systolic: number;
    diastolic: number;
  };
  sleep?: number;
};
