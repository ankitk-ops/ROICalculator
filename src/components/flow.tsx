'use client';

import * as React from 'react';
import { FileText, Lightbulb, TrendingUp, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FlowStep {
    title: string;
    description: string;
}

interface FlowProps {
    steps: FlowStep[];
}

const icons = [FileText, Lightbulb, UserCheck, TrendingUp];

const Flow: React.FC<FlowProps> = ({ steps }) => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center w-full">
            {steps.map((step, index) => {
                const Icon = icons[index % icons.length];
                return (
                    <React.Fragment key={index}>
                        <div className="flex flex-col items-center text-center max-w-xs md:max-w-48 z-10">
                            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary mb-4 text-primary">
                                <Icon className="w-8 h-8" />
                            </div>
                            <h4 className="font-semibold mb-1 text-foreground">{step.title}</h4>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                        </div>
                        {index < steps.length - 1 && (
                            <div className="flex-1 h-px md:h-auto md:w-px bg-border my-4 md:my-0 mx-auto md:mx-0 z-0 hidden md:block" style={{
                                background: 'linear-gradient(to right, hsl(var(--primary)/.2), hsl(var(--primary)), hsl(var(--primary)/.2))',
                                minWidth: '6rem'
                            }}></div>
                        )}
                    </React.Fragment>
                )
            })}
        </div>
    );
};

export default Flow;
