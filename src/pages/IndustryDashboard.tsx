import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Briefcase, Users, TrendingDown, CheckCircle, 
  PlusCircle, Filter, Search, BarChart3, Award
} from "lucide-react";
import { internships, mockApplications, leaderboard } from "@/data/data";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const IndustryDashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCluster, setFilterCluster] = useState<string>("all");

  const stats = {
    activePostings: internships.length,
    totalApplicants: internships.reduce((sum, int) => sum + int.applicants, 0),
    shortlisted: mockApplications.filter(app => app.status === 'shortlisted').length,
    hired: mockApplications.filter(app => app.status === 'hired').length,
  };

  const allClusters = Array.from(new Set(internships.flatMap(int => int.cluster)));

  const filteredApplicants = leaderboard.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCluster = filterCluster === "all" || student.cluster === filterCluster;
    return matchesSearch && matchesCluster;
  });

  const handleShortlist = (studentId: string) => {
    toast.success("Candidate shortlisted successfully!");
  };

  const handleReject = (studentId: string) => {
    toast.error("Candidate rejected");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Industry Partner Dashboard</h1>
            <p className="text-muted-foreground">Manage internship postings and find top talent</p>
          </div>
          <Button variant="outline" onClick={() => {
            localStorage.clear();
            navigate('/login');
          }}>
            Logout
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-custom-md">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Postings</p>
                  <p className="text-3xl font-bold">{stats.activePostings}</p>
                </div>
                <Briefcase className="w-12 h-12 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Applicants</p>
                  <p className="text-3xl font-bold">{stats.totalApplicants}</p>
                </div>
                <Users className="w-12 h-12 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Shortlisted</p>
                  <p className="text-3xl font-bold">{stats.shortlisted}</p>
                </div>
                <CheckCircle className="w-12 h-12 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Cost Reduction</p>
                  <p className="text-3xl font-bold">50%</p>
                </div>
                <TrendingDown className="w-12 h-12 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="postings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            <TabsTrigger value="postings">
              <Briefcase className="w-4 h-4 mr-2" />
              Postings
            </TabsTrigger>
            <TabsTrigger value="applicants">
              <Users className="w-4 h-4 mr-2" />
              Applicants
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="create">
              <PlusCircle className="w-4 h-4 mr-2" />
              Post New
            </TabsTrigger>
          </TabsList>

          {/* Postings Tab */}
          <TabsContent value="postings">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Your Internship Postings</CardTitle>
                <CardDescription>Manage and track your active job postings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {internships.map((internship) => (
                    <Card key={internship.id} className="hover:shadow-custom-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="text-4xl">{internship.companyLogo}</div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="font-semibold text-lg">{internship.position}</h3>
                                <p className="text-sm text-muted-foreground">{internship.company}</p>
                              </div>
                              <Badge>{internship.applicants} applicants</Badge>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3">{internship.description}</p>
                            
                            <div className="flex flex-wrap gap-2 mb-3">
                              {internship.skills.map(skill => (
                                <Badge key={skill} variant="secondary">{skill}</Badge>
                              ))}
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Stipend</p>
                                <p className="font-semibold">{internship.stipend}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Duration</p>
                                <p className="font-semibold">{internship.duration}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Location</p>
                                <p className="font-semibold">{internship.location}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Posted</p>
                                <p className="font-semibold">
                                  {new Date(internship.postedDate).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4 pt-4 border-t">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">View Applicants</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applicants Tab */}
          <TabsContent value="applicants">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Browse Candidates</CardTitle>
                <CardDescription>Filter and shortlist candidates based on skills and progress</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterCluster} onValueChange={setFilterCluster}>
                    <SelectTrigger className="w-[200px]">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Clusters</SelectItem>
                      {allClusters.map(cluster => (
                        <SelectItem key={cluster} value={cluster}>{cluster}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Candidate List */}
                <div className="space-y-4">
                  {filteredApplicants.map((candidate) => (
                    <Card key={candidate.studentId} className="hover:shadow-custom-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                          <div className="text-4xl">{candidate.avatar}</div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h3 className="font-semibold text-lg">{candidate.name}</h3>
                                <p className="text-sm text-muted-foreground">{candidate.cluster}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">Rank #{candidate.rank}</Badge>
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mb-3">
                              <div>
                                <p className="text-xs text-muted-foreground">Total Points</p>
                                <p className="font-semibold">{candidate.points}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Current Streak</p>
                                <p className="font-semibold">{candidate.streak} days</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Roadmap Progress</p>
                                <p className="font-semibold">
                                  {candidate.rank <= 3 ? '90%+' : candidate.rank <= 6 ? '70%+' : '50%+'}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button size="sm" onClick={() => handleShortlist(candidate.studentId)}>
                              Shortlist
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleReject(candidate.studentId)}>
                              Reject
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid gap-6">
              <Card className="shadow-custom-lg">
                <CardHeader>
                  <CardTitle>Hiring Analytics</CardTitle>
                  <CardDescription>Key metrics and insights about your recruitment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <TrendingDown className="w-12 h-12 text-success mx-auto mb-3" />
                        <p className="text-3xl font-bold text-success mb-1">50%</p>
                        <p className="text-sm text-muted-foreground">Reduced Hiring Cost</p>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <Award className="w-12 h-12 text-accent mx-auto mb-3" />
                        <p className="text-3xl font-bold text-accent mb-1">85%</p>
                        <p className="text-sm text-muted-foreground">Candidate Quality Score</p>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <CheckCircle className="w-12 h-12 text-primary mx-auto mb-3" />
                        <p className="text-3xl font-bold text-primary mb-1">2 weeks</p>
                        <p className="text-sm text-muted-foreground">Avg Time to Hire</p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-custom-lg bg-gradient-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4">Platform Benefits</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-left">
                      <div className="space-y-2">
                        <p className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Pre-vetted candidates with verified skills
                        </p>
                        <p className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Real-time progress tracking
                        </p>
                        <p className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Skill-based matching algorithm
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Direct communication with candidates
                        </p>
                        <p className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Customizable assessment tests
                        </p>
                        <p className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Reduced time-to-hire by 60%
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Create Posting Tab */}
          <TabsContent value="create">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Post New Internship</CardTitle>
                <CardDescription>Create a new opportunity for students</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Position Title</Label>
                      <Input placeholder="e.g., AI/ML Intern" />
                    </div>
                    <div className="space-y-2">
                      <Label>Company Name</Label>
                      <Input placeholder="Your company name" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Job Description</Label>
                    <Textarea placeholder="Describe the role and responsibilities..." rows={4} />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Duration</Label>
                      <Input placeholder="e.g., 3 months" />
                    </div>
                    <div className="space-y-2">
                      <Label>Stipend</Label>
                      <Input placeholder="e.g., ₹15,000/month" />
                    </div>
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input placeholder="City or Remote" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Required Skills (comma-separated)</Label>
                    <Input placeholder="Python, Machine Learning, Data Analysis" />
                  </div>

                  <div className="space-y-2">
                    <Label>Target Cluster</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cluster..." />
                      </SelectTrigger>
                      <SelectContent>
                        {allClusters.map(cluster => (
                          <SelectItem key={cluster} value={cluster}>{cluster}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full shadow-glow" size="lg">
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Publish Internship
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default IndustryDashboard;
