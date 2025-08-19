import { useResources } from "@/lib/stores/useResources";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, Home, Utensils, Users } from "lucide-react";

export default function ResourcePanel() {
  const { resources } = useResources();

  const resourceIcons = {
    wood: Leaf,
    stone: Home,
    food: Utensils,
    population: Users,
  };

  return (
    <Card className="resource-panel">
      <CardHeader>
        <CardTitle className="panel-title">Resources</CardTitle>
      </CardHeader>
      <CardContent className="resource-list">
        {Object.entries(resources).map(([type, amount]) => {
          const Icon = resourceIcons[type as keyof typeof resourceIcons];
          const maxAmount = type === 'population' ? 100 : 500;
          const percentage = (amount / maxAmount) * 100;
          
          return (
            <div key={type} className="resource-item">
              <div className="resource-header">
                <Icon size={20} className="resource-icon" />
                <span className="resource-name">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                <span className="resource-amount">{amount}/{maxAmount}</span>
              </div>
              <Progress value={percentage} className="resource-progress" />
              {type === 'food' && amount < 50 && (
                <div className="resource-warning">Low food supply!</div>
              )}
              {type === 'wood' && amount < 20 && (
                <div className="resource-warning">Wood shortage!</div>
              )}
            </div>
          );
        })}
        
        {/* Sustainability Metrics */}
        <div className="sustainability-section">
          <h4 className="sustainability-title">Sustainability</h4>
          <div className="sustainability-item">
            <span>Renewable Energy:</span>
            <span className="sustainability-value">45%</span>
          </div>
          <div className="sustainability-item">
            <span>Waste Recycled:</span>
            <span className="sustainability-value">78%</span>
          </div>
          <div className="sustainability-item">
            <span>Forest Coverage:</span>
            <span className="sustainability-value">62%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
