'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import type { FormData } from '@/app/page';
import { cn } from '@/lib/utils';
import type { CheckedState } from '@radix-ui/react-checkbox';

const problemAreas = [
  'Task Management & Workflow Automation',
  'Voice Agents',
  'AI Agents (Sales/CRM/Analytics)',
  'Chatbots & Customer Engagement',
  'Knowledge Assistants',
  'AI-Powered App Development',
  'Faster & Cost-Effective Delivery',
  'Automated Documentation',
  'Scalability, Security & QA',
  'Continuous Optimization & Maintenance',
  'vCTO & Talent Gap Coverage',
  'Seamless Integration',
  'MVPs & PoC Validation',
  'AI Strategy & Roadmapping',
];

const step1Schema = z.object({
  problemAreas: z.array(z.string()).min(1, 'Please select at least one problem area.'),
});

interface Step1Props {
  onNext: (data: Partial<FormData>) => void;
  initialData: Partial<FormData>;
}

export default function Step1({ onNext, initialData }: Step1Props) {
  const form = useForm<z.infer<typeof step1Schema>>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      problemAreas: initialData.problemAreas || [],
    },
  });

  const onSubmit = (data: z.infer<typeof step1Schema>) => {
    onNext(data);
  };
  
  const handleSelectAll = (checked: CheckedState) => {
    if (checked) {
      form.setValue('problemAreas', problemAreas);
    } else {
      form.setValue('problemAreas', []);
    }
  };

  const selectedAreas = form.watch('problemAreas');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="problemAreas"
          render={() => (
            <FormItem>
              <div className="text-center">
                <FormLabel className="text-lg font-semibold">What are you trying to improve?</FormLabel>
                <p className="text-sm text-muted-foreground mt-1">Select all that apply. This helps us tailor the calculation.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                {problemAreas.map((area) => (
                  <FormField
                    key={area}
                    control={form.control}
                    name="problemAreas"
                    render={({ field }) => {
                      return (
                        <FormItem
                          className={cn(
                            "flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 transition-all",
                            field.value?.includes(area) ? "border-primary ring-2 ring-primary bg-primary/10" : "hover:bg-accent/50"
                          )}
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(area)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, area])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== area
                                      )
                                    )
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer w-full">{area}</FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center space-x-2 mt-4">
                <Checkbox
                    id="select-all"
                    checked={selectedAreas.length === problemAreas.length}
                    onCheckedChange={handleSelectAll}
                />
                <label
                    htmlFor="select-all"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    Select All
                </label>
              </div>
              <FormMessage className="text-center pt-2" />
            </FormItem>
          )}
        />
        <div className="flex justify-end pt-4">
          <Button type="submit" size="lg" className="btn-gradient underglow-button">Next Step &rarr;</Button>
        </div>
      </form>
    </Form>
  );
}
