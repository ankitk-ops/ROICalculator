
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Info } from 'lucide-react';
import type { FormData } from '@/app/page';

interface Step3Props {
  onBack: () => void;
  onNext: (data: Partial<FormData>) => void;
  problemAreas: string[];
  initialData: Partial<FormData>;
}

const coreProblemAreas = [
    'Voice Agents', 
    'Task Management & Workflow Automation', 
    'AI Agents (Sales/CRM/Analytics)',
    'Chatbots & Customer Engagement',
    'Knowledge Assistants'
];

const getValidationSchema = (problemAreas: string[]) => {
  let schema = z.object({});
  
  if (problemAreas.includes('Voice Agents')) {
    schema = schema.extend({
      monthlyCalls: z.coerce.number().min(1, 'Required'),
      avgHandleTime: z.coerce.number().min(1, 'Required'),
      agentCost: z.coerce.number().min(1, 'Required'),
      deflectionRate: z.coerce.number().min(0).max(100),
    });
  }
  if (problemAreas.includes('Task Management & Workflow Automation')) {
    schema = schema.extend({
      processesToAutomate: z.coerce.number().min(1, 'Required'),
      avgTimePerProcess: z.coerce.number().min(1, 'Required'),
      employeeRate: z.coerce.number().min(1, 'Required'),
      automationAdoption: z.coerce.number().min(0).max(100),
    });
  }
  if (problemAreas.includes('AI Agents (Sales/CRM/Analytics)')) {
    schema = schema.extend({
      monthlyLeads: z.coerce.number().min(1, 'Required'),
      avgDealSize: z.coerce.number().min(1, 'Required'),
      conversionUplift: z.coerce.number().min(0).max(100),
    });
  }
  if (problemAreas.includes('Chatbots & Customer Engagement')) {
    schema = schema.extend({
      monthlyChats: z.coerce.number().min(1, 'Required'),
      costPerInteraction: z.coerce.number().min(1, 'Required'),
      chatbotDeflection: z.coerce.number().min(0).max(100),
    });
  }
  if (problemAreas.includes('Knowledge Assistants')) {
    schema = schema.extend({
      knowledgeEmployees: z.coerce.number().min(1, 'Required'),
      timeSearching: z.coerce.number().min(0, 'Required'),
      knowledgeEmployeeRate: z.coerce.number().min(1, 'Required'),
    });
  }

  if (problemAreas.some(p => !coreProblemAreas.includes(p))) {
     schema = schema.extend({
        estimatedAnnualSavings: z.coerce.number().min(1, 'Please estimate savings for other areas.'),
      });
  }

  return schema;
};

const FormInput = ({ name, label, control, tooltipText, inputType = "number" }: any) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel className="flex items-center gap-2">
          {label}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
              </TooltipTrigger>
              <TooltipContent><p>{tooltipText}</p></TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </FormLabel>
        <FormControl>
          <Input placeholder="0" type={inputType} {...field} />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
);

