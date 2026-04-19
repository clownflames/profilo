// components/footer.tsx
import Link from "next/link"
import { Wrench, Zap, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="h-5 w-5 text-primary" />
              <Zap className="h-5 w-5 text-primary -ml-1" />
              <span className="font-bold text-lg">Kedar Meena</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional plumbing and electrical services for your home and business. Reliable, affordable, and available 24/7.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">Services</Link></li>
              <li><Link href="#contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Plumbing Repair</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Electrical Work</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Emergency Service</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Installation</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" /> contact@kedarmeena.com
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" /> Jaipur, Rajasthan
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Kedar Meena Plumber and Electrician Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}