'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { dailyMedicines } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { Pill } from 'lucide-react';

export function MedicineChecklist() {
  const [taken, setTaken] = useState<Record<string, boolean>>({});

  const handleCheckedChange = (id: string, isChecked: boolean) => {
    setTaken((prev) => ({ ...prev, [id]: isChecked }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Medications</CardTitle>
        <CardDescription>Check off your medicines as you take them.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {dailyMedicines.map((med) => (
            <div
              key={med.id}
              className={cn(
                'flex items-center space-x-4 rounded-lg border p-4 transition-colors',
                taken[med.id] ? 'bg-secondary' : 'bg-card'
              )}
            >
              <Pill className={cn('h-6 w-6', taken[med.id] ? 'text-primary' : 'text-muted-foreground')} />
              <div className="flex-1">
                <label
                  htmlFor={med.id}
                  className={cn(
                    'font-medium leading-none',
                    taken[med.id] ? 'text-muted-foreground line-through' : 'text-card-foreground'
                  )}
                >
                  {med.name}
                </label>
                <p className={cn('text-sm', taken[med.id] ? 'text-muted-foreground/80 line-through' : 'text-muted-foreground')}>
                  {med.dosage} - {med.time}
                </p>
              </div>
              <Checkbox
                id={med.id}
                checked={taken[med.id] || false}
                onCheckedChange={(isChecked) => handleCheckedChange(med.id, !!isChecked)}
                aria-label={`Mark ${med.name} as taken`}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
