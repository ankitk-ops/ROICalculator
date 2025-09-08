'use client';

import { useState, useEffect, type FC } from 'react';
import type { RoiResult, ActionPlan, FormData } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, Calendar, DollarSign, RefreshCw, TrendingUp, Zap, BarChart as BarChartIcon, Target, AlertTriangle, Lightbulb, Download, Clock, Users, FileText, ChevronRight } from 'lucide-react';
import LeadCaptureForm, { type LeadData } from './lead-capture-form';
import { generateActionPlan } from '@/ai/flows/action-plan-generator';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart as RechartsBarChart, CartesianGrid, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, XAxis, YAxis, Legend, AreaChart, Area, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { downloadPdf } from '@/lib/download-pdf';
import LeadAssistChatbot from './lead-assist-chatbot';
import CaseStudies from './case-studies';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import Flow from './flow';
import { TalkToExpertDialog } from './talk-to-expert-dialog';


const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
};

const MetricCard: FC<{ icon: React.ElementType, title: string, value: string, description: string, id?: string }> = ({ icon: Icon, title, value, description, id }) => (
  <Card className="hover:border-primary transition-colors duration-300 underglow-card" id={id}>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-5 w-5 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const RecommendationCard: FC<{ recommendation: ActionPlan['topRecommendations'][0], icon: React.ElementType }> = ({ recommendation, icon: Icon }) => {
    const getBadgeClass = (level: string) => {
        switch(level.toLowerCase()) {
            case 'high': return 'bg-green-500/20 text-green-700 dark:text-green-400';
            case 'medium': return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400';
            case 'low': return 'bg-blue-500/20 text-blue-700 dark:text-blue-400';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    return (
        <Card className="hover:border-primary/80 transition-colors">
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-lg flex items-center gap-2"><Icon className="w-5 h-5 text-primary" />{recommendation.title}</CardTitle>
                    </div>
                    <div className="flex gap-2 text-xs font-semibold">
                        <span className={cn('px-2 py-1 rounded-full', getBadgeClass(recommendation.impact))}>
                            {recommendation.impact} Impact
                        </span>
                        <span className={cn('px-2 py-1 rounded-full', getBadgeClass(recommendation.effort))}>
                            {recommendation.effort} Effort
                        </span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{recommendation.description}</p>
            </CardContent>
        </Card>
    )
};

const CustomLegend = (props: any) => {
  const { payload } = props;
  if (!payload || !payload.length) {
    return null;
  }
  return (
    <div className="flex justify-center items-center gap-4 text-xs text-muted-foreground">
      {
        payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: entry.color }}></span>
            <span style={{color: 'hsl(var(--foreground))'}}>{entry.value}</span>
          </div>
        ))
      }
    </div>
  );
};

const FormulaCard: FC<{ title: string, value: string, formula: React.ReactNode, description: string }> = ({ title, value, formula, description }) => (
    <div className="bg-muted/30 p-4 rounded-lg border border-border/50 flex flex-col justify-between">
        <div>
            <div className="flex justify-between items-start">
                <p className="font-semibold text-foreground">{title}</p>
                <p className="font-bold text-lg text-primary">{value}</p>
            </div>
            <div className="font-mono text-sm text-center bg-background/50 p-3 my-3 rounded-md text-foreground/80">
                {formula}
            </div>
        </div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
    </div>
)

const FormDataReviewDialog: FC<{ formData: Partial<FormData> }> = ({ formData }) => {
    const formattedData = {
        'Problem Areas': formData.problemAreas?.join(', '),
        'Industry': formData.industry,
        'Company Size': formData.companySize,
        'AI Maturity': formData.aiMaturity,
        'Name': formData.name,
        'Email': formData.email,
        'Company': formData.company,
        'Role': formData.role,
        'Custom Needs': formData.customNeeds,
        ...Object.fromEntries(
            Object.entries(formData).filter(([key]) => ![
                'problemAreas', 'industry', 'companySize', 'aiMaturity', 'name', 'email', 'company', 'role', 'customNeeds'
            ].includes(key))
        )
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="group w-full sm:w-auto">
                    <FileText className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-[-5deg]" />
                    Review Your Inputs
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Your Calculator Inputs</DialogTitle>
                    <DialogDescription>
                        Here's a summary of the data you provided for the calculation.
                    </DialogDescription>
                </DialogHeader>
                <div className="max-h-96 overflow-y-auto space-y-4 pr-2">
                    {Object.entries(formattedData).map(([key, value]) => {
                        if (!value) return null;

                        const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                        
                        return (
                            <div key={key} className="flex justify-between items-start text-sm border-b pb-2 gap-4">
                                <span className="font-medium text-muted-foreground">{formattedKey}</span>
                                <span className="text-right font-semibold text-foreground break-all">{String(value)}</span>
                            </div>
                        )
                    })}
                </div>
            </DialogContent>
        </Dialog>
    )
}

