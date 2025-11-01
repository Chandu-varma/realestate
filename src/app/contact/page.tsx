import { Mail, Phone, MapPin } from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="We're here to help. Reach out to us with any questions or inquiries."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                <Mail className="w-8 h-8" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-xl mb-2">Email Us</CardTitle>
              <p className="text-muted-foreground">
                <a href="mailto:sales@greenscaperealty.com" className="hover:text-primary">
                  sales@greenscaperealty.com
                </a>
              </p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                <Phone className="w-8 h-8" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-xl mb-2">Call Us</CardTitle>
              <p className="text-muted-foreground">
                 <a href="tel:+1234567890" className="hover:text-primary">
                  +1 (234) 567-890
                </a>
              </p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                <MapPin className="w-8 h-8" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-xl mb-2">Visit Us</CardTitle>
              <p className="text-muted-foreground">
                123 Realty Lane, Guntur, AP, India
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
