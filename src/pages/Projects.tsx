import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProjects, Project } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, Filter, Heart, Users, MapPin, Clock, TrendingUp, Award, Sparkles, Calendar } from "lucide-react";

const Projects = () => {
  const featuredEvent: Project = {
    id: "event-stem-2025",
    title: "STEM & Creativity Corner",
    description: "Join us for hands-on competitions and creative challenges for kids! Paper airplane contests, build-a-bridge challenges, and more—fun for all ages.",
    goal_amount: 0,
    current_amount: 0,
    category: "events",
    status: "active",
    school_name: "Eva Perry Regional Library",
    student_count: null,
    image_url: null,
    creator_id: "system",
    gofundme_link: null,
    contact_name: null,
    contact_email: null,
    contact_phone: null,
    submitted_at: null,
    reviewed_at: null,
    rejection_reason: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const [projects, setProjects] = useState<Project[]>([featuredEvent]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await fetchProjects("active");
      setProjects([featuredEvent, ...data]);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  const filteredProjects = projects.filter((project) => {
    if (project.id === "event-stem-2025") {
      return true;
    }
    
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.school_name && project.school_name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = filterCategory === "all" || project.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getProgressPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "events": return "✨";
      case "technology": return "💻";
      case "books": return "📚";
      case "arts": return "🎨";
      case "sports": return "⚽";
      case "science": return "🔬";
      default: return "📖";
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <section className="relative bg-white text-foreground py-20 overflow-hidden border-b border-border">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold">

            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground">
              Find Your Perfect Project
            </h1>
            
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Browse inspiring classroom projects from passionate teachers and students. Every contribution makes a real difference in education.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">{projects.length}</div>
                <div className="text-sm text-foreground/70">Active Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">$15M</div>
                <div className="text-sm text-foreground/70">Raised</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 -mt-8 relative z-20">
        <Card className="shadow-lg border-2 border-border mb-12 overflow-hidden bg-white">
          <CardContent className="pt-8 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-3 relative">
                <Search className="absolute left-3 top-3.5 h-5 w-5 text-foreground/50" />
                <Input
                  placeholder="Search by keywords, school name, or subject area..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 text-base border-border focus:border-primary"
                />
              </div>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="h-12 border-border focus:border-primary">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">💻 Technology</SelectItem>
                  <SelectItem value="books">📚 Books & Supplies</SelectItem>
                  <SelectItem value="arts">🎨 Arts & Crafts</SelectItem>
                  <SelectItem value="sports">⚽ Sports Equipment</SelectItem>
                  <SelectItem value="science">🔬 Science</SelectItem>
                  <SelectItem value="other">📖 Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:border-primary transition-colors">
                <Award className="w-3 h-3 mr-1" />
                Urgent
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:border-primary transition-colors">
                <TrendingUp className="w-3 h-3 mr-1" />
                Almost Funded
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:border-primary transition-colors">
                <Clock className="w-3 h-3 mr-1" />
                New This Week
              </Badge>
            </div>
          </CardContent>
        </Card>

        {!isLoading && filteredProjects.length > 0 && (
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'} Found
              </p>
              <p className="text-muted-foreground mt-1">
                Supporting classrooms across the country
              </p>
            </div>
            <Select defaultValue="recent">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="urgent">Most Urgent</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="progress">Highest Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-20">
            <div className="inline-block w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
            <p className="text-foreground/70 text-lg">Loading amazing projects...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredProjects.length === 0 && (
              <Card className="shadow-md border-2 border-dashed border-border bg-white">
                <CardContent className="py-20 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                    <BookOpen className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">No Projects Found</h3>
                  <p className="text-foreground/70 mb-8 text-lg max-w-md mx-auto">
                    We couldn't find any projects matching your criteria. Try adjusting your search or filters.
                  </p>
                  <Button 
                    size="lg"
                    onClick={() => { setSearchTerm(""); setFilterCategory("all"); }}
                    className="bg-primary text-white hover:bg-primary/90"
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            )}
            
            {filteredProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project) => {
                  const isFeaturedEvent = project.id === "event-stem-2025";
                  return (
              <Card 
                key={project.id} 
                className={`h-full group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 bg-white ${
                  isFeaturedEvent ? 'md:col-span-2 lg:col-span-3 md:max-w-4xl md:mx-auto' : ''
                }`}
              >
                {project.image_url ? (
                  <div className={`w-full overflow-hidden relative ${isFeaturedEvent ? 'aspect-[21/9]' : 'aspect-video'}`}>
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className={`w-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center ${isFeaturedEvent ? 'aspect-[21/9]' : 'aspect-video'}`}>
                    <BookOpen className={isFeaturedEvent ? 'h-24 w-24' : 'h-16 w-16'} />
                  </div>
                )}
                
                <CardHeader className={isFeaturedEvent ? 'space-y-4 p-8' : 'space-y-3'}>
                  <div className="flex items-center gap-2">
                    {isFeaturedEvent ? (
                      <Badge variant="secondary" className="text-sm font-medium px-3 py-1">
                        <Clock className="w-3 h-3 mr-1" /> New This Week
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs font-medium">
                        {getCategoryIcon(project.category)} {project.category}
                      </Badge>
                    )}
                  </div>
                  
                  <CardTitle className={`line-clamp-2 text-foreground group-hover:text-primary transition-colors ${isFeaturedEvent ? 'text-3xl md:text-4xl' : 'text-xl'}`}>
                    {project.title}
                  </CardTitle>
                  
                  {project.school_name && (
                    <div className={`flex flex-col gap-2 ${isFeaturedEvent ? 'text-lg' : 'text-sm'}`}>
                      <div className="flex items-center gap-2 text-foreground/70">
                        <MapPin className={isFeaturedEvent ? 'h-5 w-5' : 'h-4 w-4'} />
                        <span className="line-clamp-1">{project.school_name}</span>
                      </div>
                      {isFeaturedEvent && (
                        <div className="flex items-center gap-2 text-foreground/70">
                          <Calendar className={isFeaturedEvent ? 'h-5 w-5' : 'h-4 w-4'} />
                          <span>Dec 13th</span>
                        </div>
                      )}
                    </div>
                  )}
                </CardHeader>
                
                <CardContent className={isFeaturedEvent ? 'space-y-6 p-8 pt-0' : 'space-y-4'}>
                  <p className={`text-foreground/70 leading-relaxed ${isFeaturedEvent ? 'text-lg line-clamp-4' : 'text-sm line-clamp-3'}`}>
                    {project.description}
                  </p>
                  
                  {project.student_count && (
                    <div className={`flex items-center gap-2 font-medium text-primary ${isFeaturedEvent ? 'text-base' : 'text-sm'}`}>
                      <Users className={isFeaturedEvent ? 'h-5 w-5' : 'h-4 w-4'} />
                      <span>Impacting {project.student_count} students</span>
                    </div>
                  )}

                  {!isFeaturedEvent && (
                    <div className="pt-2">
                      <div className="text-2xl font-bold text-primary mb-4">
                        ${project.goal_amount.toLocaleString()} needed
                      </div>
                    </div>
                  )}

                  {project.id === "event-stem-2025" ? (
                    <Link to="/events/scholars-drive" className="block">
                      <Button size={isFeaturedEvent ? 'lg' : 'default'} className={`w-full bg-accent text-accent-foreground hover:bg-accent/90 ${isFeaturedEvent ? 'text-lg py-6' : ''}`}>
                        <Sparkles className={isFeaturedEvent ? 'h-5 w-5 mr-2' : 'h-4 w-4 mr-2'} />
                        View Event Details
                      </Button>
                    </Link>
                  ) : (
                    <a href="https://gofundme.com" target="_blank" rel="noopener noreferrer" className="block">
                      <Button className="w-full bg-primary text-white hover:bg-primary/90">
                        <Heart className="h-4 w-4 mr-2" />
                        Support This Project
                      </Button>
                    </a>
                  )}
                </CardContent>
              </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
