import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Brain, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { interestFormFields, clusterMapping, mockStudents } from "@/data/data";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const InterestForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<any>({});
  const [showClusterDialog, setShowClusterDialog] = useState(false);
  const [assignedCluster, setAssignedCluster] = useState("");

  const handleMultiSelectChange = (fieldId: string, value: string, checked: boolean) => {
    const current = formData[fieldId] || [];
    if (checked) {
      setFormData({ ...formData, [fieldId]: [...current, value] });
    } else {
      setFormData({ ...formData, [fieldId]: current.filter((v: string) => v !== value) });
    }
  };

  const handleAutoFill = () => {
    const mockData = {
      domain: 'Artificial Intelligence / Machine Learning',
      skills: ['Python', 'Machine Learning', 'Data Analysis'],
      experience: 'Intermediate (1-3 years)',
      goal: 'Get an internship',
      time: '2-4 hours',
    };
    setFormData(mockData);
    toast.success("Form auto-filled with mock data!");
  };

  const handleSubmit = () => {
    // Check if all fields are filled
    const requiredFields = interestFormFields.filter(f => f.type !== 'text');
    const missingFields = requiredFields.filter(f => !formData[f.id] || (Array.isArray(formData[f.id]) && formData[f.id].length === 0));
    
    if (missingFields.length > 0) {
      toast.error("Please fill all required fields");
      return;
    }

    const testScore = parseInt(localStorage.getItem('testScore') || '0');
    const cluster = clusterMapping(testScore, formData);
    
    setAssignedCluster(cluster);
    
    // Update student data
    const currentUserId = localStorage.getItem('currentUserId');
    localStorage.setItem('studentCluster', cluster);
    localStorage.setItem('interestFormCompleted', 'true');
    
    setShowClusterDialog(true);
  };

  const handleContinue = () => {
    setShowClusterDialog(false);
    toast.success("Your personalized roadmap is ready!");
    navigate('/student');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background p-4">
      <div className="container mx-auto max-w-2xl py-8">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Brain className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold">Interest Profile</span>
        </div>

        <Card className="shadow-custom-lg animate-scale-in">
          <CardHeader>
            <CardTitle>Tell us about your interests</CardTitle>
            <CardDescription>
              This helps us create a personalized learning roadmap for you
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {interestFormFields.map((field) => (
              <div key={field.id} className="space-y-3">
                <Label className="text-base">{field.label}</Label>
                
                {field.type === 'select' && (
                  <Select value={formData[field.id]} onValueChange={(val) => setFormData({ ...formData, [field.id]: val })}>
                    <SelectTrigger>
                      <SelectValue placeholder={field.placeholder || "Select an option..."} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options?.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                {field.type === 'multiselect' && (
                  <div className="grid grid-cols-2 gap-3">
                    {field.options?.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${field.id}-${option}`}
                          checked={formData[field.id]?.includes(option) || false}
                          onCheckedChange={(checked) => handleMultiSelectChange(field.id, option, checked as boolean)}
                        />
                        <Label htmlFor={`${field.id}-${option}`} className="text-sm cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="flex gap-4 pt-4">
              <Button 
                variant="outline" 
                onClick={handleAutoFill}
                className="shadow-custom-md"
              >
                Auto-fill Mock Data
              </Button>
              <Button 
                onClick={handleSubmit}
                className="flex-1 shadow-glow"
                size="lg"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate My Roadmap
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cluster Assignment Dialog */}
      <Dialog open={showClusterDialog} onOpenChange={setShowClusterDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-success p-4 rounded-full animate-bounce-small">
                  <Sparkles className="w-8 h-8 text-success-foreground" />
                </div>
              </div>
              Congratulations!
            </DialogTitle>
            <DialogDescription className="text-center text-base pt-4">
              Based on your test results and interests, you have been placed in the
              <div className="text-xl font-bold text-primary mt-2 mb-4">
                {assignedCluster}
              </div>
              cluster. Your personalized learning roadmap is now ready!
            </DialogDescription>
          </DialogHeader>
          <Button onClick={handleContinue} size="lg" className="w-full shadow-glow">
            Continue to Dashboard
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InterestForm;
