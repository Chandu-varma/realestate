'use client';

import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import PageHeader from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const careerFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  resume: z.any().refine((files) => files?.length == 1, 'Resume is required.'),
  message: z.string().optional(),
});

type CareerFormInputs = z.infer<typeof careerFormSchema>;

const openPositions = [
    { title: "Sales Executive – Guntur", description: "Dynamic and target-driven sales professional to manage client relationships and sales in Guntur." },
    { title: "Site Engineer – Amaravati Project", description: "Experienced civil engineer to oversee construction and ensure quality standards for our new Amaravati project." },
    { title: "Marketing Manager – Remote", description: "Creative marketing strategist to lead our digital and offline marketing campaigns." },
];

export default function CareersPage() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CareerFormInputs>({
    resolver: zodResolver(careerFormSchema),
  });

  const onSubmit: SubmitHandler<CareerFormInputs> = (data) => {
    console.log(data);
    toast({
      title: 'Application Submitted!',
      description: "Thanks for your interest. We'll be in touch if you're a good fit.",
    });
    reset();
  };

  return (
    <div>
      <PageHeader
        title="Join Our Team"
        subtitle="We're looking for passionate individuals to help us build the future of real estate."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
                <h2 className="text-3xl font-bold mb-6">Open Positions</h2>
                <div className="space-y-6">
                    {openPositions.map(position => (
                        <Card key={position.title}>
                            <CardHeader>
                                <CardTitle>{position.title}</CardTitle>
                                <CardDescription>{position.description}</CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
            <Card className="sticky top-24">
               <CardHeader>
                  <CardTitle>Apply Now</CardTitle>
                  <CardDescription>Fill out the form below to apply for a position.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" {...register('name')} />
                        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" {...register('email')} />
                        {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" {...register('phone')} />
                      {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="resume">Resume/CV</Label>
                      <Input id="resume" type="file" {...register('resume')} className="pt-2"/>
                      {errors.resume && <p className="text-sm text-destructive">{errors.resume.message?.toString()}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message (Optional)</Label>
                      <Textarea id="message" {...register('message')} />
                    </div>
                    <Button type="submit" className="w-full">Submit Application</Button>
                  </form>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
