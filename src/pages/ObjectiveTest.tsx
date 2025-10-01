import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Brain, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { objectiveTestQuestions } from "@/data/data";
import { toast } from "sonner";

const ObjectiveTest = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const question = objectiveTestQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / objectiveTestQuestions.length) * 100;

  const handleNext = () => {
    if (selectedAnswer === null) {
      toast.error("Please select an answer");
      return;
    }

    setAnswers({ ...answers, [currentQuestion]: selectedAnswer });
    
    if (currentQuestion < objectiveTestQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1] ?? null);
    } else {
      // Calculate score
      let score = 0;
      objectiveTestQuestions.forEach((q, index) => {
        if (answers[index] === q.correctAnswer) {
          score++;
        }
      });
      
      // Store test completion
      localStorage.setItem('testScore', score.toString());
      localStorage.setItem('testCompleted', 'true');
      
      toast.success(`Test completed! Score: ${score}/${objectiveTestQuestions.length}`);
      navigate('/interest-form');
    }
  };

  const handleAutoFill = () => {
    const autoAnswers: { [key: number]: number } = {};
    objectiveTestQuestions.forEach((q, index) => {
      autoAnswers[index] = q.correctAnswer;
    });
    setAnswers(autoAnswers);
    localStorage.setItem('testScore', objectiveTestQuestions.length.toString());
    localStorage.setItem('testCompleted', 'true');
    toast.success("Test auto-filled with correct answers!");
    navigate('/interest-form');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background p-4">
      <div className="container mx-auto max-w-3xl py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold">Objective Test</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-5 h-5" />
            <span>No Time Limit</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">
              Question {currentQuestion + 1} of {objectiveTestQuestions.length}
            </span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="shadow-custom-lg mb-6 animate-scale-in">
          <CardHeader>
            <CardDescription className="text-xs uppercase tracking-wide">
              {question.category}
            </CardDescription>
            <CardTitle className="text-xl">{question.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAnswer?.toString()} onValueChange={(val) => setSelectedAnswer(parseInt(val))}>
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg hover:bg-secondary transition-colors">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 justify-between">
          <Button 
            variant="outline" 
            onClick={handleAutoFill}
            className="shadow-custom-md"
          >
            Auto-fill Mock Data
          </Button>
          <Button 
            onClick={handleNext}
            className="shadow-glow"
            size="lg"
          >
            {currentQuestion < objectiveTestQuestions.length - 1 ? 'Next Question' : 'Submit Test'}
          </Button>
        </div>

        {/* Helper Text */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Take your time. This test helps us personalize your learning journey.
        </p>
      </div>
    </div>
  );
};

export default ObjectiveTest;
