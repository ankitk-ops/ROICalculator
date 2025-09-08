'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { caseStudiesData, type CaseStudy } from '@/lib/case-studies-data';
import Image from "next/image";
import { Badge } from "./ui/badge";

const CaseStudyCard: React.FC<{ caseStudy: CaseStudy }> = ({ caseStudy }) => {
    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <div className="relative h-40 w-full mb-4 rounded-t-lg overflow-hidden">
                     <Image src={caseStudy.imageUrl} alt={caseStudy.client} fill style={{ objectFit: 'cover' }} data-ai-hint="case study" />
                </div>
                <CardTitle>{caseStudy.client}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between">
                <div>
                    <p className="text-sm font-semibold text-primary">Challenge:</p>
                    <p className="text-sm text-muted-foreground mb-4">{caseStudy.challenge}</p>
                    <p className="text-sm font-semibold text-primary">Solution:</p>
                    <p className="text-sm text-muted-foreground mb-4">{caseStudy.solution}</p>
                </div>
                <div>
                    <p className="text-sm font-semibold text-primary mb-2">Key Results:</p>
                    <div className="flex flex-wrap gap-2">
                        {caseStudy.results.map(result => (
                            <Badge key={result.metric} variant="secondary" className="flex items-center gap-1.5">
                                <result.icon className="h-4 w-4 text-green-500" />
                                <div>
                                    <span className="font-bold">{result.value}</span>
                                    <span className="text-muted-foreground ml-1">{result.metric}</span>
                                </div>
                            </Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

interface CaseStudiesProps {
  industry: string;
}

export default function CaseStudies({ industry }: CaseStudiesProps) {
  const relevantStudies = caseStudiesData[industry] || caseStudiesData['Default'];
  
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {relevantStudies.map((study, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1 h-full">
              <CaseStudyCard caseStudy={study} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
