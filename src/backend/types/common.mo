module {
  public type AlertLevel = { #low; #medium; #high };

  public type RiskResult = {
    score : Nat;
    alertLevel : AlertLevel;
    recommendations : [Text];
  };

  public type RiskInput = {
    soilType : Text;
    ec : Float;
    moisture : Float;
    cropType : Text;
    irrigationFrequency : Text;
  };
}
