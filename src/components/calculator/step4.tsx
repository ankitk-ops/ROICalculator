'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import type { FormData } from '@/app/page';

const step4Schema = z.object({
  customNeeds: z.string().optional(),
});

interface Step4Props {
  onBack: () => void;
  onSubmit: (data: Partial<FormData>) => void;
  isCalculating: boolean;
  initialData: Partial<FormData>;
}

export default function Step4({ onBack, onSubmit, isCalculating, initialData }: Step4Props) {
  const form = useForm<z.infer<typeof step4Schema>>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      customNeeds: initialData.customNeeds || '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <h2 className="text-2xl font-bold text-center">Any custom requirements?</h2>
        
        <FormField
          control={form.control}
          name="customNeeds"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg font-semibold">Do you have specific customization needs or integration points we should be aware of?</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., We need to integrate with a custom-built CRM and require specific data handling protocols..."
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex justify-between items-center pt-4">
          <Button type="button" variant="outline" onClick={onBack} disabled={isCalculating}>
            &larr; Back
          </Button>
          <Button type="submit" size="lg" disabled={isCalculating} className="btn-gradient underglow-button">
            {isCalculating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Calculating...
              </>
            ) : (
              'Calculate My ROI'
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
