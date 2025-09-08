'use client';

import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import RoiCalculator from '@/components/roi-calculator';
import Results from '@/components/results';
import Chatbot from '@/components/chatbot';
import LeadAssistChatbot from '@/components/lead-assist-chatbot';

export type FormData = {
  problemAreas: string[];
  industry: string;
  companySize: string;
  aiMaturity: string;
  [key: string]: any;
};

export type ActionPlan = {
  executiveSummary: string;
  topRecommendations: {
    title: string;
    description: string;
    impact: string;
    effort: string;
  }[];
   riskAndOpportunityAnalysis: {
      risks: string[];
      opportunities: string[];
  };
};

export type RoiResult = {
  netRoi: number;
  paybackPeriod: number;
  annualSavings: number;
  revenueUplift: number;
  manHoursSaved: number;
  humanResourcesDelegated: number;
  breakdown: { name: string; value: number }[];
  yearlyProjections: { year: number, savings: number, revenue: number }[];
  sensitivityAnalysis: { driver: string; low: number; high: number; chosen: number }[];
  actionPlan?: ActionPlan;
  [key:string]: any;
};

export default function Home() {
  const [formData, setFormData] = useState<Partial<FormData>>({
    problemAreas: [],
  });
  const [results, setResults] = useState<RoiResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculation = (data: Partial<FormData>) => {
    setIsCalculating(true);
    const fullData = { ...formData, ...data };
    setFormData(fullData);

    // Mock calculation
    setTimeout(() => {
      const netRoi = Math.random() * 200 + 50;
      const paybackPeriod = Math.random() * 12 + 3;
      const workingHoursPerYear = 2080;
      let totalAnnualSavings = 0;
      let totalManHoursSaved = 0;

      // Voice Agents Calculation
      if (fullData.problemAreas?.includes('Voice Agents')) {
        const agentCost = fullData.agentCost || 25;
        const monthlyCalls = fullData.monthlyCalls || 1000;
        const deflectionRate = (fullData.deflectionRate || 30) / 100;
        const avgHandleTime = fullData.avgHandleTime || 5;
        const voiceAgentHoursSaved = monthlyCalls * deflectionRate * (avgHandleTime / 60) * 12;
        const voiceAgentSavings = voiceAgentHoursSaved * agentCost;
        totalAnnualSavings += voiceAgentSavings;
        totalManHoursSaved += voiceAgentHoursSaved;
      }

      // Task & Workflow Automation Calculation
      if (fullData.problemAreas?.includes('Task Management & Workflow Automation')) {
        const processesToAutomate = fullData.processesToAutomate || 10;
        const avgTimePerProcess = fullData.avgTimePerProcess || 15;
        const employeeRate = fullData.employeeRate || 40;
        const automationAdoption = (fullData.automationAdoption || 75) / 100;
        const taskAutomationHoursSaved = processesToAutomate * (avgTimePerProcess / 60) * workingHoursPerYear * automationAdoption;
        const taskAutomationSavings = taskAutomationHoursSaved * employeeRate;
        totalAnnualSavings += taskAutomationSavings;
        totalManHoursSaved += taskAutomationHoursSaved;
      }
      
      // Chatbots & Customer Engagement Calculation
      if (fullData.problemAreas?.includes('Chatbots & Customer Engagement')) {
        const monthlyChats = fullData.monthlyChats || 500;
        const chatbotDeflection = (fullData.chatbotDeflection || 25) / 100;
        const costPerInteraction = fullData.costPerInteraction || 5;
        const chatbotSavings = monthlyChats * chatbotDeflection * costPerInteraction * 12;
        const chatbotHoursSaved = (chatbotSavings / (fullData.agentCost || 25)); // Estimate hours saved
        totalAnnualSavings += chatbotSavings;
        totalManHoursSaved += chatbotHoursSaved;
      }

      // Knowledge Assistants Calculation
      if (fullData.problemAreas?.includes('Knowledge Assistants')) {
        const knowledgeEmployees = fullData.knowledgeEmployees || 50;
        const timeSearching = fullData.timeSearching || 5;
        const knowledgeEmployeeRate = fullData.knowledgeEmployeeRate || 50;
        const knowledgeHoursSaved = knowledgeEmployees * timeSearching * 52 * 0.25; // Assuming 25% efficiency gain
        const knowledgeSavings = knowledgeHoursSaved * knowledgeEmployeeRate;
        totalAnnualSavings += knowledgeSavings;
        totalManHoursSaved += knowledgeHoursSaved;
      }

      // Other areas savings
      const estimatedAnnualSavings = fullData.estimatedAnnualSavings || 0;
      totalAnnualSavings += estimatedAnnualSavings;
      totalManHoursSaved += (estimatedAnnualSavings / (fullData.employeeRate || 40));

      const baseRevenueUplift = (fullData.companySize === '1-50' ? 20000 : fullData.companySize === '51-200' ? 100000 : 500000) * (Math.random() + 0.2);
      let totalRevenueUplift = baseRevenueUplift;

      // AI Agents (Sales/CRM/Analytics) Calculation
      if (fullData.problemAreas?.includes('AI Agents (Sales/CRM/Analytics)')) {
          const monthlyLeads = fullData.monthlyLeads || 200;
          const conversionUplift = (fullData.conversionUplift || 10) / 100;
          const avgDealSize = fullData.avgDealSize || 5000;
          const salesAgentUplift = monthlyLeads * conversionUplift * avgDealSize * 12;
          totalRevenueUplift += salesAgentUplift;
      }

      const humanResourcesDelegated = totalManHoursSaved / workingHoursPerYear;

      setResults({
        netRoi,
        paybackPeriod,
        annualSavings: totalAnnualSavings,
        revenueUplift: totalRevenueUplift,
        manHoursSaved: totalManHoursSaved,
        humanResourcesDelegated,
        breakdown: [
          { name: 'Cost Savings', value: totalAnnualSavings },
          { name: 'Revenue Uplift', value: totalRevenueUplift },
          { name: 'Risk Avoidance', value: totalAnnualSavings * 0.1 },
        ],
        yearlyProjections: [
          { year: 1, savings: totalAnnualSavings, revenue: totalRevenueUplift },
          { year: 2, savings: totalAnnualSavings * 1.5, revenue: totalRevenueUplift * 1.2 },
          { year: 3, savings: totalAnnualSavings * 2, revenue: totalRevenueUplift * 1.5 },
        ],
        sensitivityAnalysis: [
            { driver: 'Adoption', low: 50, high: 90, chosen: 75 },
            { driver: 'Deflection', low: 20, high: 60, chosen: 40 },
            { driver: 'Efficiency', low: 15, high: 50, chosen: 30 },
            { driver: 'Cycle Time', low: -30, high: -10, chosen: -20 },
            { driver: 'Win Rate', low: 5, high: 20, chosen: 12 },
        ]
      });
      setIsCalculating(false);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({ problemAreas: [] });
    setResults(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
        {results ? (
          <Results results={results} onReset={handleReset} formData={formData} />
        ) : (
          <RoiCalculator
            onCalculate={handleCalculation}
            isCalculating={isCalculating}
          />
        )}
      </main>
      <Footer />
      {results ? <LeadAssistChatbot results={results} formData={formData} /> : <Chatbot />}
    </div>
  );
}
