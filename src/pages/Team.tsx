import { } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Team = () => {
  const studentBoard = [
    {
      name: "Aarush Kadira",
      role: "Founder",
      bio: "Visionary leader dedicated to empowering students and creating opportunities for the next generation of scholars.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "Joshua Castelino",
      role: "Secretary",
      bio: "Organizational expert ensuring smooth operations and effective communication across all initiatives.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
    {
      name: "Saatvik Santosh",
      role: "Website Design Manager",
      bio: "Designed this website and manages all technical infrastructure. Building digital solutions for community impact.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    },
    {
      name: "Kabir Baig",
      role: "Social Media Manager",
      bio: "Leading FSA's social media presence and digital engagement strategies to amplify our mission and reach.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    },
    {
      name: "Ketav Karthikeyan",
      role: "Community and Partnership Manager",
      bio: "Building meaningful relationships and strategic partnerships to expand our reach and community impact.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      name: "Aarit Srivastava",
      role: "Social Media Co-Manager",
      bio: "Supporting social media strategy and content creation to expand FSA's digital presence and community engagement.",
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop",
    },
  ];

  const advisoryBoard = [
    {
      name: "TJ Cawley",
      role: "Advisory Board Member",
      bio: "Bringing expertise and mentorship to guide FSA's initiatives and strategic growth.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    },
  ];

  const interns = [
    {
      name: "Rohan Mekapati",
      role: "Financial Analysis Intern",
      bio: "Analyzing financial data and supporting budget planning to ensure FSA's resources are used effectively and transparently.",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop",
    },
    {
      name: "Vedhanth",
      role: "Educational Support Intern",
      bio: "Providing tutoring and educational support to students, helping them achieve academic success and reach their full potential.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-gold rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-slide-up">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium border border-gold/20">
                Leadership Team
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground">
              Meet the{" "}
              <span className="text-5xl md:text-6xl font-bold text-primary-foreground">
                Dreamers & Doers
              </span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Passionate individuals working together to make education accessible
              and empower the next generation of leaders.
            </p>
          </div>
        </div>
      </section>

      {/* Student Board */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Student Board</h2>
            <p className="text-xl text-muted-foreground">
              The passionate students driving FSA's mission forward
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {studentBoard.map((member, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-glow bg-card/80 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                
                <div className="p-8 space-y-5">
                  {/* Profile Image Container */}
                  <div className="relative mx-auto w-32 h-32">
                    {/* Decorative rings */}
                    <div className="absolute inset-0 rounded-full border-4 border-accent/20 animate-pulse" />
                    <div className="absolute inset-2 rounded-full border-2 border-accent/40" />
                    
                    {/* Profile Image */}
                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-elegant">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center space-y-3">
                    <h3 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold text-accent uppercase tracking-wide">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Advisory Board</h2>
            <p className="text-xl text-muted-foreground">
              Expert guidance and mentorship for our organization
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {advisoryBoard.map((member, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-2 hover:border-gold/50 transition-all duration-300 hover:shadow-gold bg-card/80 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-gold opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                
                <div className="p-6 space-y-4">
                  {/* Profile Image Container */}
                  <div className="relative mx-auto w-32 h-32">
                    {/* Decorative rings */}
                    <div className="absolute inset-0 rounded-full border-4 border-gold/20 animate-pulse" />
                    <div className="absolute inset-2 rounded-full border-2 border-gold/40" />
                    
                    {/* Profile Image */}
                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-elegant">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold text-gold uppercase tracking-wide">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interns */}
      {interns.length > 0 && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Interns</h2>
              <p className="text-xl text-muted-foreground">
                Rising talent learning and contributing to our mission
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {interns.map((member, index) => (
                <Card
                  key={index}
                  className="group relative overflow-hidden border-2 hover:border-purple-500/50 transition-all duration-300 hover:shadow-purple-500/20 hover:shadow-lg bg-card/80 backdrop-blur-sm"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-violet-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  
                  <div className="p-6 space-y-4">
                    {/* Profile Image Container */}
                    <div className="relative mx-auto w-32 h-32">
                      {/* Decorative rings */}
                      <div className="absolute inset-0 rounded-full border-4 border-purple-500/20 animate-pulse" />
                      <div className="absolute inset-2 rounded-full border-2 border-purple-500/40" />
                      
                      {/* Profile Image */}
                      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-elegant">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center space-y-2">
                      <h3 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                        {member.name}
                      </h3>
                      <p className="text-sm font-semibold text-purple-600 uppercase tracking-wide">
                        {member.role}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Join Team CTA */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">
              Want to{" "}
              <span className="bg-gradient-accent bg-clip-text text-transparent">
                Join Our Team?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              We're always looking for passionate individuals who want to make a
              difference in students' lives.
            </p>
            <Button
              size="lg"
              className="bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all"
            >
              Get Involved
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
