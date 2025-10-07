import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, Calendar, FileText, BookOpen, Award, Shield } from "lucide-react";
import heroCampus from "@/assets/hero-campus.jpg";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Users,
      title: "Student Management",
      description: "Efficiently manage student records, profiles, and academic information in one centralized system.",
    },
    {
      icon: Calendar,
      title: "Attendance Tracking",
      description: "Record and monitor student attendance with automated reporting and analytics.",
    },
    {
      icon: FileText,
      title: "Marks Management",
      description: "Enter, update, and track student performance across all subjects and exams.",
    },
    {
      icon: BookOpen,
      title: "Course Management",
      description: "Organize courses, schedules, and academic calendars with ease.",
    },
    {
      icon: Award,
      title: "Performance Analytics",
      description: "Generate detailed reports and insights on student performance and progress.",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Role-based access control ensures data security and privacy for all users.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Navigation */}
      <nav className="bg-card/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">College Management System</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate("/login")}>
              Login
            </Button>
            <Button onClick={() => navigate("/login")}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroCampus})` }}
        />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
              Streamline Your College Administration
            </h1>
            <p className="text-xl text-muted-foreground">
              A comprehensive management system designed to automate and optimize academic operations, 
              reduce paperwork, and improve institutional efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" onClick={() => navigate("/login")} className="text-lg">
                Access Dashboard
              </Button>
              <Button size="lg" variant="outline" className="text-lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage your college efficiently, all in one place
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all hover:-translate-y-1 border-2 border-transparent hover:border-primary/20"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-primary-foreground">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">1,234</div>
              <div className="text-lg opacity-90">Active Students</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">89</div>
              <div className="text-lg opacity-90">Faculty Members</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">94.2%</div>
              <div className="text-lg opacity-90">Attendance Rate</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">78.5%</div>
              <div className="text-lg opacity-90">Average Performance</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-br from-secondary/50 to-accent/10 border-2">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your College Management?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join hundreds of institutions using our platform to streamline operations and improve outcomes.
            </p>
            <Button size="lg" onClick={() => navigate("/login")} className="text-lg">
              Get Started Today
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>&copy; 2024 College Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