const FormSlider = ({ name, label, control, tooltipText }: any) => (
  <FormField
    control={control}
    name={name}
    render={({ field: { value, onChange } }) => (
      <FormItem>
        <FormLabel className="flex items-center gap-2">
          {label} ({value}%)
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
              </TooltipTrigger>
              <TooltipContent><p>{tooltipText}</p></TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </FormLabel>
        <FormControl>
          <Slider
            defaultValue={[value]}
            onValueChange={(vals) => onChange(vals[0])}
            max={100}
            step={1}
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
)

const VoiceAgentInputs = ({ control }: { control: any }) => (
  <div className="space-y-6 p-6 border rounded-lg">
    <h3 className="text-xl font-semibold text-foreground border-b pb-2">Voice Agents</h3>
    <p className="text-muted-foreground">Quantify the impact of automating your voice channels.</p>
    <div className="grid md:grid-cols-2 gap-6">
      <FormInput name="monthlyCalls" label="Monthly Inbound Calls" control={control} tooltipText="Total number of calls your support center receives per month." />
      <FormInput name="avgHandleTime" label="Average Handle Time (AHT) in minutes" control={control} tooltipText="Average time an agent spends on a call, including hold and after-call work." />
    </div>
     <div className="grid md:grid-cols-2 gap-6">
      <FormInput name="agentCost" label="Fully-loaded cost per agent per hour ($)" control={control} tooltipText="Includes salary, benefits, overhead, etc." />
      <FormSlider name="deflectionRate" label="Estimated Call Deflection Rate" control={control} tooltipText="Percentage of calls you expect the AI voice agent to handle without human intervention." />
    </div>
  </div>
);

const TaskAutomationInputs = ({ control }: { control: any }) => (
  <div className="space-y-6 p-6 border rounded-lg">
    <h3 className="text-xl font-semibold text-foreground border-b pb-2">Task & Workflow Automation</h3>
    <p className="text-muted-foreground">Measure the value of automating repetitive employee tasks.</p>
    <div className="grid md:grid-cols-2 gap-6">
      <FormInput name="processesToAutomate" label="# of Processes to Automate" control={control} tooltipText="How many repetitive tasks can be automated?" />
      <FormInput name="avgTimePerProcess" label="Average Time per Process (minutes)" control={control} tooltipText="Average time an employee spends on one of these manual processes." />
    </div>
    <div className="grid md:grid-cols-2 gap-6">
        <FormInput name="employeeRate" label="Average Employee Hourly Rate ($)" control={control} tooltipText="Fully-loaded hourly rate for employees performing these tasks." />
        <FormSlider name="automationAdoption" label="Estimated Automation Adoption" control={control} tooltipText="Percentage of tasks that will realistically be handled by the automation." />
    </div>
  </div>
);

const SalesAgentInputs = ({ control }: { control: any }) => (
    <div className="space-y-6 p-6 border rounded-lg">
        <h3 className="text-xl font-semibold text-foreground border-b pb-2">AI Agents (Sales/CRM/Analytics)</h3>
        <p className="text-muted-foreground">Estimate the revenue uplift from AI-powered sales and CRM agents.</p>
        <div className="grid md:grid-cols-2 gap-6">
            <FormInput name="monthlyLeads" label="Monthly Leads" control={control} tooltipText="Total number of new leads generated per month." />
            <FormInput name="avgDealSize" label="Average Deal Size ($)" control={control} tooltipText="The average revenue generated from a closed deal." />
        </div>
        <div className="grid md:grid-cols-1 gap-6">
            <FormSlider name="conversionUplift" label="Lead Conversion Rate Uplift" control={control} tooltipText="Estimated percentage increase in your lead-to-customer conversion rate." />
        </div>
    </div>
);

const ChatbotInputs = ({ control }: { control: any }) => (
    <div className="space-y-6 p-6 border rounded-lg">
        <h3 className="text-xl font-semibold text-foreground border-b pb-2">Chatbots & Customer Engagement</h3>
        <p className="text-muted-foreground">Calculate savings from automated customer support via chatbots.</p>
        <div className="grid md:grid-cols-2 gap-6">
            <FormInput name="monthlyChats" label="Monthly Support Chats" control={control} tooltipText="Number of customer support conversations via chat per month." />
            <FormInput name="costPerInteraction" label="Cost per Human Interaction ($)" control={control} tooltipText="Average cost for a human agent to handle one support chat." />
        </div>
        <div className="grid md:grid-cols-1 gap-6">
            <FormSlider name="chatbotDeflection" label="Estimated Chatbot Deflection" control={control} tooltipText="Percentage of support chats you expect the chatbot to resolve independently." />
        </div>
    </div>
);

const KnowledgeAssistantInputs = ({ control }: { control: any }) => (
    <div className="space-y-6 p-6 border rounded-lg">
        <h3 className="text-xl font-semibold text-foreground border-b pb-2">Knowledge Assistants</h3>
        <p className="text-muted-foreground">Quantify productivity gains from internal knowledge assistants.</p>
        <div className="grid md:grid-cols-2 gap-6">
            <FormInput name="knowledgeEmployees" label="# of Employees Using Assistant" control={control} tooltipText="How many employees will regularly use the internal knowledge base?" />
            <FormInput name="timeSearching" label="Hours/Week Spent Searching" control={control} tooltipText="Average hours an employee spends per week looking for information." />
        </div>
        <div className="grid md:grid-cols-1 gap-6">
            <FormInput name="knowledgeEmployeeRate" label="Average Employee Hourly Rate ($)" control={control} tooltipText="Average fully-loaded hourly rate for these employees." />
        </div>
    </div>
);

const DefaultInputs = ({ control, problemAreas }: { control: any, problemAreas: string[] }) => {
    const defaultProblemAreas = problemAreas.filter(p => !coreProblemAreas.includes(p));
    if (defaultProblemAreas.length === 0) return null;

    return (
        <div className="space-y-6 p-6 border rounded-lg">
            <h3 className="text-xl font-semibold text-foreground border-b pb-2">Other Improvement Areas</h3>
            <p className="text-muted-foreground">For areas like {defaultProblemAreas.slice(0, 2).join(', ')}, and others you selected, provide an estimated savings value.</p>
            <div className="grid grid-cols-1 gap-6">
                <FormInput name="estimatedAnnualSavings" label="Estimated Annual Savings ($)" control={control} tooltipText="Provide a rough estimate of the annual savings you expect from implementing these other solutions." />
            </div>
        </div>
    );
};


export default function Step3({ onBack, onNext, problemAreas, initialData }: Step3Props) {
  const validationSchema = getValidationSchema(problemAreas);

  const getDynamicDefaults = (data: Partial<FormData>) => {
    const companySize = data.companySize;
    let defaults: { [key: string]: any } = {};

    switch(companySize) {
        case '51-200':
            defaults = { monthlyCalls: 5000, processesToAutomate: 25, monthlyLeads: 500, monthlyChats: 2000, knowledgeEmployees: 100, estimatedAnnualSavings: 150000 };
            break;
        case '201-1000':
            defaults = { monthlyCalls: 20000, processesToAutomate: 50, monthlyLeads: 2000, monthlyChats: 8000, knowledgeEmployees: 500, estimatedAnnualSavings: 500000 };
            break;
        case '1001-5000':
            defaults = { monthlyCalls: 50000, processesToAutomate: 100, monthlyLeads: 10000, monthlyChats: 25000, knowledgeEmployees: 2500, estimatedAnnualSavings: 1000000 };
            break;
        case '5000+':
            defaults = { monthlyCalls: 100000, processesToAutomate: 250, monthlyLeads: 50000, monthlyChats: 100000, knowledgeEmployees: 10000, estimatedAnnualSavings: 2500000 };
            break;
        default: // 1-50
            defaults = { monthlyCalls: 1000, processesToAutomate: 10, monthlyLeads: 100, monthlyChats: 500, knowledgeEmployees: 25, estimatedAnnualSavings: 50000 };
            break;
    }
    
    return {
      monthlyCalls: data.monthlyCalls || defaults.monthlyCalls,
      avgHandleTime: data.avgHandleTime || 5,
      agentCost: data.agentCost || 25,
      deflectionRate: data.deflectionRate || 30,
      
      processesToAutomate: data.processesToAutomate || defaults.processesToAutomate,
      avgTimePerProcess: data.avgTimePerProcess || 15,
      employeeRate: data.employeeRate || 40,
      automationAdoption: data.automationAdoption || 75,
      
      monthlyLeads: data.monthlyLeads || defaults.monthlyLeads,
      avgDealSize: data.avgDealSize || 5000,
      conversionUplift: data.conversionUplift || 10,

      monthlyChats: data.monthlyChats || defaults.monthlyChats,
      costPerInteraction: data.costPerInteraction || 5,
      chatbotDeflection: data.chatbotDeflection || 25,

      knowledgeEmployees: data.knowledgeEmployees || defaults.knowledgeEmployees,
      timeSearching: data.timeSearching || 5,
      knowledgeEmployeeRate: data.knowledgeEmployeeRate || 50,
      
      estimatedAnnualSavings: data.estimatedAnnualSavings || (problemAreas.some(p => !coreProblemAreas.includes(p)) ? defaults.estimatedAnnualSavings : 0),
    };
  };
  
  const form = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: getDynamicDefaults(initialData),
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onNext)} className="space-y-12">
        <h2 className="text-2xl font-bold text-center">Let's quantify the value</h2>

        {problemAreas.includes('Voice Agents') && <VoiceAgentInputs control={form.control} />}
        {problemAreas.includes('Task Management & Workflow Automation') && <TaskAutomationInputs control={form.control} />}
        {problemAreas.includes('AI Agents (Sales/CRM/Analytics)') && <SalesAgentInputs control={form.control} />}
        {problemAreas.includes('Chatbots & Customer Engagement') && <ChatbotInputs control={form.control} />}
        {problemAreas.includes('Knowledge Assistants') && <KnowledgeAssistantInputs control={form.control} />}

        <DefaultInputs control={form.control} problemAreas={problemAreas} />
        
        <div className="flex justify-between items-center pt-4">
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
