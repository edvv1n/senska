import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      title: "From Idea to Impact: Building a Sustainable Nonprofit",
      excerpt: "Learn the foundational steps to transform your passion into a structured, impactful nonprofit organization.",
      date: "March 15, 2025",
      category: "Nonprofit",
    },
    {
      title: "Nurturing Growth: Lessons from Engineering to Entrepreneurship",
      excerpt: "Discover how agricultural engineering principles can guide your approach to building sustainable businesses.",
      date: "March 8, 2025",
      category: "Entrepreneurship",
    },
    {
      title: "Global Sisterhood: Leveraging Cultural Exchange for Change",
      excerpt: "Explore the power of cross-cultural collaboration in creating meaningful social impact.",
      date: "March 1, 2025",
      category: "Leadership",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Blog</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Insights on Leadership, Empowerment & Strategic Growth
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {posts.map((post, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {post.date}
                      </div>
                    </div>
                    <CardTitle className="text-2xl hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-base">{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a href="#" className="text-primary font-semibold hover:underline">
                      Read more →
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>

            {posts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">
                  Blog posts coming soon. Stay tuned for insights on leadership, empowerment, and strategic growth.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
