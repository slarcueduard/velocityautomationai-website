'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Loader2,
  Wand2,
  ArrowRight,
  Cpu,
  MessageSquare,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { suggestAutomationSolutions } from '@/ai/flows/suggest-automation-solutions';
import { analyzeAndReasonSolution } from '@/ai/flows/analyze-and-reason-solution';
import { useLocale } from '@/hooks/use-locale';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  FormLabel
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Input } from './ui/input';
import { useRouter } from 'next/navigation'; // Pentru scroll/navigare

type SolutionResult = {
  solutions: string[];
  justification: string;
  questions: string[];
};

const formSchema = z.object({
  businessChallenge: z.string().min(20, {
    message: 'Please describe your challenge in at least 20 characters.',
  }),
});

const refinementSchema = z.object({
  selectedQuestion: z.string(),
  answer: z.string().min(3, { message: 'Please provide a brief answer.' }),
});

type SolutionFinderProps = {
  onFinalSolutionGenerated: (solutionText: string) => void;
};

export default function SolutionFinder({ onFinalSolutionGenerated }: SolutionFinderProps) {
  const [step, setStep] = useState<'initial' | 'refining' | 'final'>('initial');
  const [initialResult, setInitialResult] = useState<SolutionResult | null>(null);
  const [finalResult, setFinalResult] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useLocale();
  const resultsRef = useRef<HTMLDivElement>(null);
  const router = useRouter(); // Hook pentru navigare

  const initialForm = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { businessChallenge: '' },
  });

  const refinementForm = useForm<z.infer<typeof refinementSchema>>({
    resolver: zodResolver(refinementSchema),
    defaultValues: { selectedQuestion: '', answer: '' },
  });

  useEffect(() => {
    if ((initialResult || finalResult || error) && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [initialResult, finalResult, error]);

  // --- LOGICA AI (Păstrată Intactă) ---
  const handleInitialSubmit = async (values: z.infer<typeof formSchema>) => {
    setError(null);
    setInitialResult(null);
    setFinalResult(null);
    setIsLoading(true);
    setStep('initial');

    try {
      const initialSolutions = await suggestAutomationSolutions({
        businessChallenge: values.businessChallenge,
      });
      
      if (!initialSolutions.suggestedSolutions || initialSolutions.suggestedSolutions.length === 0) {
        throw new Error('Could not generate suggestions.');
      }
      
      const { justification } = await analyzeAndReasonSolution({
        businessChallenge: values.businessChallenge,
        suggestedSolutions: initialSolutions.suggestedSolutions,
      });

      if (justification.includes("I can only help with business automation challenges")) {
        setError(justification);
        setIsLoading(false);
        return;
      }

      setInitialResult({
        solutions: initialSolutions.suggestedSolutions,
        justification,
        questions: initialSolutions.clarifyingQuestions,
      });
      
      if (initialSolutions.clarifyingQuestions.length > 0) {
        setStep('refining');
        refinementForm.reset({ selectedQuestion: initialSolutions.clarifyingQuestions[0] });
      } else {
        setStep('final');
        setFinalResult(initialSolutions.suggestedSolutions);
      }

    } catch (e: any) {
      console.error(e);
      setError(e.message && e.message.includes('overloaded') ? t.solutionFinder.errorHighDemand : t.solutionFinder.errorGeneral);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefinementSubmit = async (values: z.infer<typeof refinementSchema>) => {
    setError(null);
    setIsLoading(true);

    try {
      const userChallenge = initialForm.getValues('businessChallenge');
      const finalResponse = await suggestAutomationSolutions({
        businessChallenge: userChallenge,
        question: values.selectedQuestion,
        answer: values.answer,
      });
      setFinalResult(finalResponse.suggestedSolutions);
      setStep('final');
      
      // --- AICI PREGĂTIM TEXTUL PENTRU FORMULAR ---
      const solutionText = `My business challenge: "${userChallenge}"\n\nAI Solution Proposal:\n${finalResponse.suggestedSolutions.map(s => `- ${s}`).join('\n')}`;
      onFinalSolutionGenerated(solutionText); 

    } catch (e: any) {
      console.error(e);
      setError(e.message && e.message.includes('overloaded') ? t.solutionFinder.errorHighDemand : t.solutionFinder.errorGeneral);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep('initial');
    setInitialResult(null);
    setFinalResult(null);
    setError(null);
    initialForm.reset();
    refinementForm.reset();
    onFinalSolutionGenerated("");
  };

  // --- FUNCTIONALITATE NOUA: COPY & GO TO CONTACT ---
  const handleCopyToContact = () => {
    if (!finalResult) return;
    
    const userChallenge = initialForm.getValues('businessChallenge');
    const solutionText = `My Challenge: "${userChallenge}"\n\nGenerated AI Solutions:\n${finalResult.map(s => `- ${s}`).join('\n')}`;
    
    // Trimitem textul către componenta părinte (care probabil îl pune în state)
    onFinalSolutionGenerated(solutionText);

    // Opțional: Navigăm manual la ancora #contact
    const contactSection = document.getElementById('contact-us');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="ai-tool" className="relative py-24 bg-[#020617] overflow-hidden">
      {/* Background Tech Effect */}
      <div className="absolute inset-0 w-full h-full">
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
         <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="container relative z-10 px-4 mx-auto max-w-5xl">
        
        {/* --- HEADER MODERN --- */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Cpu className="w-6 h-6 text-cyan-400 animate-pulse mr-2" />
            <span className="text-sm font-mono text-cyan-400">AI ENGINE v2.0</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.solutionFinder.title}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t.solutionFinder.subtitle}
          </p>
        </div>

        {/* --- INPUT CARD (Terminal Style) --- */}
        <div className="w-full mx-auto mb-10">
          {step === 'initial' && (
            <div className="relative group">
               <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
               <div className="relative bg-[#0f172a] border border-white/10 rounded-xl p-1">
                 <div className="bg-[#020617] rounded-lg p-6 md:p-8">
                    <Form {...initialForm}>
                      <form onSubmit={initialForm.handleSubmit(handleInitialSubmit)} className="space-y-6">
                        <FormField
                          control={initialForm.control}
                          name="businessChallenge"
                          render={({ field }) => (
                            <FormItem>
                              <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs font-mono">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <span>user@velocity-ai:~$ describe_challenge</span>
                              </div>
                              <FormControl>
                                <Textarea
                                  placeholder={t.solutionFinder.formPlaceholder}
                                  rows={4}
                                  className="bg-transparent border-white/20 text-white placeholder:text-gray-600 focus:border-indigo-500 focus:ring-0 text-lg resize-none font-light"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-red-400" />
                            </FormItem>
                          )}
                        />
                        <Button
                          type="submit"
                          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium h-12 text-lg shadow-[0_0_20px_rgba(79,70,229,0.3)]"
                          disabled={isLoading}
                        >
                          {isLoading ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          ) : (
                            <Wand2 className="mr-2 h-5 w-5" />
                          )}
                          {t.solutionFinder.buttonText}
                        </Button>
                      </form>
                    </Form>
                 </div>
               </div>
            </div>
          )}
        </div>

        {/* --- RESULTS SECTION --- */}
        <div ref={resultsRef} className="w-full">
          
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12 animate-pulse">
              <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
              <p className="text-indigo-400 font-mono text-sm">{t.solutionFinder.loading}</p>
            </div>
          )}

          {error && (
             <Alert variant="destructive" className="bg-red-950/50 border-red-900 text-red-200 mb-6">
              <AlertTitle>{t.solutionFinder.errorTitle}</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
               <Button variant="outline" size="sm" onClick={handleReset} className="mt-4 border-red-800 hover:bg-red-900 text-red-200">Try again</Button>
            </Alert>
          )}

          {initialResult && !isLoading && (
            <div className="animate-in slide-in-from-bottom-4 duration-700">
              
              {/* PASUL 2: REFINARE (Întrebări) */}
              {step !== 'final' ? (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                  {/* Rezumat Stânga */}
                  <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm h-fit">
                    <h3 className="flex items-center text-lg font-semibold text-white mb-4">
                      <MessageSquare className="w-5 h-5 mr-2 text-indigo-400" />
                      Analysis
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {initialResult.justification}
                    </p>
                    <div className="border-t border-white/10 pt-4">
                       <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Initial Ideas</p>
                       <ul className="space-y-2">
                        {initialResult.solutions.slice(0, 2).map((s, i) => (
                          <li key={i} className="flex items-start text-sm text-gray-300">
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                            {s}
                          </li>
                        ))}
                       </ul>
                    </div>
                  </div>

                  {/* Formular Dreapta */}
                  <div className="lg:col-span-3 bg-indigo-950/30 border border-indigo-500/30 rounded-xl p-6 md:p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                      <Cpu className="w-24 h-24 text-indigo-500" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2 relative z-10">
                      {t.solutionFinder.resultsQuestionsTitle}
                    </h3>
                    <p className="text-indigo-200/70 text-sm mb-6 relative z-10">
                      The AI needs one more detail to finalize the strategy.
                    </p>

                    <Form {...refinementForm}>
                      <form onSubmit={refinementForm.handleSubmit(handleRefinementSubmit)} className="space-y-6 relative z-10">
                        <FormField
                          control={refinementForm.control}
                          name="selectedQuestion"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-3">
                                  {initialResult.questions.map((q, i) => (
                                    <FormItem key={i} className="flex items-center space-x-3 space-y-0 bg-black/20 p-3 rounded-lg border border-white/5 hover:border-indigo-500/50 transition-colors cursor-pointer">
                                      <FormControl>
                                        <RadioGroupItem value={q} className="border-indigo-400 text-indigo-400" />
                                      </FormControl>
                                      <FormLabel className="text-gray-200 cursor-pointer font-normal flex-1">{q}</FormLabel>
                                    </FormItem>
                                  ))}
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={refinementForm.control}
                          name="answer"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder={t.solutionFinder.answerPlaceholder} {...field} className="bg-black/30 border-white/10 text-white h-12 focus:border-indigo-500" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-500 h-12 text-lg">
                          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : "Generare Soluție Finală"}
                        </Button>
                      </form>
                    </Form>
                  </div>
                </div>
              ) : (
                /* PASUL 3: SOLUȚIA FINALĂ */
                finalResult && (
                  <div className="max-w-3xl mx-auto bg-gradient-to-b from-gray-900 to-black border border-emerald-500/30 rounded-2xl p-1 overflow-hidden shadow-[0_0_50px_-10px_rgba(16,185,129,0.1)]">
                    <div className="bg-[#020617] rounded-xl p-8 md:p-10 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 mb-6">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      </div>
                      
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
                        {t.solutionFinder.finalSolutionTitle}
                      </h3>

                      <div className="text-left bg-white/5 rounded-xl p-6 mb-8 border border-white/10">
                        <ul className="space-y-4">
                          {finalResult.map((solution, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <ArrowRight className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                              <span className="text-gray-300 leading-relaxed">{solution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* BUTOANE DE ACTIUNE FINALĂ */}
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button 
                          onClick={handleCopyToContact}
                          size="lg"
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-6 text-lg shadow-lg shadow-emerald-500/20"
                        >
                          {t.solutionFinder.resultsCta || "Implement This Solution"}
                        </Button>
                        
                        <Button variant="outline" onClick={handleReset} className="border-white/10 text-gray-400 hover:text-white hover:bg-white/5 py-6">
                          <RefreshCw className="w-4 h-4 mr-2" /> Start Over
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}