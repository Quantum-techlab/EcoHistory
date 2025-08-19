import { useState } from "react";
import { useGameState } from "@/lib/stores/useGameState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft, PlayCircle } from "lucide-react";

export default function Tutorial() {
  const { startGame, returnToMenu } = useGameState();
  const [currentStep, setCurrentStep] = useState(0);

  const tutorialSteps = [
    {
      title: "Welcome to Chronicle Builders",
      content: (
        <div className="tutorial-content">
          <p>
            Build sustainable communities throughout different historical periods. 
            Learn from the past to create a better future!
          </p>
          <img src="/api/placeholder/400/200" alt="Game overview" className="tutorial-image" />
        </div>
      )
    },
    {
      title: "Resource Management",
      content: (
        <div className="tutorial-content">
          <p>Manage four key resources:</p>
          <ul>
            <li><strong>Wood:</strong> For construction and fuel</li>
            <li><strong>Stone:</strong> For durable buildings</li>
            <li><strong>Food:</strong> To feed your population</li>
            <li><strong>Population:</strong> Your community members</li>
          </ul>
          <p>Watch your resources carefully - some are renewable, others are not!</p>
        </div>
      )
    },
    {
      title: "Sustainable Building",
      content: (
        <div className="tutorial-content">
          <p>Choose buildings that promote sustainability:</p>
          <ul>
            <li><strong>Wind Mills:</strong> Generate renewable energy</li>
            <li><strong>Solar Panels:</strong> Harness the sun's power</li>
            <li><strong>Recycling Centers:</strong> Reduce waste</li>
          </ul>
          <p>Sustainable choices lead to long-term prosperity!</p>
        </div>
      )
    },
    {
      title: "Historical Periods",
      content: (
        <div className="tutorial-content">
          <p>
            Explore different time periods, each with unique challenges and opportunities:
          </p>
          <ul>
            <li>Stone Age: Basic survival and tool-making</li>
            <li>Medieval: Agriculture and craftsmanship</li>
            <li>Industrial: Technology and urbanization</li>
            <li>Modern: Environmental awareness</li>
          </ul>
          <p>Learn from each era's sustainable practices!</p>
        </div>
      )
    },
    {
      title: "Building Your Community",
      content: (
        <div className="tutorial-content">
          <p>Click on buildings in the right panel, then click on the map to place them.</p>
          <p>Each building has different costs and benefits:</p>
          <ul>
            <li>Houses provide shelter for more people</li>
            <li>Farms produce food sustainably</li>
            <li>Mills process resources efficiently</li>
          </ul>
          <p>Plan your layout carefully for maximum efficiency!</p>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = tutorialSteps[currentStep];

  return (
    <div className="tutorial-overlay">
      <Card className="tutorial-card">
        <CardHeader>
          <CardTitle className="tutorial-title">
            {currentStepData.title}
          </CardTitle>
          <div className="tutorial-progress">
            Step {currentStep + 1} of {tutorialSteps.length}
          </div>
        </CardHeader>
        <CardContent>
          {currentStepData.content}
          
          <div className="tutorial-navigation">
            <Button
              onClick={prevStep}
              disabled={currentStep === 0}
              variant="outline"
            >
              <ChevronLeft size={16} />
              Previous
            </Button>
            
            <div className="tutorial-dots">
              {tutorialSteps.map((_, index) => (
                <div
                  key={index}
                  className={`tutorial-dot ${index === currentStep ? 'active' : ''}`}
                />
              ))}
            </div>

            {currentStep === tutorialSteps.length - 1 ? (
              <Button onClick={startGame} className="start-game-button">
                <PlayCircle size={16} />
                Start Building
              </Button>
            ) : (
              <Button onClick={nextStep}>
                Next
                <ChevronRight size={16} />
              </Button>
            )}
          </div>
          
          <div className="tutorial-footer">
            <Button
              onClick={returnToMenu}
              variant="ghost"
              size="sm"
            >
              Skip Tutorial
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
