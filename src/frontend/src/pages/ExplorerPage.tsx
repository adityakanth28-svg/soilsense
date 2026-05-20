import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useCropThresholds, useSoilProfiles } from "@/hooks/use-backend";
import type { CropThreshold, DataPoint, SoilProfile } from "@/types/soil";
import { AlertTriangle, Droplets, MapPin, Sprout } from "lucide-react";
import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function getRiskLevel(
  ec: number,
  threshold: number,
): "Low" | "Medium" | "High" {
  if (ec <= threshold) return "Low";
  if (ec <= threshold * 2) return "Medium";
  return "High";
}

function riskColorClass(level: "Low" | "Medium" | "High"): string {
  switch (level) {
    case "Low":
      return "text-success bg-success/10 border-success/30";
    case "Medium":
      return "text-warning bg-warning/10 border-warning/30";
    case "High":
      return "text-destructive bg-destructive/10 border-destructive/30";
  }
}

function riskDotColor(level: "Low" | "Medium" | "High"): string {
  const varName =
    level === "Low"
      ? "--success"
      : level === "Medium"
        ? "--warning"
        : "--destructive";
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return `oklch(${raw})`;
}

export default function ExplorerPage() {
  const { data: profiles, isLoading: profilesLoading } = useSoilProfiles();
  const { data: thresholds, isLoading: thresholdsLoading } =
    useCropThresholds();

  const [selectedProfileId, setSelectedProfileId] = useState<string>("");
  const [selectedCrop, setSelectedCrop] = useState<string>("");

  const profile: SoilProfile | undefined = useMemo(() => {
    if (!profiles) return undefined;
    if (selectedProfileId) {
      return profiles.find((p) => String(p.id) === selectedProfileId);
    }
    return profiles[0];
  }, [profiles, selectedProfileId]);

  const cropThreshold: CropThreshold | undefined = useMemo(() => {
    if (!thresholds) return undefined;
    if (selectedCrop) {
      return thresholds.find((t) => t.crop === selectedCrop);
    }
    return thresholds[0];
  }, [thresholds, selectedCrop]);

  const thresholdValue = cropThreshold?.maxEc ?? 0;

  const scatterData = useMemo(() => {
    if (!profile) return [];
    return profile.dataPoints.map((dp: DataPoint) => ({
      moisture: dp.moisture,
      ec: dp.ec,
      month: dp.month,
      risk: getRiskLevel(dp.ec, thresholdValue),
    }));
  }, [profile, thresholdValue]);

  const latestPoint: DataPoint | undefined = useMemo(() => {
    if (!profile?.dataPoints.length) return undefined;
    return profile.dataPoints[profile.dataPoints.length - 1];
  }, [profile]);

  const riskLevel = latestPoint
    ? getRiskLevel(latestPoint.ec, thresholdValue)
    : "Low";

  const isLoading = profilesLoading || thresholdsLoading;

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-96 lg:col-span-2" />
          <Skeleton className="h-96" />
        </div>
        <Skeleton className="h-80" />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Soil Data Explorer
          </h1>
          <p className="mt-1 text-muted-foreground">
            Visualize salinity and moisture across soil profiles and crop
            thresholds.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Select
            value={selectedProfileId || (profile ? String(profile.id) : "")}
            onValueChange={setSelectedProfileId}
          >
            <SelectTrigger className="w-64" data-ocid="explorer.profile_select">
              <SelectValue placeholder="Select a profile" />
            </SelectTrigger>
            <SelectContent>
              {profiles?.map((p) => (
                <SelectItem key={String(p.id)} value={String(p.id)}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedCrop || (cropThreshold ? cropThreshold.crop : "")}
            onValueChange={setSelectedCrop}
          >
            <SelectTrigger className="w-56" data-ocid="explorer.crop_select">
              <SelectValue placeholder="Select a crop" />
            </SelectTrigger>
            <SelectContent>
              {thresholds?.map((t) => (
                <SelectItem key={t.crop} value={t.crop}>
                  {t.crop}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {profile && (
        <>
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2" data-ocid="explorer.scatter_card">
              <CardHeader>
                <CardTitle className="font-display text-lg">
                  Salinity vs. Moisture Scatter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                      margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="oklch(var(--border))"
                      />
                      <XAxis
                        type="number"
                        dataKey="moisture"
                        name="Moisture"
                        unit="%"
                        domain={[0, 100]}
                        tick={{ fontSize: 12 }}
                        label={{
                          value: "Moisture (%)",
                          position: "insideBottom",
                          offset: -2,
                          style: {
                            fontSize: 12,
                            fill: "oklch(var(--muted-foreground))",
                          },
                        }}
                      />
                      <YAxis
                        type="number"
                        dataKey="ec"
                        name="Salinity EC"
                        unit=" dS/m"
                        domain={[0, 25]}
                        tick={{ fontSize: 12 }}
                        label={{
                          value: "Salinity EC (dS/m)",
                          angle: -90,
                          position: "insideLeft",
                          style: {
                            fontSize: 12,
                            fill: "oklch(var(--muted-foreground))",
                          },
                        }}
                      />
                      <Tooltip
                        cursor={{ strokeDasharray: "3 3" }}
                        formatter={(value: number, name: string) => {
                          if (name === "moisture")
                            return [`${value}%`, "Moisture"];
                          if (name === "ec")
                            return [`${value} dS/m`, "Salinity EC"];
                          return [value, name];
                        }}
                        contentStyle={{
                          borderRadius: "0.5rem",
                          border: "1px solid oklch(var(--border))",
                          fontSize: 13,
                        }}
                      />
                      <ReferenceArea
                        y1={0}
                        y2={thresholdValue}
                        fill="oklch(var(--success))"
                        fillOpacity={0.12}
                        ifOverflow="extendDomain"
                      />
                      <ReferenceArea
                        y1={thresholdValue}
                        y2={thresholdValue * 2}
                        fill="oklch(var(--warning))"
                        fillOpacity={0.12}
                        ifOverflow="extendDomain"
                      />
                      <ReferenceArea
                        y1={thresholdValue * 2}
                        y2={25}
                        fill="oklch(var(--destructive))"
                        fillOpacity={0.12}
                        ifOverflow="extendDomain"
                      />
                      <Scatter
                        data={scatterData}
                        shape="circle"
                        fill="oklch(var(--chart-1))"
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-sm bg-success/40" />
                    <span>Safe (0 – {thresholdValue.toFixed(1)} dS/m)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-sm bg-warning/40" />
                    <span>
                      Caution ({thresholdValue.toFixed(1)} –{" "}
                      {(thresholdValue * 2).toFixed(1)} dS/m)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-sm bg-destructive/40" />
                    <span>
                      Alarm (&gt; {(thresholdValue * 2).toFixed(1)} dS/m)
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-ocid="explorer.metrics_card">
              <CardHeader>
                <CardTitle className="font-display text-lg">
                  Current Soil Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Sprout className="h-4 w-4" />
                    <span>Profile</span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">
                    {profile.name}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Location</span>
                  </div>
                  <p className="text-base text-foreground">
                    {profile.location}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Sprout className="h-4 w-4" />
                    <span>Soil Type</span>
                  </div>
                  <p className="text-base text-foreground">
                    {profile.soilType}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Latest EC</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">
                      {latestPoint ? `${latestPoint.ec.toFixed(1)} dS/m` : "—"}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Droplets className="h-4 w-4" />
                      <span>Moisture</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">
                      {latestPoint
                        ? `${latestPoint.moisture.toFixed(0)}%`
                        : "—"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Risk Level</p>
                  <div
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${riskColorClass(riskLevel)}`}
                  >
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: riskDotColor(riskLevel) }}
                    />
                    {riskLevel}
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    Crop Threshold
                  </p>
                  <p className="text-base font-medium text-foreground">
                    {cropThreshold
                      ? `${cropThreshold.crop}: ${cropThreshold.maxEc} ${cropThreshold.unit}`
                      : "—"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card data-ocid="explorer.trend_card">
            <CardHeader>
              <CardTitle className="font-display text-lg">
                12-Month Historical Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={profile.dataPoints}
                    margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(var(--border))"
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12 }}
                      label={{
                        value: "Month",
                        position: "insideBottom",
                        offset: -2,
                        style: {
                          fontSize: 12,
                          fill: "oklch(var(--muted-foreground))",
                        },
                      }}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fontSize: 12 }}
                      label={{
                        value: "EC (dS/m)",
                        angle: -90,
                        position: "insideLeft",
                        style: {
                          fontSize: 12,
                          fill: "oklch(var(--muted-foreground))",
                        },
                      }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      domain={[0, 100]}
                      tick={{ fontSize: 12 }}
                      label={{
                        value: "Moisture (%)",
                        angle: 90,
                        position: "insideRight",
                        style: {
                          fontSize: 12,
                          fill: "oklch(var(--muted-foreground))",
                        },
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "0.5rem",
                        border: "1px solid oklch(var(--border))",
                        fontSize: 13,
                      }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="ec"
                      name="Salinity EC"
                      stroke="oklch(var(--chart-1))"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="moisture"
                      name="Moisture %"
                      stroke="oklch(var(--success))"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
