import Types "../types/soil";
import Common "../types/common";
import Float "mo:core/Float";

module {
  public func getSoilProfiles() : [Types.SoilProfile] {
    [
      {
        id = 1;
        name = "Desert Cotton Field";
        location = "Imperial Valley, CA";
        soilType = "Sandy Loam";
        dataPoints = [
          { month = "Jan"; ec = 6.2; moisture = 18.0 },
          { month = "Feb"; ec = 6.5; moisture = 17.5 },
          { month = "Mar"; ec = 7.1; moisture = 16.8 },
          { month = "Apr"; ec = 7.8; moisture = 15.2 },
          { month = "May"; ec = 8.4; moisture = 13.6 },
          { month = "Jun"; ec = 9.2; moisture = 11.0 },
          { month = "Jul"; ec = 9.8; moisture = 10.2 },
          { month = "Aug"; ec = 9.5; moisture = 10.8 },
          { month = "Sep"; ec = 8.9; moisture = 12.4 },
          { month = "Oct"; ec = 8.1; moisture = 14.1 },
          { month = "Nov"; ec = 7.3; moisture = 16.0 },
          { month = "Dec"; ec = 6.8; moisture = 17.2 }
        ];
      },
      {
        id = 2;
        name = "Greenhouse Bed";
        location = "Almeria, Spain";
        soilType = "Loam";
        dataPoints = [
          { month = "Jan"; ec = 1.1; moisture = 62.0 },
          { month = "Feb"; ec = 1.2; moisture = 61.5 },
          { month = "Mar"; ec = 1.0; moisture = 63.0 },
          { month = "Apr"; ec = 1.3; moisture = 60.0 },
          { month = "May"; ec = 1.2; moisture = 61.0 },
          { month = "Jun"; ec = 1.4; moisture = 59.5 },
          { month = "Jul"; ec = 1.5; moisture = 58.0 },
          { month = "Aug"; ec = 1.6; moisture = 57.5 },
          { month = "Sep"; ec = 1.4; moisture = 59.0 },
          { month = "Oct"; ec = 1.2; moisture = 61.0 },
          { month = "Nov"; ec = 1.1; moisture = 62.5 },
          { month = "Dec"; ec = 1.0; moisture = 63.0 }
        ];
      },
      {
        id = 3;
        name = "Irrigated Wheat Plot";
        location = "Punjab, India";
        soilType = "Clay Loam";
        dataPoints = [
          { month = "Jan"; ec = 3.2; moisture = 42.0 },
          { month = "Feb"; ec = 3.5; moisture = 40.5 },
          { month = "Mar"; ec = 3.8; moisture = 39.0 },
          { month = "Apr"; ec = 4.3; moisture = 37.5 },
          { month = "May"; ec = 4.9; moisture = 35.0 },
          { month = "Jun"; ec = 5.4; moisture = 33.0 },
          { month = "Jul"; ec = 5.1; moisture = 38.0 },
          { month = "Aug"; ec = 4.8; moisture = 40.0 },
          { month = "Sep"; ec = 4.5; moisture = 39.5 },
          { month = "Oct"; ec = 4.0; moisture = 41.0 },
          { month = "Nov"; ec = 3.6; moisture = 42.5 },
          { month = "Dec"; ec = 3.3; moisture = 43.0 }
        ];
      },
      {
        id = 4;
        name = "Coastal Vegetable Farm";
        location = "Brittany, France";
        soilType = "Sandy";
        dataPoints = [
          { month = "Jan"; ec = 0.8; moisture = 72.0 },
          { month = "Feb"; ec = 0.9; moisture = 68.0 },
          { month = "Mar"; ec = 1.1; moisture = 58.0 },
          { month = "Apr"; ec = 1.4; moisture = 52.0 },
          { month = "May"; ec = 1.8; moisture = 44.0 },
          { month = "Jun"; ec = 2.2; moisture = 36.0 },
          { month = "Jul"; ec = 2.6; moisture = 28.0 },
          { month = "Aug"; ec = 2.8; moisture = 26.0 },
          { month = "Sep"; ec = 2.3; moisture = 34.0 },
          { month = "Oct"; ec = 1.7; moisture = 48.0 },
          { month = "Nov"; ec = 1.2; moisture = 62.0 },
          { month = "Dec"; ec = 0.9; moisture = 70.0 }
        ];
      },
      {
        id = 5;
        name = "Saline-Sodic Reclamation";
        location = "Sindh, Pakistan";
        soilType = "Clay";
        dataPoints = [
          { month = "Jan"; ec = 18.5; moisture = 55.0 },
          { month = "Feb"; ec = 17.8; moisture = 54.5 },
          { month = "Mar"; ec = 17.0; moisture = 54.0 },
          { month = "Apr"; ec = 16.2; moisture = 53.5 },
          { month = "May"; ec = 15.4; moisture = 53.0 },
          { month = "Jun"; ec = 14.6; moisture = 52.5 },
          { month = "Jul"; ec = 13.9; moisture = 52.0 },
          { month = "Aug"; ec = 13.3; moisture = 51.5 },
          { month = "Sep"; ec = 12.8; moisture = 51.0 },
          { month = "Oct"; ec = 12.2; moisture = 50.5 },
          { month = "Nov"; ec = 11.7; moisture = 50.0 },
          { month = "Dec"; ec = 11.2; moisture = 49.5 }
        ];
      }
    ];
  };

  public func getCropThresholds() : [Types.CropThreshold] {
    [
      { crop = "Cotton";  maxEc = 8.0;  unit = "dS/m" },
      { crop = "Wheat";   maxEc = 6.0;  unit = "dS/m" },
      { crop = "Lettuce"; maxEc = 1.3;  unit = "dS/m" },
      { crop = "Beans";   maxEc = 2.5;  unit = "dS/m" },
      { crop = "Alfalfa"; maxEc = 4.0;  unit = "dS/m" }
    ];
  };

  // Optimal moisture range by soil type (min%, max%)
  func optimalMoisture(soilType : Text) : (Float, Float) {
    switch (soilType) {
      case "Sandy"     (20.0, 35.0);
      case "Sandy Loam" (25.0, 40.0);
      case "Loam"      (40.0, 60.0);
      case "Clay Loam" (35.0, 55.0);
      case "Clay"      (45.0, 65.0);
      case _           (30.0, 50.0);
    };
  };

  // Resolve crop threshold; default 4.0 if unknown
  func cropMaxEc(cropType : Text) : Float {
    switch (cropType) {
      case "Cotton"  8.0;
      case "Wheat"   6.0;
      case "Lettuce" 1.3;
      case "Beans"   2.5;
      case "Alfalfa" 4.0;
      case _         4.0;
    };
  };

  public func calculateRisk(input : Common.RiskInput) : Common.RiskResult {
    let maxEc = cropMaxEc(input.cropType);

    // EC sub-score: 0-60 pts (ratio of actual EC to crop threshold, capped at 1.0)
    let ecRatio = if (maxEc <= 0.0) 1.0 else input.ec / maxEc;
    let ecRatioCapped = if (ecRatio > 1.0) 1.0 else ecRatio;
    let ecScore = ecRatioCapped * 60.0;

    // Moisture sub-score: 0-40 pts (deviation from optimal range)
    let (minM, maxM) = optimalMoisture(input.soilType);
    let midM = (minM + maxM) / 2.0;
    let rangeHalf = (maxM - minM) / 2.0;
    let deviation = if (input.moisture < minM) {
      minM - input.moisture
    } else if (input.moisture > maxM) {
      input.moisture - maxM
    } else {
      0.0
    };
    let moistureRatio = if (rangeHalf <= 0.0) 0.0 else deviation / rangeHalf;
    let moistureRatioCapped = if (moistureRatio > 1.0) 1.0 else moistureRatio;
    let moistureScore = moistureRatioCapped * 40.0;

    let totalFloat = ecScore + moistureScore;
    let totalNat : Nat = if (totalFloat >= 100.0) 100
      else totalFloat.toInt().toNat();

    let alertLevel : Common.AlertLevel = if (totalNat >= 67) #high
      else if (totalNat >= 34) #medium
      else #low;

    let recommendations = buildRecommendations(input, totalNat, ecRatioCapped, input.moisture, minM, maxM);

    { score = totalNat; alertLevel; recommendations };
  };

  func buildRecommendations(
    input : Common.RiskInput,
    score : Nat,
    ecRatio : Float,
    moisture : Float,
    minM : Float,
    maxM : Float
  ) : [Text] {
    // Build up to 6 recs based on conditions
    var recs : [Text] = [];

    // EC recommendations
    if (ecRatio >= 1.0) {
      recs := recs.concat(["EC level exceeds crop threshold — apply leaching irrigation to flush excess salts."]);
      recs := recs.concat(["Consider switching to a more salt-tolerant crop variety for this field."]);
    } else if (ecRatio >= 0.75) {
      recs := recs.concat(["EC is approaching the crop threshold — monitor salinity closely every 2 weeks."]);
    } else {
      recs := recs.concat(["Salinity is within safe range — maintain current irrigation management."]);
    };

    // Moisture recommendations
    if (moisture < minM) {
      recs := recs.concat(["Soil moisture is below optimal — increase irrigation frequency or volume."]);
    } else if (moisture > maxM) {
      recs := recs.concat(["Soil moisture is above optimal — reduce irrigation and improve drainage to prevent waterlogging."]);
    } else {
      recs := recs.concat(["Soil moisture is within optimal range — maintain current irrigation schedule."]);
    };

    // Score-based general advice
    if (score >= 67) {
      recs := recs.concat(["High-risk conditions detected — conduct a full soil test and consult an agronomist immediately."]);
      recs := recs.concat(["Consider gypsum application to reclaim sodic conditions and improve soil structure."]);
    } else if (score >= 34) {
      recs := recs.concat(["Moderate risk — review irrigation water quality and check for sodium accumulation."]);
    };

    // Irrigation frequency tip
    if (input.irrigationFrequency == "weekly" and ecRatio >= 0.75) {
      recs := recs.concat(["With weekly irrigation, split applications into smaller doses to reduce salt build-up."]);
    };

    recs;
  };
}
