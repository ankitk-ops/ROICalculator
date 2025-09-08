'use client';

import { useState, useRef, useEffect, type FC } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, Send, X, Bot, User, Loader2, Copy, RefreshCw, Mic, ExternalLink, Maximize, Minus } from 'lucide-react';
import { leadAssistChatbot } from '@/ai/flows/lead-assist-chatbot';
import { cn } from '@/lib/utils';
import type { RoiResult, FormData } from '@/app/page';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import { useToast } from '@/hooks/use-toast';

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
};

interface LeadAssistChatbotProps {
    results: RoiResult;
    formData: Partial<FormData>;
}

const LeadAssistChatbot: FC<LeadAssistChatbotProps> = ({ results, formData }) => {
    const { toast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [roiSummary, setRoiSummary] = useState('');
    const [isListening, setIsListening] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);

    const initialMessage: Message = { role: 'assistant', content: "Hello! I see you've received your ROI results. Ask me anything about them, or what your next steps could be." };

    const conversationStarters = [
        "Summarize my results",
        "What are my top recommendations?",
        "How can I book a meeting?"
    ];

    useEffect(() => {
        setMessages([initialMessage]);
    }, [results]);

    useEffect(() => {
        if (isOpen && scrollAreaRef.current) {
             setTimeout(() => {
                const scrollable = scrollAreaRef.current?.parentElement;
                if (scrollable) {
                    scrollable.scrollTo({ top: scrollable.scrollHeight, behavior: 'smooth' });
                }
            }, 100);
        }
    }, [messages, isOpen]);

    useEffect(() => {
        if (results) {
            const summary = `The user's ROI results are as follows:
- Net ROI: ${results.netRoi.toFixed(0)}%
- Payback Period: ${results.paybackPeriod.toFixed(1)} months
- Annual Savings: ${formatCurrency(results.annualSavings)}
- Revenue Uplift: ${formatCurrency(results.revenueUplift)}
- Man-Hours Saved Annually: ${results.manHoursSaved.toFixed(0)}
- Human Resources Delegated to AI: ${results.humanResourcesDelegated.toFixed(1)}
The breakdown of benefits is: ${results.breakdown.map(b => `${b.name}: ${formatCurrency(b.value)}`).join(', ')}.`;
            setRoiSummary(summary);
        }
    }, [results]);
    
    useEffect(() => {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new webkitSpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-US';

            recognition.onresult = (event: any) => {
                let finalTranscript = '';
                let interimTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }
                setInput(input + finalTranscript + interimTranscript);
            };

            recognition.onerror = (event: any) => {
                console.error('Speech recognition error:', event.error);
                toast({ title: "Voice Error", description: `An error occurred: ${event.error}`, variant: "destructive" });
                setIsListening(false);
            };

            recognition.onend = () => {
                setIsListening(false);
            };
            recognitionRef.current = recognition;
        }
    }, [toast, input]);

    const handleVoiceInput = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            if (recognitionRef.current) {
                recognitionRef.current.start();
                setIsListening(true);
            } else {
                toast({ title: "Unsupported", description: "Voice input is not supported in your browser.", variant: "destructive" });
            }
        }
    };

    const processMessage = async (messageContent: string) => {
        if (!messageContent.trim() || !roiSummary) return;

        const userMessage: Message = { role: 'user', content: messageContent };
        const newMessages: Message[] = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            const response = await leadAssistChatbot({ 
                userInput: messageContent, 
                roiSummary,
                history: messages,
                formData: formData,
            });
            const assistantMessage: Message = { role: 'assistant', content: response.chatbotResponse };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error('Lead assist chatbot error:', error);
            const errorMessage: Message = { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSend = () => {
        processMessage(input);
    };

    const handleStartConversation = (text: string) => {
        setInput(text);
        processMessage(text);
    };

    const clearChat = () => {
        setMessages([initialMessage]);
    }

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({ title: "Copied!", description: "Assistant's response has been copied to your clipboard." });
    }

    return (
        <>
            <Button
                className={cn(
                    "fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50 transition-all duration-300 ease-in-out hover:scale-110 flex items-center justify-center",
                    "btn-gradient text-white"
                )}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Results Assistant Chat"
            >
                {isOpen ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
            </Button>
            
            <div className={cn(
                "fixed bottom-24 right-6 z-50 transition-all duration-300 ease-in-out",
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none",
                isFullScreen 
                    ? "w-[calc(100vw-3rem)] h-[calc(100vh-7.5rem)]" 
                    : "w-80 md:w-96 h-[70vh] max-h-[700px]"
            )}>
                <Card className="h-full w-full flex flex-col shadow-2xl bg-card/80 backdrop-blur-sm rounded-xl">
                    <CardHeader className="flex flex-row items-center justify-between border-b">
                       <div className="flex items-center gap-3">
                         <Bot className="h-8 w-8 text-primary" />
                         <div>
                            <CardTitle>Results Assistant</CardTitle>
                            <CardDescription>Discuss your ROI analysis.</CardDescription>
                         </div>
                       </div>
                       <div className="flex items-center">
                          <Button variant="ghost" size="icon" onClick={() => setIsFullScreen(!isFullScreen)}>
                            {isFullScreen ? <Minus className="h-5 w-5"/> : <Maximize className="h-5 w-5"/>}
                           </Button>
                           <Button variant="ghost" size="icon" onClick={clearChat}><RefreshCw className="h-5 w-5"/></Button>
                       </div>
                    </CardHeader>
                    <CardContent className="flex-grow overflow-hidden p-0">
                        <ScrollArea className="h-full" ref={scrollAreaRef}>
                            <div className="space-y-6 p-4">
                                {messages.map((message, index) => (
                                    <div key={index} className={cn('flex gap-3 items-start', message.role === 'user' ? 'justify-end' : 'justify-start')}>
                                        {message.role === 'assistant' && <div className="bg-primary/20 text-primary p-2 rounded-full flex-shrink-0"><Bot className="h-5 w-5"/></div>}
                                        <div className={cn(
                                            'max-w-[85%] rounded-lg px-3 py-2 text-sm group relative prose prose-sm dark:prose-invert break-words', 
                                            message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                                        )}>
                                            <ReactMarkdown 
                                                rehypePlugins={[rehypeHighlight]}
                                                components={{ a: ({node, ...props}) => <a {...props} target="_blank" rel="noopener noreferrer" className="text-primary underline" /> }}
                                            >
                                                {message.content}
                                            </ReactMarkdown>
                                            {message.role === 'assistant' && (
                                                <Button size="icon" variant="ghost" className="absolute -right-10 top-0 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard(message.content)}>
                                                    <Copy className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>
                                        {message.role === 'user' && <div className="bg-muted p-2 rounded-full flex-shrink-0"><User className="h-5 w-5"/></div>}
                                    </div>
                                ))}
                                
                                {messages.length === 1 && (
                                    <div className="space-y-2 text-center">
                                        <p className="text-xs text-muted-foreground">Or try one of these:</p>
                                        <div className="flex flex-wrap gap-2 justify-center">
                                            {conversationStarters.map(q => (
                                                <Button key={q} variant="outline" size="sm" onClick={() => handleStartConversation(q)}>{q}</Button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {isLoading && (
                                    <div className="flex gap-3 items-start justify-start">
                                        <div className="bg-primary/20 text-primary p-2 rounded-full flex-shrink-0"><Bot className="h-5 w-5"/></div>
                                        <p className="max-w-[85%] rounded-lg px-3 py-2 text-sm bg-muted flex items-center">
                                            <Loader2 className="h-4 w-4 animate-spin"/>
                                        </p>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </CardContent>
                    <div className="p-4 border-t bg-background/50 rounded-b-xl">
                        <div className="relative">
                            <Input 
                                placeholder="Type or click the mic..." 
                                value={input} 
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                                disabled={isLoading}
                                className="pr-20"
                            />
                             <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                                <Button size="icon" variant="ghost" onClick={handleVoiceInput} disabled={isLoading} className={cn(isListening && "text-destructive")}>
                                    <Mic className={cn("h-4 w-4", isListening && "animate-pulse")} />
                                </Button>
                                <Button size="icon" className="h-8 w-8 btn-gradient" onClick={handleSend} disabled={isLoading}>
                                    <Send className="h-4 w-4 text-white" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </>
    );
};

export default LeadAssistChatbot;
