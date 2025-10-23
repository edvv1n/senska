import { Card, CardContent } from "@/components/ui/card";
import { Target, Lightbulb, Heart } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const About = () => {
  const storyRef = useIntersectionObserver();
  const philosophyRef = useIntersectionObserver();

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">My Journey</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Rooted in Haiti, Building a Global Impact
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div 
            ref={storyRef.ref}
            className={`max-w-4xl mx-auto transition-all duration-1000 ${
              storyRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8">More Than My Titles: My Mission</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p>
                My journey is a blend of science, business, and profound human connection. As an Agricultural 
                Engineer, I learned the principles of nurturing growth from the ground up—a philosophy I now 
                apply to people and organizations.
              </p>
              <p>
                My MBA in Executive Management equipped me with the tools to lead strategically, but my passion 
                has always been for empowering others. This led me to found Womenful Voice, establish the Global 
                Women's Cultural Exchange to bridge divides and foster understanding, and manage SMJRO LLC and 
                SRL to create tangible opportunities in the US and the Dominican Republic.
              </p>
              <p>
                My work has been recognized through honors like the Women Who Inspire 2023 award, and I am proud 
                to serve as a Haitian Delegate to the 2025 United Nations Human Rights Summit in New York.
              </p>
              <p>
                Beyond my professional endeavors, I am the heart of a loving family, a mom to a wonderful son, 
                and a wife to an amazingly supportive husband. These roles are my foundation and my inspiration. 
                They remind me daily that true success is measured in positive impact and strong communities.
              </p>
              <p>
                When I'm not working, I recharge in the outdoors. You'll find me skiing, camping, hiking, hunting, 
                or gardening. This passion for an active life fuels my energy and focus for my professional missions.
              </p>
              <p className="font-semibold text-foreground">
                I believe in deep, meaningful work. This is why I dedicate myself to only one client per service 
                per year, ensuring a partnership built on focused attention and a genuine commitment to your success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 
            ref={philosophyRef.ref}
            className={`text-3xl md:text-4xl font-bold text-center mb-12 transition-all duration-1000 ${
              philosophyRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Personal Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Target, title: "My Vision", text: "A world where every passionate woman has the knowledge and support to lead her community and enterprise to success." },
              { icon: Lightbulb, title: "My Mission", text: "To provide the strategic foundation and ongoing mentorship that transforms raw passion into sustainable, impactful action." },
              { icon: Heart, title: "My Values", text: "Empowerment, Integrity, Cultural Pride, Strategic Action" }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index}
                  className={`text-center hover:shadow-lg hover:scale-105 transition-all duration-300 ${
                    philosophyRef.hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-float">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
