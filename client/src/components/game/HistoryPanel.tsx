import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getHistoricalPeriods, getCurrentPeriodInfo } from "@/lib/game/HistoricalPeriods";
import { ChevronLeft, ChevronRight, BookOpen, Award } from "lucide-react";

export default function HistoryPanel() {
  const [currentPeriod, setCurrentPeriod] = useState(0);
  const periods = getHistoricalPeriods();
  const currentPeriodInfo = getCurrentPeriodInfo(currentPeriod);

  const nextPeriod = () => {
    if (currentPeriod < periods.length - 1) {
      setCurrentPeriod(currentPeriod + 1);
    }
  };

  const prevPeriod = () => {
    if (currentPeriod > 0) {
      setCurrentPeriod(currentPeriod - 1);
    }
  };

  return (
    <Card className="history-panel">
      <CardHeader>
        <CardTitle className="panel-title">
          <BookOpen size={20} />
          Historical Context
        </CardTitle>
      </CardHeader>
      <CardContent className="history-content">
        <div className="period-navigation">
          <Button
            onClick={prevPeriod}
            disabled={currentPeriod === 0}
            size="sm"
            variant="outline"
          >
            <ChevronLeft size={16} />
          </Button>
          
          <div className="period-info">
            <h3 className="period-name">{currentPeriodInfo.name}</h3>
            <span className="period-years">{currentPeriodInfo.years}</span>
          </div>
          
          <Button
            onClick={nextPeriod}
            disabled={currentPeriod === periods.length - 1}
            size="sm"
            variant="outline"
          >
            <ChevronRight size={16} />
          </Button>
        </div>

        <div className="period-details">
          <p className="period-description">{currentPeriodInfo.description}</p>
          
          <div className="historical-facts">
            <h4>Historical Insights</h4>
            <ul>
              {currentPeriodInfo.facts.map((fact, index) => (
                <li key={index} className="fact-item">{fact}</li>
              ))}
            </ul>
          </div>

          <div className="sustainable-practices">
            <h4>Sustainable Practices of the Era</h4>
            <div className="practices-list">
              {currentPeriodInfo.sustainablePractices.map((practice, index) => (
                <Badge key={index} variant="secondary" className="practice-badge">
                  {practice}
                </Badge>
              ))}
            </div>
          </div>

          <div className="achievements">
            <h4>
              <Award size={16} />
              Period Goals
            </h4>
            <ul>
              {currentPeriodInfo.goals.map((goal, index) => (
                <li key={index} className="goal-item">{goal}</li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