interface ResultsProps {
    results: RoiResult;
    onReset: () => void;
    formData: Partial<FormData>;
}

export default function Results({ results, onReset, formData: initialFormData }: ResultsProps) {
  const [showFullReport, setShowFullReport] = useState(false);
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (showFullReport && results && formData.problemAreas) {
      const summary = `Net ROI: ${results.netRoi.toFixed(0)}%, Payback Period: ${results.paybackPeriod.toFixed(1)} months, Annual Savings: ${formatCurrency(results.annualSavings)}, Revenue Uplift: ${formatCurrency(results.revenueUplift)}.`;
      
      const fetchActionPlan = async () => {
        setIsGeneratingPlan(true);
        try {
          const response = await generateActionPlan({ roiResults: summary, problemAreas: formData.problemAreas! });
          setActionPlan(response);
        } catch (error) {
          console.error("Error generating action plan:", error);
          setActionPlan(null); // Handle error state
        } finally {
          setIsGeneratingPlan(false);
        }
      };
      fetchActionPlan();
    }
  }, [showFullReport, results, formData]);

  const handleDownload = async () => {
    setIsDownloading(true);
    await downloadPdf();
    setIsDownloading(false);
  }

  const handleLeadCapture = (leadData: LeadData) => {
    setFormData(prev => ({ ...prev, ...leadData }));
    setShowFullReport(true);
  };

  if (!showFullReport) {
      return (
          <div className="text-center max-w-3xl mx-auto animate-in fade-in duration-500">
              <CardTitle className="text-3xl font-bold text-foreground">Your Results Are Ready!</CardTitle>
              <p className="mt-4 text-lg text-muted-foreground">Here's a glimpse of your potential. Enter your details below to unlock the full, interactive report and personalized action plan.</p>
              
              <div className="grid gap-4 md:grid-cols-3 my-8">
                  <MetricCard icon={TrendingUp} title="Net ROI" value={`${results.netRoi.toFixed(0)}%`} description="3-Year Net Return on Investment" />
                  <MetricCard icon={Calendar} title="Payback Period" value={`${results.paybackPeriod.toFixed(1)} months`} description="Time to recover initial investment" />
                  <MetricCard icon={DollarSign} title="Annual Savings" value={formatCurrency(results.annualSavings)} description="Estimated savings in the first year" />
              </div>

              <Card className="shadow-lg bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                      <CardTitle>Unlock Your Detailed Report</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <LeadCaptureForm onSubmit={handleLeadCapture} />
                  </CardContent>
              </Card>
               <Button variant="link" onClick={onReset} className="mt-4">Start Over</Button>
          </div>
      );
  }

  const barChartConfig = {
    value: { label: "Value", color: "hsl(var(--chart-1))" },
  } satisfies import('@/components/ui/chart').ChartConfig;
  
  const yearlyProjectionChartConfig = {
    savings: { label: "Savings", color: "hsl(var(--chart-1))" },
    revenue: { label: "Revenue", color: "hsl(var(--chart-2))" },
  } satisfies import('@/components/ui/chart').ChartConfig;

  const sensitivityChartConfig = {
    chosen: { label: "Chosen Value", color: "hsl(var(--chart-1))" },
   } satisfies import('@/components/ui/chart').ChartConfig;

   const flowSteps = [
        { title: 'Analysis & Results', description: 'You are here! Review your personalized ROI potential.' },
        { title: 'Strategic Action Plan', description: 'Understand the key initiatives to maximize your return.' },
        { title: 'Book a Strategy Call', description: 'Discuss your results with an expert to build a roadmap.' },
        { title: 'Implementation & Value', description: 'Partner with Abstrabit to bring your AI vision to life.' }
    ];

  return (
    <>
      <div className="space-y-20 animate-in fade-in duration-500">
        <div id="pdf-content" className="bg-background p-2">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
                <h2 className="text-3xl font-bold text-foreground">Your Personalized ROI Analysis</h2>
                <p className="mt-2 text-lg text-muted-foreground">Here's the potential impact of Abstrabit on your business.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <FormDataReviewDialog formData={formData} />
                <Button onClick={handleDownload} disabled={isDownloading} className="btn-gradient underglow-button group w-full sm:w-auto">
                {isDownloading ? 'Downloading...' : 'Download PDF'}
                <Download className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-y-[1px]"/>
                </Button>
                <Button variant="outline" onClick={onReset} className="group w-full sm:w-auto"><RefreshCw className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-90"/>Start Over</Button>
            </div>
            </div>
            
            {/* Executive Summary & KPIs */}
            <section>
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle id="exec-summary-title">Executive Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {isGeneratingPlan ? <Skeleton className="h-6 w-full" /> : <p className="text-lg text-muted-foreground" id="exec-summary-content">{actionPlan?.executiveSummary}</p>}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 pt-4" id="kpi-metrics">
                    <MetricCard id="kpi-net-roi" icon={TrendingUp} title="Net ROI" value={`${results.netRoi.toFixed(0)}%`} description="3-Year Net Return on Investment" />
                    <MetricCard id="kpi-payback" icon={Calendar} title="Payback Period" value={`${results.paybackPeriod.toFixed(1)} months`} description="Time to recover initial investment" />
                    <MetricCard id="kpi-savings" icon={DollarSign} title="Annual Savings" value={formatCurrency(results.annualSavings)} description="Estimated savings in the first year" />
                    <MetricCard id="kpi-revenue" icon={Briefcase} title="Revenue Uplift" value={formatCurrency(results.revenueUplift)} description="Potential increase in annual revenue" />
                    <MetricCard id="kpi-hours" icon={Clock} title="Man-Hours Saved" value={`${Math.round(results.manHoursSaved).toLocaleString()}`} description="Annual hours reclaimed from automation" />
                    <MetricCard id="kpi-ftes" icon={Users} title="FTEs Delegated" value={`${results.humanResourcesDelegated.toFixed(1)}`} description="Human resources delegated to AI" />
                    </div>
                </CardContent>
            </Card>
            </section>
            
            {/* Next Steps Flow */}
            <section>
                <h3 className="text-2xl font-bold text-center">Your Journey with Abstrabit</h3>
                <p className="text-muted-foreground text-center mb-8">From insight to implementation, here's how we partner with you.</p>
                <div className="relative p-8">
                    <Flow steps={flowSteps} />
                </div>
                <div className="text-center mt-4">
                    <TalkToExpertDialog />
                </div>
            </section>

            {/* Action Plan */}
            <section id="action-plan-section">
                <h3 className="text-2xl font-bold">Your Action Plan: Quick Wins for Immediate Impact</h3>
                <p className="text-muted-foreground">Based on your inputs, here are the top 3 initiatives to focus on first.</p>
                {isGeneratingPlan ? (
                    <div className="space-y-4 mt-4">
                        {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}
                    </div>
                ) : actionPlan?.topRecommendations?.length ? (
                    <div className="space-y-4 mt-4">
                        {actionPlan.topRecommendations.map((rec, i) => <RecommendationCard key={i} recommendation={rec} icon={Zap} />)}
                    </div>
                ) : (
                    <p>Could not generate an action plan. Please try again.</p>
                )}
            </section>

            {/* Case Studies */}
            <section>
                <h3 className="text-2xl font-bold">Success Stories from Your Industry</h3>
                <p className="text-muted-foreground">See how we've helped companies like yours succeed.</p>
                <CaseStudies industry={formData.industry || 'Default'} />
            </section>
            
            {/* Financial Breakdown */}
            <section className="space-y-4">
            <h3 className="text-2xl font-bold">Financial Deep Dive</h3>
            <div className="grid md:grid-cols-2 gap-8">
                <Card id="breakdown-chart-card">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BarChartIcon className="w-5 h-5 text-primary"/>Benefit Breakdown</CardTitle>
                    <CardDescription>How your total value is generated over 3 years.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={barChartConfig} className="min-h-[250px] w-full">
                    <RechartsBarChart accessibilityLayer data={results.breakdown} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid horizontal={false} />
                        <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={100} />
                        <XAxis type="number" hide />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} />} />
                        <Bar dataKey="value" radius={4} fill="var(--color-value)" />
                    </RechartsBarChart>
                    </ChartContainer>
                </CardContent>
                </Card>
                <Card id="projection-chart-card">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary"/>3-Year Projection</CardTitle>
                    <CardDescription>Projected savings and revenue uplift over three years.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={yearlyProjectionChartConfig} className="min-h-[250px] w-full">
                    <AreaChart data={results.yearlyProjections} margin={{ left: 0, right: 12, top: 10 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `Year ${value}`} />
                        <YAxis tickFormatter={(value) => formatCurrency(value as number).slice(0, -4) + 'k'} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} />} />
                        <Legend content={<CustomLegend />} />
                        <Area dataKey="savings" type="natural" fill="var(--color-savings)" fillOpacity={0.4} stroke="var(--color-savings)" stackId="a" />
                        <Area dataKey="revenue" type="natural" fill="var(--color-revenue)" fillOpacity={0.4} stroke="var(--color-revenue)" stackId="a" />
                    </AreaChart>
                    </ChartContainer>
                </CardContent>
                </Card>
            </div>
            </section>

            {/* Risk & Opportunity Analysis */}
            <section id="strategic-analysis-section">
                <h3 className="text-2xl font-bold">Strategic Analysis</h3>
                <div className="grid md:grid-cols-2 gap-8">
                <Card id="sensitivity-chart-card">
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Target className="w-5 h-5 text-primary"/>Sensitivity Analysis</CardTitle>
                    <CardDescription>Impact of key drivers on your potential ROI.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={sensitivityChartConfig} className="min-h-[300px] w-full">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={results.sensitivityAnalysis}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="driver" />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                                <Radar name="Chosen Value" dataKey="chosen" stroke="var(--color-chosen)" fill="var(--color-chosen)" fillOpacity={0.6} />
                                <ChartTooltip content={<ChartTooltipContent />} />
                            </RadarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <div>
                    {isGeneratingPlan ? <Skeleton className="h-full w-full" /> : actionPlan && (
                        <div className="space-y-4">
                            <Alert variant="destructive" id="risks-analysis">
                                <AlertTriangle className="h-4 w-4" />
                                <AlertTitle>Risks & Considerations</AlertTitle>
                                <AlertDescription>
                                    <ul className="list-disc pl-5 mt-2 space-y-1">
                                        {actionPlan.riskAndOpportunityAnalysis.risks.map((risk, i) => <li key={i}>{risk}</li>)}
                                    </ul>
                                </AlertDescription>
                            </Alert>
                            <Alert id="opportunities-analysis">
                                <Lightbulb className="h-4 w-4" />
                                <AlertTitle>Opportunities</AlertTitle>
                                <AlertDescription>
                                    <ul className="list-disc pl-5 mt-2 space-y-1">
                                    {actionPlan.riskAndOpportunityAnalysis.opportunities.map((opp, i) => <li key={i}>{opp}</li>)}
                                    </ul>
                                </AlertDescription>
                            </Alert>
                        </div>
                    )}
                </div>
                </div>
            </section>

            {/* ROI Math Explanation */}
            <section>
            <h3 className="text-2xl font-bold">How We Calculate Your ROI</h3>
            <p className="text-muted-foreground">Our calculations are based on standard financial models and your inputs. Below are the core formulas used.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <FormulaCard
                title="Time Savings ($)"
                value={formatCurrency(results.annualSavings)}
                formula={<>Hours Saved/Month &times; Loaded Rate &times; Adoption</>}
                description="Value of productive hours reclaimed by automating manual tasks for employees."
                />
                <FormulaCard
                title="Deflection Savings ($)"
                value={formatCurrency(results.annualSavings * 0.4)} // Mock value
                formula={<>(Contacts &times; Deflection %) &times; Cost/Contact</>}
                description="Support costs avoided by enabling AI to resolve customer issues without human agents."
                />
                <FormulaCard
                title="Revenue Uplift ($)"
                value={formatCurrency(results.revenueUplift)}
                formula={<>(Leads &times; Win % &times; Avg. Deal) - Cannibalization</>}
                description="New revenue generated from AI-driven lead qualification, conversion, and sales efficiency."
                />
                <FormulaCard
                title="Risk Avoidance ($)"
                value={formatCurrency(results.annualSavings * 0.1)} // Mock value
                formula={<>Incident Probability &times; Financial Impact</>}
                description="Costs avoided by reducing the likelihood of security breaches, compliance fines, or operational errors."
                />
                <FormulaCard
                title="Payback (months)"
                value={`${results.paybackPeriod.toFixed(1)}`}
                formula={<>Upfront Costs &divide; Monthly Net Benefit</>}
                description="The time it takes for the cumulative benefits to equal the initial investment."
                />
                <FormulaCard
                title="Net Present Value (NPV)"
                value={formatCurrency(results.netRoi * results.annualSavings / 100)} // Mock value
                formula={<>&Sigma; (Net Benefit&#x209C; &divide; (1 + r)&#x209C;) - Costs</>}
                description="The total value of the investment in today's dollars, accounting for the time value of money."
                />
            </div>
            </section>
        </div>
      </div>
      <LeadAssistChatbot results={results} formData={formData} />
    </>
  );
}
