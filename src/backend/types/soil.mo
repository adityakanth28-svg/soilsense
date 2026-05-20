module {
  public type DataPoint = {
    month : Text;
    ec : Float;
    moisture : Float;
  };

  public type SoilProfile = {
    id : Nat;
    name : Text;
    location : Text;
    soilType : Text;
    dataPoints : [DataPoint];
  };

  public type CropThreshold = {
    crop : Text;
    maxEc : Float;
    unit : Text;
  };
}
