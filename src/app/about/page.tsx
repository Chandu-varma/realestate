'use client'

import Image from "next/image"
import PageHeader from "@/components/common/PageHeader"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { TIMELINE_EVENTS } from "@/lib/constants"
import { Check } from "lucide-react"

const founders = [
    { name: "Mr. Ramesh Atti", role: "Managing Director", imageId: "founder-ramesh" },
    { name: "Ms. Kavya Reddy", role: "CEO & Real Estate Strategist", imageId: "founder-kavya" },
]

const whyChooseUs = [
    "100% CRDA-Approved Projects",
    "Transparent Documentation",
    "Assured Plot Appreciation",
    "Nearby Educational Institutions & Ring Road",
    "Easy EMI & Bank Loan Facility",
    "24/7 Support & Customer Service"
]

export default function AboutPage() {
    return (
        <div>
            <PageHeader
                title="About SkyView Estates"
                subtitle="Building trust and value in the heart of Andhra Pradesh since 2015."
            />

            {/* Mission Section */}
            <section className="py-16 lg:py-24 bg-background">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-muted-foreground text-lg">
                        “To deliver CRDA-approved, value-driven properties with transparent processes, ensuring our clients’ investments flourish and their dreams of owning a home become a reality.”
                    </p>
                </div>
            </section>
            
            {/* Founders Section */}
            <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold">Meet Our Leaders</h2>
                        <p className="mt-2 text-lg text-secondary-foreground/80 max-w-3xl mx-auto">
                            The driving force behind our commitment to excellence.
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                        {founders.map(founder => {
                            const image = PlaceHolderImages.find(p => p.id === founder.imageId)
                            return (
                                <div key={founder.name} className="text-center">
                                    {image && 
                                        <Image 
                                            src={image.imageUrl} 
                                            alt={founder.name}
                                            width={200}
                                            height={200}
                                            className="w-48 h-48 rounded-full object-cover mx-auto mb-4 border-4 border-primary shadow-lg"
                                            data-ai-hint={image.imageHint}
                                        />
                                    }
                                    <h3 className="text-xl font-bold text-primary">{founder.name}</h3>
                                    <p className="text-secondary-foreground/80">{founder.role}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>
            
            {/* Timeline Section */}
            <section className="py-16 lg:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold">Our Journey</h2>
                        <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
                            A timeline of our growth, milestones, and achievements.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border"></div>
                        {TIMELINE_EVENTS.map((item, index) => {
                            const Icon = item.icon
                            const isLeft = index % 2 === 0
                            return (
                                <div key={item.year} className={`flex items-center w-full mb-8 ${isLeft ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`w-1/2 ${isLeft ? 'pr-8' : 'pl-8'}`}>
                                        <div className={`p-6 rounded-lg shadow-md bg-card border border-border ${isLeft ? 'text-right' : 'text-left'}`}>
                                            <p className="text-primary font-bold text-lg">{item.year}</p>
                                            <p className="text-foreground font-semibold">{item.event}</p>
                                        </div>
                                    </div>
                                    <div className="absolute left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
                                        <Icon className="w-6 h-6 text-primary"/>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

             {/* Why Choose Us */}
            <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us?</h2>
                        <p className="mt-2 text-lg text-secondary-foreground/80 max-w-3xl mx-auto">
                            The advantages of partnering with SkyView Estates for your real estate journey.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {whyChooseUs.map((benefit, index) => (
                            <div key={index} className="flex items-start gap-4 p-6 bg-background/5 rounded-lg">
                                <Check className="w-8 h-8 text-primary mt-1 shrink-0" />
                                <p className="text-secondary-foreground font-medium">{benefit}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
