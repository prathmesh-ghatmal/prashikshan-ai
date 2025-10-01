import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { mockStudents, mockFaculty, mockIndustry } from "@/data/data";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<string>("");
  const [user, setUser] = useState<string>("");

  const getUserOptions = () => {
    switch (role) {
      case 'student':
        return mockStudents.map(s => ({ value: s.id, label: s.name }));
      case 'faculty':
        return mockFaculty.map(f => ({ value: f.id, label: f.name }));
      case 'industry':
        return mockIndustry.map(i => ({ value: i.id, label: i.name }));
      default:
        return [];
    }
  };

  const handleLogin = () => {
    if (!role || !user) {
      toast.error("Please select both role and user");
      return;
    }

    // Store user session
    localStorage.setItem('currentUserId', user);
    localStorage.setItem('currentUserRole', role);

    toast.success("Login successful!");

    // Route based on role and user type
    if (role === 'student') {
      const student = mockStudents.find(s => s.id === user);
      if (student?.isNewStudent && !student.completedTest) {
        navigate('/test');
      } else {
        navigate('/student');
      }
    } else if (role === 'faculty') {
      navigate('/faculty');
    } else if (role === 'industry') {
      navigate('/industry');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-custom-lg animate-scale-in">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-primary p-4 rounded-2xl shadow-glow">
              <Brain className="w-12 h-12 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-3xl bg-gradient-primary bg-clip-text text-transparent">
            Welcome Back
          </CardTitle>
          <CardDescription>Sign in to continue your learning journey</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="role">Select Your Role</Label>
            <Select value={role} onValueChange={(value) => { setRole(value); setUser(""); }}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Choose role..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="faculty">Faculty</SelectItem>
                <SelectItem value="industry">Industry Partner</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {role && (
            <div className="space-y-2 animate-fade-in">
              <Label htmlFor="user">Select User</Label>
              <Select value={user} onValueChange={setUser}>
                <SelectTrigger id="user">
                  <SelectValue placeholder="Choose user..." />
                </SelectTrigger>
                <SelectContent>
                  {getUserOptions().map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <Button 
            className="w-full shadow-glow" 
            size="lg"
            onClick={handleLogin}
            disabled={!role || !user}
          >
            Sign In
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            <p>Demo Mode: Select any user to explore the platform</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
