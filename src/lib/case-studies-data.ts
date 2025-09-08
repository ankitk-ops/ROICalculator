import type { LucideIcon } from "lucide-react";
import { TrendingUp, Clock, ShieldCheck, Zap } from 'lucide-react';

export interface CaseStudy {
  client: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
    icon: LucideIcon;
  }[];
  imageUrl: string;
}

export const caseStudiesData: Record<string, CaseStudy[]> = {
  BFSI: [
    {
      client: "FinSecure Bank",
      challenge: "High operational costs and slow response times in their customer service department due to overwhelming call volumes.",
      solution: "Implemented an AI-powered Voice Agent to handle common customer queries, account management tasks, and fraud detection, deflecting 50% of calls from human agents.",
      results: [
        { metric: "Reduction in OpEx", value: "35%", icon: TrendingUp },
        { metric: "Avg. Handle Time", value: "-40s", icon: Clock },
        { metric: "Fraud Detection", value: "+60%", icon: ShieldCheck },
      ],
      imageUrl: "https://picsum.photos/600/400?random=1",
    },
  ],
  Healthcare: [
    {
      client: "CareWell Hospitals",
      challenge: "Inefficient patient data management and tedious manual administrative tasks leading to clinician burnout.",
      solution: "Developed a workflow automation platform that integrated with their EHR system, automating appointment scheduling, billing, and patient record updates.",
      results: [
        { metric: "Admin Tasks Automated", value: "70%", icon: Zap },
        { metric: "Patient Wait Times", value: "-25%", icon: Clock },
        { metric: "Data Accuracy", value: "+98%", icon: ShieldCheck },
      ],
      imageUrl: "https://picsum.photos/600/400?random=2",
    },
  ],
  "Retail/eCom": [
    {
      client: "ShopSphere Online",
      challenge: "High cart abandonment rates and low customer engagement due to a generic shopping experience.",
      solution: "Deployed AI-powered chatbots and a recommendation engine that provided personalized product suggestions and 24/7 customer support.",
      results: [
        { metric: "Conversion Rate", value: "+22%", icon: TrendingUp },
        { metric: "Cart Abandonment", value: "-18%", icon: Zap },
        { metric: "Support Tickets", value: "-40%", icon: Clock },
      ],
      imageUrl: "https://picsum.photos/600/400?random=3",
    },
  ],
  SaaS: [
     {
      client: "InnovateCloud",
      challenge: "Slow lead qualification process and difficulty scaling their sales outreach efforts effectively.",
      solution: "Integrated an AI Sales Agent into their CRM to automatically qualify leads, score prospects, and draft personalized outreach emails.",
      results: [
        { metric: "Sales Qualified Leads", value: "+45%", icon: TrendingUp },
        { metric: "Sales Cycle Length", value: "-15%", icon: Clock },
        { metric: "Outreach Efficiency", value: "3x", icon: Zap },
      ],
      imageUrl: "https://picsum.photos/600/400?random=4",
    },
  ],
  Default: [
      {
      client: "Global Logistics Inc.",
      challenge: "Complex supply chain management with inefficiencies in route planning and documentation.",
      solution: "We built a custom AI-powered app that optimized delivery routes in real-time and automated the generation of shipping documentation.",
      results: [
        { metric: "Fuel Costs", value: "-12%", icon: TrendingUp },
        { metric: "Delivery Times", value: "-20%", icon: Clock },
        { metric: "Paperwork Errors", value: "-95%", icon: ShieldCheck },
      ],
      imageUrl: "https://picsum.photos/600/400?random=5",
    },
     {
      client: "Tech Solutions Co.",
      challenge: "Employees spent hours searching for internal information across disparate systems, hindering productivity.",
      solution: "Deployed an enterprise-grade Knowledge Assistant that provided a single, intelligent search interface for all internal documents and databases.",
      results: [
        { metric: "Productivity", value: "+18%", icon: Zap },
        { metric: "Info Retrieval Time", value: "-80%", icon: Clock },
        { metric: "Onboarding Time", value: "-30%", icon: TrendingUp },
      ],
      imageUrl: "https://picsum.photos/600/400?random=6",
    },
  ]
};
