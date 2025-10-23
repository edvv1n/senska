import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2 } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Ventures = () => {
  const venturesRef = useIntersectionObserver();

  const ventures = [
    {
      name: "Womenful Voice",
      role: "CEO & Founder",
      description: "An initiative dedicated to amplifying the voices and impact of women in leadership through advocacy, resources, and community building.",
    },
    {
      name: "Global Women's Cultural Exchange",
      role: "Founder & Executive Director",
      description: "A nonprofit organization focused on fostering dialogue, understanding, and collaboration among women from diverse cultural backgrounds to drive global change.",
    },
    {
      name: "SMJRO LLC / SMJRO SRL",
      role: "Founder & Manager",
      description: "Creating tangible opportunities and sustainable business ventures in the United States and the Dominican Republic.",
    },
    {
      name: "ICEP",
      role: "Founder & Manager",
      description: "Innovative initiatives focused on sustainable development and community empowerment.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">My Ventures</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            The Platforms Through Which I Drive Change
          </p>
        </div>
      </section>

      {/* Ventures Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <p className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            My work is realized through these specific ventures, each designed to empower and 
            create opportunity in different ways.
          </p>
          
          <div 
            ref={venturesRef.ref}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {ventures.map((venture, index) => (
              <Card 
                key={index} 
                className={`hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                  venturesRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 mb-4 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-float">
                    <Building2 className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{venture.name}</CardTitle>
                  <CardDescription className="text-primary font-semibold">
                    {venture.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{venture.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ventures;
