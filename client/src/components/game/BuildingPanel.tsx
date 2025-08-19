import { useBuildings } from "@/lib/stores/useBuildings";
import { useResources } from "@/lib/stores/useResources";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BuildingTypes, getBuildingInfo } from "@/lib/game/BuildingTypes";

export default function BuildingPanel() {
  const { selectedBuildingType, selectBuildingType, clearSelection } = useBuildings();
  const { resources, canAfford } = useResources();

  const buildingCategories = {
    "Housing": [BuildingTypes.HUT, BuildingTypes.HOUSE, BuildingTypes.LONGHOUSE],
    "Resources": [BuildingTypes.LUMBER_MILL, BuildingTypes.QUARRY, BuildingTypes.FARM],
    "Sustainable": [BuildingTypes.WIND_MILL, BuildingTypes.SOLAR_PANEL, BuildingTypes.RECYCLING_CENTER],
  };

  return (
    <Card className="building-panel">
      <CardHeader>
        <CardTitle className="panel-title">Buildings</CardTitle>
        {selectedBuildingType && (
          <Button
            onClick={clearSelection}
            size="sm"
            variant="outline"
            className="clear-selection"
          >
            Cancel Building
          </Button>
        )}
      </CardHeader>
      <CardContent className="building-categories">
        {Object.entries(buildingCategories).map(([category, buildings]) => (
          <div key={category} className="building-category">
            <h4 className="category-title">{category}</h4>
            <div className="building-grid">
              {buildings.map((buildingType) => {
                const info = getBuildingInfo(buildingType);
                const affordable = canAfford(info.cost);
                const isSelected = selectedBuildingType === buildingType;

                return (
                  <Button
                    key={buildingType}
                    onClick={() => selectBuildingType(buildingType)}
                    className={`building-button ${isSelected ? 'selected' : ''} ${!affordable ? 'disabled' : ''}`}
                    disabled={!affordable}
                    variant={isSelected ? "default" : "outline"}
                  >
                    <div className="building-info">
                      <div className="building-name">{info.name}</div>
                      <div className="building-cost">
                        {Object.entries(info.cost).map(([resource, amount]) => (
                          <span key={resource} className="cost-item">
                            {amount} {resource}
                          </span>
                        ))}
                      </div>
                      <div className="building-description">{info.description}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
