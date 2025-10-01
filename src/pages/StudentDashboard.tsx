import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Flame, Trophy, Target, BookOpen, Briefcase, Award, 
  Lock, CheckCircle2, PlayCircle, FileText, Code, Brain,
  TrendingUp, Users, Calendar
} from "lucide-react";
import { mockStudents, leaderboard, dailyChallenges, internships, type Student } from "@/data/data";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const currentUserId = localStorage.getItem('currentUserId');

  useEffect(() => {
    if (!currentUserId) {
      navigate('/login');
      return;
    }
    
    const foundStudent = mockStudents.find(s => s.id === currentUserId);
    if (!foundStudent) {
      navigate('/login');
      return;
    }
    
    setStudent(foundStudent);
  }, [currentUserId, navigate]);

  if (!student) return null;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-success';
      case 'medium': return 'bg-accent';
      case 'hard': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-5 h-5 text-success" />;
      case 'unlocked': return <PlayCircle className="w-5 h-5 text-primary" />;
      case 'locked': return <Lock className="w-5 h-5 text-muted-foreground" />;
      default: return null;
    }
  };

  const handleChallengeStart = (challengeId: string) => {
    toast.success("Challenge started! Good luck!");
  };

  const handleLevelClick = (levelId: number, status: string) => {
    if (status === 'locked') {
      toast.error("Complete previous levels to unlock this one!");
    } else {
      toast.info("Opening level content...");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {student.name}! {student.avatar}
            </h1>
            <p className="text-muted-foreground">
              {student.cluster && `${student.cluster} Track`}
            </p>
          </div>
          <Button variant="outline" onClick={() => {
            localStorage.clear();
            navigate('/login');
          }}>
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-custom-md hover:shadow-custom-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                  <p className="text-3xl font-bold">{student.currentStreak}</p>
                </div>
                <Flame className="w-12 h-12 text-accent animate-bounce-small" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-custom-md hover:shadow-custom-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Points</p>
                  <p className="text-3xl font-bold">{student.totalPoints}</p>
                </div>
                <Trophy className="w-12 h-12 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md hover:shadow-custom-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Achievements</p>
                  <p className="text-3xl font-bold">
                    {student.achievements.filter(a => a.unlocked).length}/{student.achievements.length}
                  </p>
                </div>
                <Award className="w-12 h-12 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-custom-md hover:shadow-custom-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Rank</p>
                  <p className="text-3xl font-bold">
                    #{leaderboard.find(l => l.studentId === student.id)?.rank || '-'}
                  </p>
                </div>
                <TrendingUp className="w-12 h-12 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto">
            <TabsTrigger value="roadmap">
              <Target className="w-4 h-4 mr-2" />
              Roadmap
            </TabsTrigger>
            <TabsTrigger value="challenges">
              <Code className="w-4 h-4 mr-2" />
              Challenges
            </TabsTrigger>
            <TabsTrigger value="leaderboard">
              <Trophy className="w-4 h-4 mr-2" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="achievements">
              <Award className="w-4 h-4 mr-2" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="internships">
              <Briefcase className="w-4 h-4 mr-2" />
              Internships
            </TabsTrigger>
          </TabsList>

          {/* Roadmap Tab */}
          <TabsContent value="roadmap" className="space-y-4">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Your Learning Roadmap</CardTitle>
                <CardDescription>Progress through levels to unlock advanced content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {student.roadmap.map((level) => (
                  <Card 
                    key={level.id}
                    className={`transition-all duration-300 ${
                      level.status === 'locked' ? 'opacity-60' : 'hover:shadow-custom-md cursor-pointer'
                    }`}
                    onClick={() => handleLevelClick(level.id, level.status)}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            {getStatusIcon(level.status)}
                            <h3 className="text-xl font-semibold">Level {level.id}: {level.title}</h3>
                            <Badge variant={level.status === 'completed' ? 'default' : 'outline'}>
                              {level.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{level.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{level.progress}%</p>
                          <p className="text-xs text-muted-foreground">Complete</p>
                        </div>
                      </div>
                      
                      <Progress value={level.progress} className="mb-4" />
                      
                      {level.status !== 'locked' && (
                        <div className="grid md:grid-cols-3 gap-4 mt-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm font-semibold">
                              <PlayCircle className="w-4 h-4" />
                              Videos ({level.videos.length})
                            </div>
                            {level.videos.slice(0, 2).map(video => (
                              <div key={video.id} className="text-sm flex items-center gap-2">
                                {video.completed ? <CheckCircle2 className="w-3 h-3 text-success" /> : <PlayCircle className="w-3 h-3" />}
                                <span className={video.completed ? 'line-through text-muted-foreground' : ''}>
                                  {video.title}
                                </span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm font-semibold">
                              <FileText className="w-4 h-4" />
                              Assignments ({level.assignments.length})
                            </div>
                            {level.assignments.slice(0, 2).map(assignment => (
                              <div key={assignment.id} className="text-sm flex items-center gap-2">
                                <Badge variant={assignment.status === 'graded' ? 'default' : 'outline'} className="text-xs">
                                  {assignment.status}
                                </Badge>
                                <span>{assignment.title}</span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm font-semibold">
                              <Brain className="w-4 h-4" />
                              Challenges ({level.challenges.length})
                            </div>
                            {level.challenges.map(challenge => (
                              <div key={challenge.id} className="text-sm flex items-center gap-2">
                                {challenge.completed ? <CheckCircle2 className="w-3 h-3 text-success" /> : <Code className="w-3 h-3" />}
                                <Badge className={`text-xs ${getDifficultyColor(challenge.difficulty)}`}>
                                  {challenge.difficulty}
                                </Badge>
                                <span>{challenge.points} pts</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Daily Challenges Tab */}
          <TabsContent value="challenges" className="space-y-4">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-primary" />
                  Daily Challenges
                </CardTitle>
                <CardDescription>Complete daily challenges to earn bonus points and maintain your streak</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dailyChallenges.map((challenge) => (
                  <Card key={challenge.id} className="hover:shadow-custom-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            {challenge.type === 'coding' ? <Code className="w-5 h-5" /> : <Brain className="w-5 h-5" />}
                            <h3 className="font-semibold">{challenge.title}</h3>
                            <Badge className={getDifficultyColor(challenge.difficulty)}>
                              {challenge.difficulty}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{challenge.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Trophy className="w-4 h-4 text-accent" />
                              {challenge.points} points
                            </span>
                            <span className="text-muted-foreground">{challenge.type}</span>
                          </div>
                        </div>
                        <Button onClick={() => handleChallengeStart(challenge.id)} className="shadow-glow">
                          Start Challenge
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-6 h-6 text-primary" />
                  Leaderboard
                </CardTitle>
                <CardDescription>See how you rank against other learners</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((entry) => (
                    <div 
                      key={entry.studentId}
                      className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                        entry.studentId === student.id 
                          ? 'bg-gradient-primary text-primary-foreground shadow-glow' 
                          : 'bg-card hover:bg-secondary'
                      }`}
                    >
                      <div className="text-2xl font-bold w-12 text-center">
                        {entry.rank <= 3 ? ['🥇', '🥈', '🥉'][entry.rank - 1] : `#${entry.rank}`}
                      </div>
                      <div className="text-2xl">{entry.avatar}</div>
                      <div className="flex-1">
                        <p className="font-semibold">{entry.name}</p>
                        <p className={`text-sm ${entry.studentId === student.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                          {entry.cluster}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{entry.points}</p>
                        <p className={`text-sm ${entry.studentId === student.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                          points
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-5 h-5 text-accent" />
                        <span className="font-semibold">{entry.streak}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Achievements & Badges</CardTitle>
                <CardDescription>Unlock achievements by completing challenges and milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {student.achievements.map((achievement) => (
                    <Card 
                      key={achievement.id}
                      className={`transition-all ${
                        achievement.unlocked 
                          ? 'shadow-custom-md hover:shadow-custom-lg' 
                          : 'opacity-50'
                      }`}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className={`text-5xl ${achievement.unlocked ? 'animate-bounce-small' : 'grayscale'}`}>
                            {achievement.icon}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">{achievement.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                            {achievement.unlocked && achievement.unlockedDate && (
                              <p className="text-xs text-muted-foreground">
                                Unlocked on {new Date(achievement.unlockedDate).toLocaleDateString()}
                              </p>
                            )}
                            {!achievement.unlocked && (
                              <Badge variant="outline" className="text-xs">Locked</Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Internships Tab */}
          <TabsContent value="internships">
            <Card className="shadow-custom-lg">
              <CardHeader>
                <CardTitle>Recommended Internships</CardTitle>
                <CardDescription>Opportunities matched to your skills and learning path</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {internships
                    .filter(int => student.cluster && int.cluster.includes(student.cluster))
                    .map((internship) => (
                    <Card key={internship.id} className="hover:shadow-custom-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-4 flex-1">
                            <div className="text-4xl">{internship.companyLogo}</div>
                            <div className="flex-1">
                              <h3 className="text-xl font-semibold mb-1">{internship.position}</h3>
                              <p className="text-lg text-muted-foreground mb-2">{internship.company}</p>
                              <p className="text-sm text-muted-foreground mb-3">{internship.description}</p>
                              
                              <div className="flex flex-wrap gap-2 mb-3">
                                {internship.skills.map(skill => (
                                  <Badge key={skill} variant="secondary">{skill}</Badge>
                                ))}
                              </div>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground">Duration</p>
                                  <p className="font-semibold">{internship.duration}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Stipend</p>
                                  <p className="font-semibold">{internship.stipend}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Location</p>
                                  <p className="font-semibold">{internship.location}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Type</p>
                                  <Badge>{internship.type}</Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t">
                          <span className="text-sm text-muted-foreground">
                            {internship.applicants} applicants
                          </span>
                          <Button className="shadow-glow">Apply Now</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentDashboard;
