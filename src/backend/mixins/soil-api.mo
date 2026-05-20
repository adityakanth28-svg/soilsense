import Types "../types/soil";
import Common "../types/common";
import SoilLib "../lib/soil";

mixin () {
  public query func getSoilProfiles() : async [Types.SoilProfile] {
    SoilLib.getSoilProfiles();
  };

  public query func getCropThresholds() : async [Types.CropThreshold] {
    SoilLib.getCropThresholds();
  };

  public func calculateRisk(input : Common.RiskInput) : async Common.RiskResult {
    SoilLib.calculateRisk(input);
  };
}
