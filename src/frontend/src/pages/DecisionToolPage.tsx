import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCalculateRisk } from "@/hooks/use-backend";
import type { RiskInput } from "@/types/soil";
import { AlertLevel } from "@/types/soil";
import {
  AlertCircle,
  AlertTriangle,
  CalendarDays,
  CheckCircle,
  Droplets,
  Gauge,
  RotateCcw,
  Sprout,
} from "lucide-react";
import { useState } from "react";

const SOIL_TYPES = ["Clay", "Loam", "Sandy Loam", "Sand", "Clay Loam"];
const CROP_TYPES = ["Cotton", "Wheat", "Lettuce", "Beans", "Alfalfa"];
const IRRIGATION_FREQUENCIES = [
  "Daily",
  "Every 2-3 days",
  "Weekly",
  "Bi-weekly",
];

function getAlertColor(level: AlertLevel): string {
  switch (level) {
    case AlertLevel.low:
      return "text-success bg-success/10 border-success/30";
    case AlertLevel.medium:
      return "text-warning bg-warning/10 border-warning/30";
    case AlertLevel.high:
      return "text-destructive bg-destructive/10 border-destructive/30";
    default:
      return "text-muted-foreground bg-muted border-border";
  }
}

function getAlertText(level: AlertLevel): string {
  switch (level) {
    case AlertLevel.low:
      return "Low Risk";
    case AlertLevel.medium:
      return "Moderate Risk";
    case AlertLevel.high:
      return "High Risk";
    default:
      return "Unknown";
  }
}

function getAlertIcon(level: AlertLevel) {
  switch (level) {
    case AlertLevel.low:
      return <CheckCircle className="h-5 w-5" />;
    case AlertLevel.medium:
      return <AlertTriangle className="h-5 w-5" />;
    case AlertLevel.high:
      return <AlertCircle className="h-5 w-5" />;
    default:
      return null;
  }
}

function getScoreRingColor(level: AlertLevel): string {
  const varName =
    level === AlertLevel.low
      ? "--success"
      : level === AlertLevel.medium
        ? "--warning"
        : level === AlertLevel.high
          ? "--destructive"
          : "--muted-foreground";
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return `oklch(${raw})`;
}

function buildSummary(
  input: RiskInput,
  _score: number,
  level: AlertLevel,
): string {
  let salinityDesc: string;
  if (input.ec < 2) salinityDesc = "Non-saline";
  else if (input.ec < 4) salinityDesc = "Slightly Saline";
  else if (input.ec < 8) salinityDesc = "Moderately Saline";
  else if (input.ec < 16) salinityDesc = "Highly Saline";
  else salinityDesc = "Extremely Saline";

  let moistureDesc: string;
  if (input.moisture < 30) moistureDesc = "low moisture";
  else if (input.moisture < 60) moistureDesc = "adequate moisture";
  else moistureDesc = "high moisture";

  const riskPhrase =
    level === AlertLevel.low
      ? "favorable conditions"
      : level === AlertLevel.medium
        ? "some caution advised"
        : "critical attention needed";

  return `Your soil is ${salinityDesc} with ${moistureDesc} for ${input.cropType.toLowerCase()} — ${riskPhrase}.`;
}

function ScoreRing({ score, level }: { score: number; level: AlertLevel }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center"
      data-ocid="decision.score_ring"
    >
      <svg
        width="140"
        height="140"
        viewBox="0 0 140 140"
        className="-rotate-90"
        role="img"
        aria-label="Risk score ring"
      >
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          strokeWidth="10"
          className="stroke-muted"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          style={{ stroke: getScoreRingColor(level) }}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-4xl font-display font-bold text-foreground">
          {score}
        </span>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">
          Risk Score
        </span>
      </div>
    </div>
  );
}

