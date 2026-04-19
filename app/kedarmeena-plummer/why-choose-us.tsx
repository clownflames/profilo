// components/why-choose-us.tsx
"use client"

import { Award, Clock, ShieldCheck, ThumbsUp, Truck, Users, Wrench, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: Clock,
    title: "24/7 Emergency Service",
    description: "Round-the-clock availability for all your urgent plumbing and electrical needs.",
  },
  {
    icon: Award,
    title: "10+ Years Experience",
    description: "Highly skilled professional with extensive experience in the field.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description: "Fully licensed and insured for your peace of mind and safety.",
  },
  {
    icon: ThumbsUp,
    title: "Quality Guarantee",
    description: "100% satisfaction guaranteed on all our services and repairs.",
  },
  {
    icon: Truck,
    title: "Free Estimates",
    description: "No-obligation, free estimates for all repair and installation work.",
  },
  {
    icon: Users,
    title: "Customer Focused",
    description: "We listen to your needs and provide personalized solutions.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-primary/10 p-2">
              <Wrench className="h-6 w-6 text-primary" />
              <Zap className="h-6 w-6 text-primary -ml-1" />
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Why Choose <span className="text-primary">Kedar Meena</span>?
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We combine expertise, reliability, and affordability to deliver the best service experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <CardHeader className="pb-2">
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-6 md:p-8 text-center">
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div>
              <div className="text-3xl font-bold text-primary">1000+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">10+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Emergency Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}