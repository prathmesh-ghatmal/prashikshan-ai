import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Target, Trophy, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <nav className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Prashikshan AI
            </span>
          </div>
          <Button onClick={() => navigate('/login')} variant="default" className="shadow-custom-md">
            Login <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </nav>

        <div className="text-center max-w-4xl mx-auto mb-20 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Transform Learning Into Achievement
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            AI-powered personalized learning paths, gamified challenges, and direct connections to top internships
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" onClick={() => navigate('/login')} className="shadow-glow animate-pulse-glow">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="shadow-custom-md">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            {
              icon: <Target className="w-8 h-8 text-primary" />,
              title: "Personalized Roadmaps",
              description: "AI-tailored learning paths based on your skills and goals"
            },
            {
              icon: <Trophy className="w-8 h-8 text-accent" />,
              title: "Gamified Learning",
              description: "Earn badges, maintain streaks, and climb the leaderboard"
            },
            {
              icon: <Brain className="w-8 h-8 text-success" />,
              title: "Daily Challenges",
              description: "Practice with curated coding and MCQ challenges"
            },
            {
              icon: <Users className="w-8 h-8 text-primary" />,
              title: "Direct to Internships",
              description: "Get matched with opportunities aligned to your skills"
            }
          ].map((feature, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 shadow-custom-md hover:shadow-custom-lg transition-all duration-300 hover:scale-105 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-card rounded-2xl p-8 shadow-custom-lg mb-20">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: "10,000+", label: "Active Learners" },
              { value: "500+", label: "Partner Companies" },
              { value: "95%", label: "Placement Rate" }
            ].map((stat, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-primary rounded-2xl p-12 shadow-glow">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Level Up Your Career?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students already transforming their learning journey
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => navigate('/login')}
            className="shadow-custom-lg hover:scale-105 transition-transform"
          >
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Prashikshan AI. Empowering the next generation of tech talent.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
