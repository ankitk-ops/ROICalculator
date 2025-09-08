'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { FormData } from '@/app/page';

const industries = ['BFSI', 'Healthcare', 'Retail/eCom', 'SaaS', 'Manufacturing', 'Logistics', 'Education', 'Government'];
const companySizes = ['1-50', '51-200', '201-1000', '1001-5000', '5000+'];
const aiMaturityLevels = ['None', 'Exploring / Pilot', 'Scaling / Mature'];

const step2Schema = z.object({
  industry: z.string().min(1, 'Please select your industry.'),
  companySize: z.string().min(1, 'Please select your company size.'),
  aiMaturity: z.string().min(1, 'Please select your AI maturity level.'),
});

interface Step2Props {
  onNext: (data: Partial<FormData>) => void;
  onBack: () => void;
  initialData: Partial<FormData>;
}

export default function Step2({ onNext, onBack, initialData }: Step2Props) {
  const form = useForm<z.infer<typeof step2Schema>>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      industry: initialData.industry || '',
      companySize: initialData.companySize || '',
      aiMaturity: initialData.aiMaturity || '',
    },
  });

  const onSubmit = (data: z.infer<typeof step2Schema>) => {
    onNext(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
            <FormField
            control={form.control}
            name="industry"
            render={({ field }) => (
                <FormItem>
                <FormLabel className="text-lg font-semibold">What's your industry?</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    {industries.map(industry => (
                        <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
                control={form.control}
                name="aiMaturity"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-lg font-semibold">What is your AI maturity?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your AI maturity" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {aiMaturityLevels.map(level => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
            />
        </div>
        <FormField
          control={form.control}
          name="companySize"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg font-semibold">What's your company size (FTEs)?</FormLabel>
               <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 pt-2"
                >
                  {companySizes.map(size => (
                    <FormItem key={size} className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value={size} />
                      </FormControl>
                      <FormLabel className="font-normal">{size}</FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-between pt-4">
            <Button type="button" variant="outline" onClick={onBack}>
                &larr; Back
            </Button>
            <Button type="submit" size="lg" className="btn-gradient underglow-button">
                Next Step &rarr;
            </Button>
        </div>
      </form>
    </Form>
  );
}
