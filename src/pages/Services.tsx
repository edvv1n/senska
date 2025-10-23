import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Users, Rocket, Globe, FileText, TrendingUp } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Services = () => {
  const servicesRef = useIntersectionObserver();
  const processRef = useIntersectionObserver();
  const resourcesRef = useIntersectionObserver();

  const mentorshipServices = [
    {
      icon: Users,
      title: "The Nonprofit Foundation",
      audience: "Aspiring founders of NGOs and community organizations",
      includes: [
        "Strategic planning",
        "Business plan development",
        "Establishing mission/vision/value propositions",
        "Guidance on legal structure (501(c)(3) etc.)",
        "Initial board development strategy",
      ],
    },
    {
      icon: Rocket,
      title: "The Business Launchpad",
      audience: "New entrepreneurs starting a business",
      includes: [
        "Comprehensive business plan creation",
        "Market analysis",
        "Financial modeling",
        "Operational strategy",
        "Brand positioning",
      ],
    },
    {
      icon: Globe,
      title: "The Newcomer's Guide",
      audience: "Individuals new to the US or Dominican Republic business/nonprofit landscape",
      includes: [
        "Combination of the above services",
        "Tailored with essential cultural insights",
        "Regulatory navigation guidance",
        "Local business landscape orientation",
        "Network building support",
      ],
    },
  ];

  const resources = [
    {
      icon: FileText,
      title: "The Business Plan Blueprint Template",
      description: "A comprehensive, fill-in-the-blank template designed to guide you through every critical component of a business plan: Executive Summary, Market Analysis, Company Description, Organization & Management, Marketing & Sales Strategy, Service/Product Line, and Financial Projections.",
      price: "$99.99",
    },
    {
      icon: TrendingUp,
      title: "The Strategic Plan Framework Template",
      description: "A step-by-step workbook to help you define your organization's mission, vision, values, SWOT analysis, long-term goals, and actionable objectives. Perfect for both new nonprofits and businesses setting their strategic direction.",
      price: "$60.99",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Services</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Exclusive Mentorship for Founders and Entrepreneurs
          </p>
        </div>
      </section>

      {/* Mentorship Intro */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I offer an exclusive, year-long mentorship partnership. This is a deep dive into building 
              a resilient foundation for your venture. I intentionally limit my availability to ensure 
              a transformative and highly personalized experience for each client.
            </p>
          </div>

          {/* Service Cards */}
          <div 
            ref={servicesRef.ref}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
          >
            {mentorshipServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index} 
                  className={`hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                    servicesRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <div className="w-16 h-16 mb-4 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-float">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.audience}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Process */}
          <div 
            ref={processRef.ref}
            className="max-w-4xl mx-auto mb-16"
          >
            <h2 className={`text-3xl font-bold mb-8 text-center transition-all duration-1000 ${
              processRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              The Mentorship Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "1. Application", text: "Submit your vision via the contact form." },
                { title: "2. Discovery Call", text: "A conversation to ensure we are the right fit for a partnership." },
                { title: "3. Foundation Building", text: "An intensive initial phase creating your comprehensive strategic plan." },
                { title: "4. Year-Long Support", text: "Regular strategic check-ins, troubleshooting sessions, and ongoing guidance." }
              ].map((step, index) => (
                <Card 
                  key={index}
                  className={`hover:shadow-lg hover:scale-105 transition-all duration-300 ${
                    processRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <CardTitle>{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Investment */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">Investment & Value</h2>
            <p className="text-lg text-muted-foreground mb-8">
              This mentorship is an investment in your future. Given the intensive, personalized nature 
              of the program, spots are highly limited. If you are committed to doing the work, I am 
              committed to providing the roadmap and support.
            </p>
            <Button asChild size="lg">
              <Link to="/contact">Apply for Mentorship</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Tools For Your Journey</h2>
            <p className="text-lg text-muted-foreground text-center mb-4">
              I believe in empowering as many change-makers as possible. While my one-on-one mentorship 
              is limited, I have created these foundational templates so you can start building your vision today.
            </p>
            <p className="text-sm text-muted-foreground text-center mb-12 italic">
              These templates are self-guided tools and are not a substitute for personalized advice. 
              They provide a structured framework to organize your ideas.
            </p>

            <div 
              ref={resourcesRef.ref}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {resources.map((resource, index) => {
                const Icon = resource.icon;
                return (
                  <Card 
                    key={index} 
                    className={`hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                      resourcesRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <CardHeader>
                      <div className="w-16 h-16 mb-4 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-float">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl">{resource.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{resource.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">{resource.price}</span>
                        <Button className="hover:scale-110 transition-transform duration-300">Buy Now</Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
