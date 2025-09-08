'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Mail, Video } from 'lucide-react';
import { format } from 'date-fns';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useForm, SubmitHandler } from "react-hook-form";

const timezones = [
  { value: 'America/New_York', label: 'Eastern Time (GMT-4)', offset: -4 },
  { value: 'America/Chicago', label: 'Central Time (GMT-5)', offset: -5 },
  { value: 'America/Denver', label: 'Mountain Time (GMT-6)', offset: -6 },
  { value: 'America/Los_Angeles', label: 'Pacific Time (GMT-7)', offset: -7 },
  { value: 'Europe/London', label: 'London (GMT+1)', offset: 1 },
  { value: 'Europe/Berlin', label: 'Central European (GMT+2)', offset: 2 },
  { value: 'Asia/Kolkata', label: 'India Standard (GMT+5:30)', offset: 5.5 },
  { value: 'Asia/Tokyo', label: 'Japan Standard (GMT+9)', offset: 9 },
];

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

const ContactForm = ({ onFormSubmit, onDataChange }: { onFormSubmit: (data: FormValues) => void, onDataChange: (data: FormValues) => void }) => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm<FormValues>();

    useEffect(() => {
        const subscription = watch((value) => onDataChange(value as FormValues));
        return () => subscription.unsubscribe();
    }, [watch, onDataChange]);

    return (
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
            <div>
                <Label htmlFor="name">Name *</Label>
                <Input id="name" {...register("name", { required: true })} />
                {errors.name && <p className="text-destructive text-xs mt-1">Name is required.</p>}
            </div>
            <div>
                <Label htmlFor="company">Company Name *</Label>
                <Input id="company" {...register("company", { required: true })} />
                {errors.company && <p className="text-destructive text-xs mt-1">Company name is required.</p>}
            </div>
            <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" {...register("email", { required: true })} />
                {errors.email && <p className="text-destructive text-xs mt-1">A valid email is required.</p>}
            </div>
            <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input id="phone" type="tel" {...register("phone", { required: true })} />
                {errors.phone && <p className="text-destructive text-xs mt-1">Phone number is required.</p>}
            </div>
            <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea id="message" {...register("message", { required: true })} />
                {errors.message && <p className="text-destructive text-xs mt-1">Message is required.</p>}
            </div>
        </form>
    );
};


export function TalkToExpertDialog() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>('');
  const [timezone, setTimezone] = useState<string>(timezones[0].value);
  const [formData, setFormData] = useState<Partial<FormValues>>({});
  const [isFormFilled, setIsFormFilled] = useState(false);
  const { toast } = useToast();

  const handleBooking = () => {
    if (!date || !time || !timezone) {
      toast({
        title: 'Incomplete Information',
        description: 'Please select a date, time, and timezone to book a call.',
        variant: 'destructive',
      });
      return;
    }
    const selectedTimezone = timezones.find(tz => tz.value === timezone);
    toast({
      title: 'Call Booked!',
      description: `Your call is scheduled for ${format(date, 'PPP')} at ${time} (${selectedTimezone?.label}).`,
    });
  };
  
  const handleFormSubmit = (data: FormValues) => {
     // This function is mostly for form validation trigger, the main logic is in createMailtoLink
    console.log("Form data for submission:", data);
  };
  
  const handleDataChange = (data: FormValues) => {
    setFormData(data);
    const { name, company, email, phone, message } = data;
    if (name && company && email && phone && message) {
      setIsFormFilled(true);
    } else {
      setIsFormFilled(false);
    }
  }

  const createMailtoLink = () => {
    if (!formData || !isFormFilled) return "#";
    const subject = `Inquiry from ${formData.name} at ${formData.company}`;
    const body = `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`;
    return `mailto:info@abstrabit.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="hidden sm:inline-flex btn-gradient underglow-button">Talk to an Expert</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Contact an Expert</DialogTitle>
          <DialogDescription>
            Choose your preferred method to connect with our team. We're here to help.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="book" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="book"><Video className="w-4 h-4 mr-2"/>Book Call</TabsTrigger>
            <TabsTrigger value="email"><Mail className="w-4 h-4 mr-2"/>Email Us</TabsTrigger>
          </TabsList>
          <TabsContent value="book" className="pt-4">
            <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Select a date and time that works for you.</p>
                <div className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                        disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Select onValueChange={setTime} value={time}>
                        <SelectTrigger>
                        <SelectValue placeholder="Select a time" />
                        </SelectTrigger>
                        <SelectContent>
                        {timeSlots.map(slot => <SelectItem key={slot} value={slot}>{slot}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select onValueChange={setTimezone} defaultValue={timezone}>
                        <SelectTrigger>
                        <SelectValue placeholder="Select timezone" />
                        </SelectTrigger>
                        <SelectContent>
                        {timezones.map(tz => <SelectItem key={tz.value} value={tz.value}>{tz.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <Button onClick={handleBooking} className="w-full btn-gradient">Confirm Booking</Button>
            </div>
          </TabsContent>
          <TabsContent value="email" className="pt-4">
            <div className="space-y-4 p-1 border rounded-lg">
                <div className="p-4">
                  <ContactForm onFormSubmit={handleFormSubmit} onDataChange={handleDataChange} />
                </div>
                <a href={createMailtoLink()} className="block p-4 pt-0">
                    <Button className="w-full btn-gradient" disabled={!isFormFilled}>
                        <Mail className="w-4 h-4 mr-2"/>Send Email to info@abstrabit.com
                    </Button>
                </a>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
