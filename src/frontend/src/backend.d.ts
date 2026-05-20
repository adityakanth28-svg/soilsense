import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SoilProfile {
    id: bigint;
    soilType: string;
    name: string;
    dataPoints: Array<DataPoint>;
    location: string;
}
export interface DataPoint {
    ec: number;
    month: string;
    moisture: number;
}
export interface RiskInput {
    ec: number;
    soilType: string;
    irrigationFrequency: string;
    cropType: string;
    moisture: number;
}
export interface CropThreshold {
    maxEc: number;
    crop: string;
    unit: string;
}
export interface RiskResult {
    recommendations: Array<string>;
    alertLevel: AlertLevel;
    score: bigint;
}
export enum AlertLevel {
    low = "low",
    high = "high",
    medium = "medium"
}
export interface backendInterface {
    calculateRisk(input: RiskInput): Promise<RiskResult>;
    getCropThresholds(): Promise<Array<CropThreshold>>;
    getSoilProfiles(): Promise<Array<SoilProfile>>;
}
