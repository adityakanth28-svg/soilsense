import { backendInterface, AlertLevel } from "../backend";

export const mockBackend: backendInterface = {
  getSoilProfiles: async () => [
    {
      id: BigInt(1),
      name: "Desert Cotton Field",
      location: "Imperial Valley, CA",
      soilType: "Sandy Loam",
      dataPoints: [
        { month: "Jan", ec: 6.2, moisture: 18.0 },
        { month: "Feb", ec: 6.5, moisture: 17.5 },
        { month: "Mar", ec: 7.1, moisture: 16.8 },
        { month: "Apr", ec: 7.8, moisture: 15.2 },
        { month: "May", ec: 8.4, moisture: 13.6 },
        { month: "Jun", ec: 9.2, moisture: 11.0 },
        { month: "Jul", ec: 9.8, moisture: 10.2 },
        { month: "Aug", ec: 9.5, moisture: 10.8 },
        { month: "Sep", ec: 8.9, moisture: 12.4 },
        { month: "Oct", ec: 8.1, moisture: 14.1 },
        { month: "Nov", ec: 7.3, moisture: 16.0 },
        { month: "Dec", ec: 6.8, moisture: 17.2 },
      ],
    },
    {
      id: BigInt(2),
      name: "Greenhouse Bed",
      location: "Almeria, Spain",
      soilType: "Loam",
      dataPoints: [
        { month: "Jan", ec: 1.1, moisture: 62.0 },
        { month: "Feb", ec: 1.2, moisture: 61.5 },
        { month: "Mar", ec: 1.0, moisture: 63.0 },
        { month: "Apr", ec: 1.3, moisture: 60.0 },
        { month: "May", ec: 1.2, moisture: 61.0 },
        { month: "Jun", ec: 1.4, moisture: 59.5 },
        { month: "Jul", ec: 1.5, moisture: 58.0 },
        { month: "Aug", ec: 1.6, moisture: 57.5 },
        { month: "Sep", ec: 1.4, moisture: 59.0 },
        { month: "Oct", ec: 1.2, moisture: 61.0 },
        { month: "Nov", ec: 1.1, moisture: 62.5 },
        { month: "Dec", ec: 1.0, moisture: 63.0 },
      ],
    },
    {
      id: BigInt(3),
      name: "Irrigated Wheat Plot",
      location: "Punjab, India",
      soilType: "Clay Loam",
      dataPoints: [
        { month: "Jan", ec: 3.2, moisture: 42.0 },
        { month: "Feb", ec: 3.5, moisture: 40.5 },
        { month: "Mar", ec: 3.8, moisture: 39.0 },
        { month: "Apr", ec: 4.3, moisture: 37.5 },
        { month: "May", ec: 4.9, moisture: 35.0 },
        { month: "Jun", ec: 5.4, moisture: 33.0 },
        { month: "Jul", ec: 5.1, moisture: 38.0 },
        { month: "Aug", ec: 4.8, moisture: 40.0 },
        { month: "Sep", ec: 4.5, moisture: 39.5 },
        { month: "Oct", ec: 4.0, moisture: 41.0 },
        { month: "Nov", ec: 3.6, moisture: 42.5 },
        { month: "Dec", ec: 3.3, moisture: 43.0 },
      ],
    },
  ],

  getCropThresholds: async () => [
    { crop: "Cotton", maxEc: 8.0, unit: "dS/m" },
    { crop: "Wheat", maxEc: 6.0, unit: "dS/m" },
    { crop: "Lettuce", maxEc: 1.3, unit: "dS/m" },
    { crop: "Beans", maxEc: 2.5, unit: "dS/m" },
    { crop: "Alfalfa", maxEc: 4.0, unit: "dS/m" },
  ],

  calculateRisk: async (input) => {
    const maxEc =
      input.cropType === "Cotton"
        ? 8.0
        : input.cropType === "Wheat"
          ? 6.0
          : input.cropType === "Lettuce"
            ? 1.3
            : input.cropType === "Beans"
              ? 2.5
              : 4.0;
    const ecRatio = Math.min(input.ec / maxEc, 1.0);
    const ecScore = ecRatio * 60;
    const moistureScore = 20;
    const total = Math.round(Math.min(ecScore + moistureScore, 100));
    const alertLevel: AlertLevel =
      total >= 67 ? AlertLevel.high : total >= 34 ? AlertLevel.medium : AlertLevel.low;
    return {
      score: BigInt(total),
      alertLevel,
      recommendations: [
        "EC level is within acceptable range — maintain current irrigation management.",
        "Soil moisture is within optimal range — maintain current irrigation schedule.",
      ],
    };
  },
};
