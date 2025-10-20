'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { Pill } from 'lucide-react';
import { useUser, useFirestore, useCollection, useMemoFirebase, setDocumentNonBlocking } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import type { MedicineReminder } from '../medicine-reminder/reminder-list';


export function MedicineChecklist() {
  const { user } = useUser();
  const firestore = useFirestore();

  const remindersCollection = useMemoFirebase(() => {
      if (!user) return null;
      return collection(firestore, 'users', user.uid, 'reminders');
  }, [firestore, user]);

  const { data: reminders, isLoading } = useCollection<MedicineReminder & { taken?: boolean }>(remindersCollection);

  const handleCheckedChange = (id: string, isChecked: boolean) => {
    if (!user || !reminders) return;
    const reminder = reminders.find(r => r.id === id);
    if (!reminder) return;

    const reminderDocRef = doc(firestore, 'users', user.uid, 'reminders', id);
    setDocumentNonBlocking(reminderDocRef, { ...reminder, taken: isChecked }, { merge: true });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Medications</CardTitle>
        <CardDescription>Check off your medicines as you take them.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading medications...</p>}
        <div className="space-y-4">
          {!isLoading && reminders?.map((med) => (
            <div
              key={med.id}
              className={cn(
                'flex items-center space-x-4 rounded-lg border p-4 transition-colors',
                med.taken ? 'bg-secondary' : 'bg-card'
              )}
            >
              <Pill className={cn('h-6 w-6', med.taken ? 'text-primary' : 'text-muted-foreground')} />
              <div className="flex-1">
                <label
                  htmlFor={med.id}
                  className={cn(
                    'font-medium leading-none',
                    med.taken ? 'text-muted-foreground line-through' : 'text-card-foreground'
                  )}
                >
                  {med.name}
                </label>
                <p className={cn('text-sm', med.taken ? 'text-muted-foreground/80 line-through' : 'text-muted-foreground')}>
                  {med.dosage} - {med.schedule}
                </p>
              </div>
              <Checkbox
                id={med.id}
                checked={med.taken || false}
                onCheckedChange={(isChecked) => handleCheckedChange(med.id, !!isChecked)}
                aria-label={`Mark ${med.name} as taken`}
              />
            </div>
          ))}
          {!isLoading && reminders?.length === 0 && (
             <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted p-12 text-center">
                <Pill className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">No medications scheduled for today</h3>
                <p className="mb-4 mt-2 text-sm text-muted-foreground">Add reminders on the Medicine Reminder page.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
