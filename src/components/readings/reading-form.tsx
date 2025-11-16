'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { subscribers, averageConsumption } from '@/lib/data';
import { flagAnomalousMeterReadings } from '@/ai/flows/flag-anomalous-meter-readings';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';

const formSchema = z.object({
  subscriberId: z.string().min(1, 'الرجاء اختيار مشترك'),
  readingValue: z.coerce.number().min(1, 'الرجاء إدخال قراءة صحيحة'),
});

type AnomalyResult = {
    isAnomalous: boolean;
    explanation: string;
}

export function ReadingForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [anomalyResult, setAnomalyResult] = useState<AnomalyResult | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        subscriberId: '',
        readingValue: 0,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnomalyResult(null);

    const subscriber = subscribers.find(s => s.id === values.subscriberId);
    if (!subscriber) {
        toast({ title: 'خطأ', description: 'لم يتم العثور على المشترك', variant: 'destructive' });
        setIsLoading(false);
        return;
    }

    const meterReadingsData = JSON.stringify([
        { meterId: subscriber.meterNumber, readingValue: subscriber.lastReading, timestamp: subscriber.lastReadingDate },
        { meterId: subscriber.meterNumber, readingValue: values.readingValue, timestamp: new Date().toISOString().split('T')[0] },
    ]);

    try {
        const result = await flagAnomalousMeterReadings({
            meterReadingsData,
            averageConsumption,
        });
        setAnomalyResult(result);
        if (result.isAnomalous) {
            toast({ 
                title: 'تنبيه: قراءة شاذة', 
                description: 'تم العثور على شذوذ في القراءة المدخلة.',
                variant: 'destructive',
             });
        } else {
             toast({
                title: 'تم حفظ القراءة بنجاح',
                description: 'القراءة المدخلة تبدو طبيعية.',
                className: 'bg-success text-success-foreground'
            });
        }
    } catch (error) {
        console.error(error);
        toast({ title: 'فشل تحليل القراءة', description: 'حدث خطأ أثناء التواصل مع خدمة الذكاء الاصطناعي', variant: 'destructive' });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="subscriberId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>المشترك</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر مشتركًا" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {subscribers.map((subscriber) => (
                    <SelectItem key={subscriber.id} value={subscriber.id}>
                      {subscriber.name} ({subscriber.meterNumber})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="readingValue"
          render={({ field }) => (
            <FormItem>
              <FormLabel>قراءة العداد الجديدة</FormLabel>
              <FormControl>
                <Input type="number" placeholder="مثال: 1250" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {anomalyResult && (
            <Alert variant={anomalyResult.isAnomalous ? 'destructive' : 'default'} className={!anomalyResult.isAnomalous ? 'bg-success/20 border-success/50' : ''}>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{anomalyResult.isAnomalous ? 'تنبيه: قراءة شاذة' : 'القراءة طبيعية'}</AlertTitle>
                <AlertDescription>
                    {anomalyResult.explanation}
                </AlertDescription>
            </Alert>
        )}
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
          حفظ القراءة
        </Button>
      </form>
    </Form>
  );
}