"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { PlusCircle, Pill, Trash2, Bell, Edit } from "lucide-react";
import { AddReminderForm } from "./add-reminder-form";
import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { collection, doc } from "firebase/firestore";

export type MedicineReminder = {
    id: string;
    name: string;
    dosage: string;
    schedule: string;
    notes?: string;
  };

export function ReminderList() {
    const { user } = useUser();
    const firestore = useFirestore();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const remindersCollection = useMemoFirebase(() => {
        if (!user) return null;
        return collection(firestore, 'users', user.uid, 'reminders');
    }, [firestore, user]);

    const { data: reminders, isLoading } = useCollection<MedicineReminder>(remindersCollection);

    const handleAddReminder = (newReminderData: Omit<MedicineReminder, 'id'>) => {
        if (!remindersCollection) return;
        addDocumentNonBlocking(remindersCollection, newReminderData);
    };

    const handleDeleteReminder = (id: string) => {
        if (!user) return;
        const reminderDoc = doc(firestore, 'users', user.uid, 'reminders', id);
        deleteDocumentNonBlocking(reminderDoc);
    };

    return (
        <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Your Medicine Reminders</CardTitle>
                    <CardDescription>Stay on track with your medication schedule.</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button disabled={!user}>
                            <PlusCircle />
                            Add Reminder
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add a New Reminder</DialogTitle>
                            <DialogDescription>
                                Fill in the details for your new medicine reminder.
                            </DialogDescription>
                        </DialogHeader>
                        <AddReminderForm 
                            onSave={handleAddReminder}
                            onClose={() => setIsDialogOpen(false)}
                        />
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                {isLoading && <p>Loading reminders...</p>}
                {!isLoading && reminders && reminders.length > 0 ? (
                    <div className="space-y-4">
                        {reminders.map(reminder => (
                            <div key={reminder.id} className="flex items-start gap-4 rounded-lg border p-4">
                                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                                    <Pill className="h-5 w-5 text-secondary-foreground" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">{reminder.name} <span className="text-sm font-normal text-muted-foreground">{reminder.dosage}</span></p>
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Bell className="mr-2 h-4 w-4" />
                                        <span>{reminder.schedule}</span>
                                    </div>
                                    {reminder.notes && <p className="mt-1 text-xs text-muted-foreground/80">{reminder.notes}</p>}
                                </div>
                                <div className="flex gap-1">
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive/70 hover:text-destructive" onClick={() => handleDeleteReminder(reminder.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    !isLoading && (
                        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted p-12 text-center">
                            <Pill className="mx-auto h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-lg font-semibold">No reminders yet</h3>
                            <p className="mb-4 mt-2 text-sm text-muted-foreground">Add your first medicine reminder to get started.</p>
                            <Button onClick={() => setIsDialogOpen(true)} disabled={!user}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Reminder
                            </Button>
                        </div>
                    )
                )}
            </CardContent>
        </Card>
    );
}
