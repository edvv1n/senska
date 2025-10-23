import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Globe, Heart, BookOpen, Quote } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Home = () => {
  const introRef = useIntersectionObserver();
  const highlightsRef = useIntersectionObserver();
  const testimonialsRef = useIntersectionObserver();
  const ctaRef = useIntersectionObserver();

  const highlights = [
    { icon: Award, text: "Honoree, Women Who Inspire 2023" },
    { icon: Globe, text: "Selected Haitian Delegate, 2025 UN Human Rights Summit" },
    { icon: Heart, text: "Focus on Gender & Africana Studies" },
    { icon: BookOpen, text: "MBA in Executive Management" },
  ];

  const testimonials = [
    {
      text: "Senska's mentorship was a game-changer. Her ability to create a clear business plan gave our nonprofit a direction we lacked. Her year of support was invaluable.",
      author: "Maria Santos",
      organization: "Community Hope Foundation",
    },
    {
      text: "As a newcomer, the business landscape was daunting. Senska provided not just strategy, but cultural insight and unwavering support. I couldn't have launched without her.",
      author: "Amira Hassan",
      organization: "Sunrise Ventures",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/80" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Engineer. Executive. Mentor. Founder.
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Bridging strategy and solidarity to empower women and build sustainable ventures globally.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg">
              <Link to="/about">Learn My Story</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="text-lg border-white text-white hover:bg-white hover:text-primary">
              <Link to="/services">Explore My Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Intro Summary */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div 
            ref={introRef.ref}
            className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
              introRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              A Multifaceted Leader Dedicated to Sustainable Action
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Welcome. I am a multifaceted leader dedicated to transforming passion into sustainable action. 
              I am an agricultural engineer, executive manager, and the founder of multiple ventures. My mission 
              is to use my expertise to mentor one selected individual each year, help build one sustainable 
              business, and one impactful nonprofit from the ground up.
            </p>
          </div>
        </div>
      </section>

      {/* Highlight Reel */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 
            ref={highlightsRef.ref}
            className={`text-3xl md:text-4xl font-bold text-center mb-12 transition-all duration-1000 ${
              highlightsRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Recognition & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Card 
                  key={index} 
                  className={`text-center hover:shadow-lg hover:scale-105 transition-all duration-300 ${
                    highlightsRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-float">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <p className="font-medium">{highlight.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 
            ref={testimonialsRef.ref}
            className={`text-3xl md:text-4xl font-bold text-center mb-12 transition-all duration-1000 ${
              testimonialsRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Kind Words
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className={`hover:shadow-lg hover:scale-105 transition-all duration-300 ${
                  testimonialsRef.hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 ' + (index === 0 ? '-translate-x-10' : 'translate-x-10')
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <CardContent className="pt-6">
                  <Quote className="h-8 w-8 text-primary mb-4" />
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.organization}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div 
          ref={ctaRef.ref}
          className={`container mx-auto px-4 text-center transition-all duration-1000 ${
            ctaRef.hasIntersected ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            With limited capacity, I accept only a few clients per year.
          </h2>
          <p className="text-xl mb-8">Are you ready to build your vision?</p>
          <Button asChild size="lg" variant="secondary" className="text-lg hover:scale-110 transition-transform duration-300">
            <Link to="/contact">Let's Work Together</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
