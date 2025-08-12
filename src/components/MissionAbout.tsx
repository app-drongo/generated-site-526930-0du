// Enhanced by AI on 2025-08-12T02:07:29.085Z
// Section: about
// Category: about

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Target, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
  Factory,
  Shield
} from "lucide-react"
import Link from "next/link"

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Excellence in Delivery",
      description: "We're committed to delivering high-quality SAP solutions that optimize manufacturing processes and drive operational efficiency."
    },
    {
      icon: Lightbulb,
      title: "Innovation in Manufacturing",
      description: "We constantly explore cutting-edge SAP technologies to help manufacturers stay ahead in an increasingly competitive landscape."
    },
    {
      icon: Heart,
      title: "Client Partnership",
      description: "Your success is our success. We build lasting relationships with our clients, becoming trusted advisors for their SAP manufacturing needs."
    },
    {
      icon: Shield,
      title: "Industry Expertise",
      description: "With deep manufacturing domain knowledge, we deliver SAP solutions that address the unique challenges of production environments."
    }
  ]

  const stats = [
    { value: "20+", label: "Years Experience", icon: Award },
    { value: "98%", label: "Client Retention", icon: Users },
    { value: "100+", label: "SAP Implementations", icon: Factory },
    { value: "24/7", label: "Support", icon: Shield }
  ]

  const team = [
    {
      name: "Michael Reinhardt",
      role: "CEO & Founder",
      image: "MR",
      bio: "Former SAP Manufacturing Lead. 25+ years implementing SAP solutions for global manufacturers."
    },
    {
      name: "Sarah Chen",
      role: "CTO", 
      image: "SC",
      bio: "SAP certified expert with extensive experience in S/4HANA and manufacturing execution systems."
    },
    {
      name: "Thomas Weber",
      role: "Head of Manufacturing Solutions",
      image: "TW",
      bio: "Manufacturing industry veteran specializing in SAP PP/QM modules and process optimization."
    },
    {
      name: "Jennifer Miller",
      role: "VP of Client Services",
      image: "JM",
      bio: "Former manufacturing operations director. Expert in translating business needs to SAP solutions."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Us
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            SAP Manufacturing
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Excellence Partners
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a team of SAP and manufacturing experts dedicated to optimizing production processes, 
            increasing efficiency, and driving digital transformation for manufacturers worldwide.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded by manufacturing technology veterans with over 20 years of experience, 
                we set out to solve the complex challenges manufacturers face when implementing SAP solutions.
              </p>
              <p>
                After witnessing countless implementation struggles and system inefficiencies, 
                we developed a specialized approach that combines deep manufacturing expertise with 
                SAP technical excellence.
              </p>
              <p>
                Today, we're proud to serve manufacturers across multiple industries, helping them 
                transform their operations through optimized SAP implementations and continuous process improvement.
              </p>
            </div>
            <Link href="/contact">
              <Button className="group">
                Contact Our Team
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "We believe manufacturing excellence starts with properly implemented SAP solutions tailored to your unique processes."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Michael Reinhardt, CEO</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Values</h3>
            <p className="text-muted-foreground">
              The principles that guide our approach to SAP manufacturing solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Leadership Team</h3>
            <p className="text-muted-foreground">
              Industry veterans with decades of combined experience in SAP and manufacturing.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Link href="/contact">
              <Button variant="outline" className="group">
                Connect With Our Experts
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Their deep understanding of both SAP and manufacturing processes was invaluable. 
                They optimized our production planning module and reduced our lead times by 35%."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  RK
                </div>
                <div className="text-left">
                  <div className="font-semibold">Robert Keller</div>
                  <div className="text-sm text-muted-foreground">Operations Director, Global Manufacturing Inc.</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}