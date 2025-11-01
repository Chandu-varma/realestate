'use client';

import { Mail, Phone, MapPin } from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormInputs = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit: SubmitHandler<ContactFormInputs> = (data) => {
    console.log(data);
    toast({
      title: 'Message Sent!',
      description: "Thanks for reaching out. We'll get back to you shortly.",
    });
    reset();
  };


  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="We're here to help. Reach out to us with any questions or inquiries."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Contact Info and Map */}
            <div className="space-y-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <MapPin className="w-6 h-6 text-primary" />
                            <p className="text-muted-foreground">123 Realty Lane, Guntur City, Andhra Pradesh, India</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <Phone className="w-6 h-6 text-primary" />
                            <a href="tel:+919876543210" className="text-muted-foreground hover:text-primary">+91-98765-43210</a>
                        </div>
                         <div className="flex items-center gap-4">
                            <Mail className="w-6 h-6 text-primary" />
                            <a href="mailto:info@skyviewestates.in" className="text-muted-foreground hover:text-primary">info@skyviewestates.in</a>
                        </div>
                    </div>
                </div>
                <div>
                     <h2 className="text-2xl font-bold mb-4">Our Location</h2>
                     <div className="aspect-video rounded-lg overflow-hidden border">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122452.79383389657!2d80.3927655039474!3d16.30666014498871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a755cb1787785%3A0x9f7069358356f153!2sGuntur%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1672651480113!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                     </div>
                </div>
            </div>

            {/* Contact Form */}
            <Card>
                <CardHeader>
                    <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                         <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input id="subject" {...register('subject')} />
                            {errors.subject && <p className="text-sm text-destructive">{errors.subject.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" {...register('message')} />
                            {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
                        </div>
                        <Button type="submit" className="w-full">Send Message</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
