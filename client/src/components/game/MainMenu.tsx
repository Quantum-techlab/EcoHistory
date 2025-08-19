import { useGameState } from "@/lib/stores/useGameState";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MainMenu() {
  const { startGame, showTutorial } = useGameState();

  return (
    <div className="main-menu">
      <div className="menu-background">
        <div className="menu-content">
          <Card className="menu-card">
            <CardHeader className="text-center">
              <CardTitle className="game-title">
                <h1>Chronicle Builders</h1>
                <p>A Historical Community Management Game</p>
              </CardTitle>
            </CardHeader>
            <CardContent className="menu-options">
              <Button 
                onClick={startGame} 
                className="menu-button primary"
                size="lg"
              >
                Start New Settlement
              </Button>
              <Button 
                onClick={showTutorial} 
                className="menu-button secondary"
                size="lg"
                variant="outline"
              >
                Learn to Build
              </Button>
              <div className="menu-description">
                <p>
                  Build sustainable communities throughout history. 
                  Manage resources wisely, learn from the past, and create 
                  a thriving civilization that respects the environment.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