export default function DecisionToolPage() {
  const [soilType, setSoilType] = useState("");
  const [ec, setEc] = useState("");
  const [moisture, setMoisture] = useState("");
  const [cropType, setCropType] = useState("");
  const [irrigationFrequency, setIrrigationFrequency] = useState("");
  const [submittedInput, setSubmittedInput] = useState<RiskInput | null>(null);

  const { data: result, isLoading, error } = useCalculateRisk(submittedInput);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ecVal = Number.parseFloat(ec);
    const moistureVal = Number.parseFloat(moisture);
    if (
      !soilType ||
      Number.isNaN(ecVal) ||
      Number.isNaN(moistureVal) ||
      !cropType ||
      !irrigationFrequency
    ) {
      return;
    }
    setSubmittedInput({
      soilType,
      ec: ecVal,
      moisture: moistureVal,
      cropType,
      irrigationFrequency,
    });
  };

  const handleReset = () => {
    setSoilType("");
    setEc("");
    setMoisture("");
    setCropType("");
    setIrrigationFrequency("");
    setSubmittedInput(null);
  };

  const formComplete =
    soilType && ec && moisture && cropType && irrigationFrequency;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Soil Risk Decision Tool
          </h1>
          <p className="mt-2 text-muted-foreground">
            Enter your soil and crop parameters to receive a salinity risk
            assessment and tailored recommendations.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Form Panel */}
          <Card className="border-border bg-card shadow-subtle">
            <CardHeader>
              <CardTitle className="font-display text-xl">
                Input Parameters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="soilType" className="flex items-center gap-2">
                    <Sprout className="h-4 w-4 text-accent" />
                    Soil Type
                  </Label>
                  <Select value={soilType} onValueChange={setSoilType}>
                    <SelectTrigger
                      id="soilType"
                      data-ocid="decision.soil_type_select"
                    >
                      <SelectValue placeholder="Select soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      {SOIL_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ec" className="flex items-center gap-2">
                    <Gauge className="h-4 w-4 text-accent" />
                    EC Measurement (dS/m)
                  </Label>
                  <Input
                    id="ec"
                    type="number"
                    step="0.1"
                    min="0"
                    max="30"
                    placeholder="0 – 30"
                    value={ec}
                    onChange={(e) => setEc(e.target.value)}
                    data-ocid="decision.ec_input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="moisture" className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-accent" />
                    Moisture (%)
                  </Label>
                  <Input
                    id="moisture"
                    type="number"
                    step="1"
                    min="0"
                    max="100"
                    placeholder="0 – 100"
                    value={moisture}
                    onChange={(e) => setMoisture(e.target.value)}
                    data-ocid="decision.moisture_input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cropType" className="flex items-center gap-2">
                    <Sprout className="h-4 w-4 text-accent" />
                    Crop Type
                  </Label>
                  <Select value={cropType} onValueChange={setCropType}>
                    <SelectTrigger
                      id="cropType"
                      data-ocid="decision.crop_type_select"
                    >
                      <SelectValue placeholder="Select crop type" />
                    </SelectTrigger>
                    <SelectContent>
                      {CROP_TYPES.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="irrigation"
                    className="flex items-center gap-2"
                  >
                    <CalendarDays className="h-4 w-4 text-accent" />
                    Irrigation Frequency
                  </Label>
                  <Select
                    value={irrigationFrequency}
                    onValueChange={setIrrigationFrequency}
                  >
                    <SelectTrigger
                      id="irrigation"
                      data-ocid="decision.irrigation_select"
                    >
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      {IRRIGATION_FREQUENCIES.map((f) => (
                        <SelectItem key={f} value={f}>
                          {f}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={!formComplete}
                    data-ocid="decision.submit_button"
                  >
                    Calculate Risk
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    className="gap-2"
                    data-ocid="decision.reset_button"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <div className="space-y-6">
            {!submittedInput && (
              <Card className="border-border bg-card shadow-subtle">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 rounded-full bg-muted p-4">
                    <Gauge className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    Fill out the form and click <strong>Calculate Risk</strong>{" "}
                    to see your assessment.
                  </p>
                </CardContent>
              </Card>
            )}

            {submittedInput && isLoading && (
              <Card className="border-border bg-card shadow-subtle">
                <CardContent className="space-y-6 py-8">
                  <div className="flex flex-col items-center gap-4">
                    <Skeleton className="h-36 w-36 rounded-full" />
                    <Skeleton className="h-6 w-40" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </CardContent>
              </Card>
            )}

            {submittedInput && error && (
              <Card className="border-destructive/30 bg-destructive/5 shadow-subtle">
                <CardContent className="py-8 text-center">
                  <AlertCircle className="mx-auto mb-3 h-8 w-8 text-destructive" />
                  <p className="text-destructive">
                    Unable to calculate risk. Please check your inputs and try
                    again.
                  </p>
                </CardContent>
              </Card>
            )}

            {submittedInput && result && (
              <>
                <Card className="border-border bg-card shadow-subtle">
                  <CardContent className="py-8">
                    <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
                      <ScoreRing
                        score={Number(result.score)}
                        level={result.alertLevel}
                      />
                      <div className="flex flex-col items-center gap-2 sm:items-start">
                        <div
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${getAlertColor(result.alertLevel)}`}
                          data-ocid="decision.alert_badge"
                        >
                          {getAlertIcon(result.alertLevel)}
                          {getAlertText(result.alertLevel)}
                        </div>
                        <p className="max-w-xs text-center text-sm text-muted-foreground sm:text-left">
                          {buildSummary(
                            submittedInput,
                            Number(result.score),
                            result.alertLevel,
                          )}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card shadow-subtle">
                  <CardHeader>
                    <CardTitle className="font-display text-lg">
                      Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.recommendations.map((rec, idx) => (
                        <li
                          key={rec}
                          className="flex items-start gap-3 rounded-lg bg-muted/40 p-3"
                          data-ocid={`decision.recommendation.item.${idx + 1}`}
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                            {idx + 1}
                          </span>
                          <span className="text-sm text-foreground">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
