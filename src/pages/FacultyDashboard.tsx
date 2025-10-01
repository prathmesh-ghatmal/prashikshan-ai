import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Users, TrendingUp, Award, Target, BarChart3, 
  Settings, BookOpen, Briefcase, GraduationCap, Plus
} from "lucide-react";
import { mockStudents, leaderboard, internships } from "@/data/data";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [createClusterOpen, setCreateClusterOpen] = useState(false);
  const [customizeRoadmapOpen, setCustomizeRoadmapOpen] = useState(false);
  const [selectedCluster, setSelectedCluster] = useState<string>("");
  const [newCluster, setNewCluster] = useState({ name: "", description: "", skills: "" });
  const [roadmapData, setRoadmapData] = useState({
    levels: "5",
    lessons: "45",
    challenges: "120",
    description: ""
  });

  const classStats = {
    totalStudents: mockStudents.length,
    averageStreak: Math.round(mockStudents.reduce((sum, s) => sum + s.currentStreak, 0) / mockStudents.length),
    averageProgress: Math.round(
      mockStudents.reduce((sum, s) => {
        const avgProgress = s.roadmap.reduce((acc, r) => acc + r.progress, 0) / s.roadmap.length;
        return sum + avgProgress;
      }, 0) / mockStudents.length
    ),
    activeInternships: internships.length,
  };

  const clusterDistribution = mockStudents
    .filter(s => s.cluster)
    .reduce((acc: any, student) => {
      acc[student.cluster!] = (acc[student.cluster!] || 0) + 1;
      return acc;
    }, {});

  const handleCreateCluster = () => {
    if (!newCluster.name.trim()) {
      toast({
        title: "Error",
        description: "Please enter a cluster name",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Cluster Created",
      description: `Successfully created ${newCluster.name} cluster`,
    });
    setCreateClusterOpen(false);
    setNewCluster({ name: "", description: "", skills: "" });
  };

  const handleCustomizeRoadmap = () => {
    toast({
      title: "Roadmap Updated",
      description: `Successfully updated roadmap for ${selectedCluster}`,
    });
    setCustomizeRoadmapOpen(false);
    setRoadmapData({ levels: "5", lessons: "45", challenges: "120", description: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Faculty Dashboard</h1>
            <p className="text-muted-foreground">Monitor and manage student progress</p>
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
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-3xl font-bold">{classStats.totalStudents}</p>
                </div>
                <Users className="w-12 h-12 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Streak</p>
                  <p className="text-3xl font-bold">{classStats.averageStreak}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Progress</p>
                  <p className="text-3xl font-bold">{classStats.averageProgress}%</p>
                </div>
                <Target className="w-12 h-12 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Internships</p>
                  <p className="text-3xl font-bold">{classStats.activeInternships}</p>
                </div>
                <Briefcase className="w-12 h-12 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="students" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            <TabsTrigger value="students">
              <GraduationCap className="w-4 h-4 mr-2" />
              Students
            </TabsTrigger>
            <TabsTrigger value="clusters">
              <BarChart3 className="w-4 h-4 mr-2" />
              Clusters
            </TabsTrigger>
            <TabsTrigger value="roadmaps">
              <BookOpen className="w-4 h-4 mr-2" />
              Roadmaps
            </TabsTrigger>
            <TabsTrigger value="partnerships">
              <Briefcase className="w-4 h-4 mr-2" />
              Partnerships
            </TabsTrigger>
          </TabsList>

          {/* Students Tab */}
          <TabsContent value="students">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Student Management</CardTitle>
                <CardDescription>View and manage individual student progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockStudents.map((student) => (
                    <Card key={student.id} className="hover:shadow-custom-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                          <div className="text-4xl">{student.avatar}</div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h3 className="font-semibold text-lg">{student.name}</h3>
                                <p className="text-sm text-muted-foreground">{student.email}</p>
                              </div>
                              <Badge variant={student.isNewStudent ? "outline" : "default"}>
                                {student.isNewStudent ? "New Student" : "Active"}
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                              <div>
                                <p className="text-xs text-muted-foreground">Cluster</p>
                                <p className="font-semibold text-sm">{student.cluster || 'Not assigned'}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Streak</p>
                                <p className="font-semibold text-sm">{student.currentStreak} days</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Points</p>
                                <p className="font-semibold text-sm">{student.totalPoints}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Rank</p>
                                <p className="font-semibold text-sm">
                                  #{leaderboard.find(l => l.studentId === student.id)?.rank || '-'}
                                </p>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Overall Progress</span>
                                <span className="font-semibold">
                                  {Math.round(
                                    student.roadmap.reduce((sum, r) => sum + r.progress, 0) / student.roadmap.length
                                  )}%
                                </span>
                              </div>
                              <Progress 
                                value={
                                  student.roadmap.reduce((sum, r) => sum + r.progress, 0) / student.roadmap.length
                                } 
                              />
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4 mr-2" />
                            Manage
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Clusters Tab */}
          <TabsContent value="clusters">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Cluster Analytics</CardTitle>
                    <CardDescription>Student distribution across different learning paths</CardDescription>
                  </div>
                  <Dialog open={createClusterOpen} onOpenChange={setCreateClusterOpen}>
                    <DialogTrigger asChild>
                      <Button className="shadow-glow">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Cluster
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Create New Cluster</DialogTitle>
                        <DialogDescription>
                          Define a new learning cluster for students
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="cluster-name">Cluster Name</Label>
                          <Input
                            id="cluster-name"
                            placeholder="e.g., Full Stack Development"
                            value={newCluster.name}
                            onChange={(e) => setNewCluster({ ...newCluster, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cluster-desc">Description</Label>
                          <Textarea
                            id="cluster-desc"
                            placeholder="Describe the learning path and objectives..."
                            value={newCluster.description}
                            onChange={(e) => setNewCluster({ ...newCluster, description: e.target.value })}
                            rows={3}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cluster-skills">Key Skills (comma-separated)</Label>
                          <Input
                            id="cluster-skills"
                            placeholder="React, Node.js, MongoDB, etc."
                            value={newCluster.skills}
                            onChange={(e) => setNewCluster({ ...newCluster, skills: e.target.value })}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setCreateClusterOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleCreateCluster}>Create Cluster</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(clusterDistribution).map(([cluster, count]: [string, any]) => (
                    <div key={cluster}>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold">{cluster}</span>
                        <span className="text-muted-foreground">{count} students</span>
                      </div>
                      <Progress value={(count / mockStudents.length) * 100} />
                    </div>
                  ))}
                  
                  {Object.keys(clusterDistribution).length === 0 && (
                    <p className="text-center text-muted-foreground py-8">
                      No students assigned to clusters yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roadmaps Tab */}
          <TabsContent value="roadmaps">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Roadmap Management</CardTitle>
                <CardDescription>Customize learning paths for students and clusters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(clusterDistribution).map(([cluster]) => (
                    <Card key={cluster} className="hover:shadow-custom-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-lg mb-1">{cluster}</h3>
                            <p className="text-sm text-muted-foreground">5 levels • 45 lessons • 120 challenges</p>
                          </div>
                          <Button 
                            variant="outline"
                            onClick={() => {
                              setSelectedCluster(cluster);
                              setCustomizeRoadmapOpen(true);
                            }}
                          >
                            <Settings className="w-4 h-4 mr-2" />
                            Customize
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {Object.keys(clusterDistribution).length === 0 && (
                    <p className="text-center text-muted-foreground py-8">
                      Create clusters first to manage roadmaps
                    </p>
                  )}
                  
                  <Button className="w-full" variant="outline">
                    <Target className="w-4 h-4 mr-2" />
                    Create New Roadmap
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Dialog open={customizeRoadmapOpen} onOpenChange={setCustomizeRoadmapOpen}>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Customize Roadmap: {selectedCluster}</DialogTitle>
                  <DialogDescription>
                    Modify the learning path structure and content
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="levels">Number of Levels</Label>
                      <Input
                        id="levels"
                        type="number"
                        value={roadmapData.levels}
                        onChange={(e) => setRoadmapData({ ...roadmapData, levels: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lessons">Total Lessons</Label>
                      <Input
                        id="lessons"
                        type="number"
                        value={roadmapData.lessons}
                        onChange={(e) => setRoadmapData({ ...roadmapData, lessons: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="challenges">Total Challenges</Label>
                      <Input
                        id="challenges"
                        type="number"
                        value={roadmapData.challenges}
                        onChange={(e) => setRoadmapData({ ...roadmapData, challenges: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="roadmap-desc">Roadmap Description</Label>
                    <Textarea
                      id="roadmap-desc"
                      placeholder="Describe the learning objectives and outcomes..."
                      value={roadmapData.description}
                      onChange={(e) => setRoadmapData({ ...roadmapData, description: e.target.value })}
                      rows={4}
                    />
                  </div>
                  <div className="border rounded-lg p-4 space-y-3">
                    <h4 className="font-semibold text-sm">Content Management</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>• Add/remove videos for each level</p>
                      <p>• Configure assignments and challenges</p>
                      <p>• Set completion criteria</p>
                      <p>• Define skill progression</p>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setCustomizeRoadmapOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCustomizeRoadmap}>Save Changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Partnerships Tab */}
          <TabsContent value="partnerships">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Industry Partnerships</CardTitle>
                <CardDescription>Manage relationships with hiring partners</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <p className="text-4xl font-bold text-primary mb-2">{internships.length}</p>
                          <p className="text-sm text-muted-foreground">Active Internship Postings</p>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <p className="text-4xl font-bold text-success mb-2">95%</p>
                          <p className="text-sm text-muted-foreground">Student Satisfaction Rate</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-primary text-primary-foreground">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <Award className="w-12 h-12 mx-auto mb-3" />
                        <h3 className="text-xl font-semibold mb-2">Partnership Benefits</h3>
                        <ul className="text-sm space-y-1 text-primary-foreground/90">
                          <li>✓ Direct access to skilled candidates</li>
                          <li>✓ 50% reduced hiring costs</li>
                          <li>✓ Pre-vetted student profiles</li>
                          <li>✓ Custom skill assessments</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Button className="w-full shadow-glow">
                    <Briefcase className="w-4 h-4 mr-2" />
                    Add New Partnership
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

export default FacultyDashboard;
