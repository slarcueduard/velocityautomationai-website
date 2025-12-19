'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Mail, Send, Radio, Signal, Globe, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLocale } from "@/hooks/use-locale";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message is too short"),
});

export function ContactForm({ initialMessage }: { initialMessage?: string }) {
  const { toast } = useToast();
  const { t } = useLocale();
  const [isActive, setIsActive] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: initialMessage || "" },
  });

  useEffect(() => {
    if (initialMessage) {
      form.setValue("message", initialMessage);
      setIsActive(true);
      document.getElementById('contact-form-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [initialMessage, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast({ title: "Message Sent", description: "We'll get back to you shortly." });
    form.reset();
  }

  return (
    <section id="contact-us" className="w-full py-20 bg-black relative overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-blue-900/10 blur-[120px] rounded-full"></div>
         <div className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] bg-purple-900/10 blur-[120px] rounded-full"></div>
      </div>

      {/* CONTAINER IDENTIC CU HOW-IT-WORKS */}
      <div className="container px-4 mx-auto relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* --- PARTEA STANGA (Info) - 40% --- */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 w-fit rounded-full bg-emerald-950/30 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              SYSTEMS ONLINE
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.contactForm.title}</h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">{t.contactForm.description}</p>

            <div className="grid gap-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400"><Mail className="w-6 h-6"/></div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Email</div>
                  <div className="text-white font-mono">contact@velocityautomationai.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400"><Globe className="w-6 h-6"/></div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Global</div>
                  <div className="text-white">Remote-First Operations</div>
                </div>
              </div>
            </div>
          </div>

          {/* --- PARTEA DREAPTA (Formular) - 60% --- */}
          <div className="w-full lg:w-7/12" id="contact-form-panel">
            <div className={`relative w-full p-1 rounded-2xl bg-gradient-to-b from-indigo-500/20 to-purple-500/20 ${isActive ? 'ring-2 ring-indigo-500' : ''}`}>
              <div className="bg-[#0a0a0a] rounded-xl p-6 md:p-10 border border-white/10">
                <h3 className="text-white font-mono text-sm mb-8 border-b border-white/10 pb-4">INITIATE PROTOCOL</h3>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-500 text-xs font-bold uppercase">Name</FormLabel>
                          <FormControl><Input {...field} placeholder="John Doe" className="bg-black/50 border-white/10 h-12 text-white" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-500 text-xs font-bold uppercase">Email</FormLabel>
                          <FormControl><Input {...field} placeholder="john@company.com" className="bg-black/50 border-white/10 h-12 text-white" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-500 text-xs font-bold uppercase">Message</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="How can we help?" className="bg-black/50 border-white/10 min-h-[150px] text-white resize-none p-4" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <Button type="submit" disabled={form.formState.isSubmitting} className="w-full h-14 bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-bold shadow-lg">
                      {form.formState.isSubmitting ? <Loader2 className="animate-spin mr-2" /> : <Send className="mr-2" />}
                      Send Message
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}