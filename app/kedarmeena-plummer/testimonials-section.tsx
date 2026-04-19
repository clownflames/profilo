// components/testimonials-section.tsx
"use client"

import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Rajesh Sharma",
    location: "Jaipur",
    rating: 5,
    text: "Kedar did an excellent job fixing our bathroom leakage. He was punctual, professional, and charged a fair price. Highly recommended!",
    service: "Plumbing",
  },
  {
    name: "Priya Singh",
    location: "Jaipur",
    rating: 5,
    text: "Great electrician! He rewired our entire house quickly and neatly. Very knowledgeable and explained everything clearly.",
    service: "Electrical",
  },
  {
    name: "Amit Verma",
    location: "Jaipur",
    rating: 5,
    text: "Called him for an emergency water heater issue at midnight. He arrived within 30 minutes and fixed it. Lifesaver!",
    service: "Emergency",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            What Our <span className="text-primary">Customers Say</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Real reviews from satisfied customers in your neighborhood.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-6">
                <Quote className="absolute right-4 top-4 h-8 w-8 text-muted-foreground/20" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.location} • {testimonial.service}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}