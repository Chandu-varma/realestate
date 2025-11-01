'use client'

import Image from "next/image"
import PageHeader from "@/components/common/PageHeader"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { PAST_PROJECTS } from "@/lib/constants"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Quote } from "lucide-react"

export default function PastProjectsPage() {
    return (
        <div>
            <PageHeader
                title="Our Legacy of Success"
                subtitle="Explore our portfolio of completed projects that have delivered exceptional value and satisfaction to our clients."
            />
            <div className="container mx-auto px-4 py-16 lg:py-24 space-y-16">
                {PAST_PROJECTS.map((project, index) => {
                    const beforeImg = PlaceHolderImages.find(p => p.id === project.beforeImage)
                    const afterImg = PlaceHolderImages.find(p => p.id === project.afterImage)
                    return (
                        <Card key={index} className="overflow-hidden">
                           <div className="grid md:grid-cols-2">
                                <CardHeader className="p-6 md:p-8 flex flex-col justify-between">
                                    <div>
                                        <CardTitle className="text-3xl font-bold text-primary">{project.name}</CardTitle>
                                        <CardDescription className="text-base mt-2">Completed in {project.completedYear} - {project.status}</CardDescription>
                                        <div className="mt-6">
                                            <label className="text-sm font-medium">Average Value Appreciation</label>
                                            <div className="flex items-center gap-4 mt-2">
                                                <Progress value={project.appreciation} className="w-full h-3"/>
                                                <span className="font-bold text-primary">{project.appreciation}%</span>
                                            </div>
                                        </div>
                                    </div>
                                    <CardFooter className="p-0 mt-6">
                                        <div className="border-l-4 border-primary pl-4">
                                            <Quote className="w-6 h-6 text-muted-foreground mb-2"/>
                                            <blockquote className="text-muted-foreground italic">"{project.testimonial}"</blockquote>
                                            <p className="text-right font-semibold mt-2">- {project.client}</p>
                                        </div>
                                    </CardFooter>
                                </CardHeader>
                               <div className="grid grid-cols-2 gap-2 p-4">
                                   {beforeImg && 
                                    <div className="text-center">
                                        <Image src={beforeImg.imageUrl} alt={`${project.name} before`} width={400} height={400} className="rounded-lg object-cover aspect-square" data-ai-hint={beforeImg.imageHint}/>
                                        <p className="text-sm mt-2 font-semibold">Before</p>
                                    </div>
                                   }
                                   {afterImg && 
                                    <div className="text-center">
                                        <Image src={afterImg.imageUrl} alt={`${project.name} after`} width={400} height={400} className="rounded-lg object-cover aspect-square" data-ai-hint={afterImg.imageHint}/>
                                        <p className="text-sm mt-2 font-semibold">After</p>
                                    </div>
                                   }
                               </div>
                           </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
