import {
  AlertTriangle,
  BookOpen,
  ChevronRight,
  Droplets,
  Factory,
  Flame,
  Gauge,
  Leaf,
  Waves,
} from "lucide-react";
import { useState } from "react";

const salinityClasses = [
  {
    label: "Non-Saline",
    range: "0 – 2",
    impact: "No adverse effects on most crops",
    level: "good" as const,
  },
  {
    label: "Very Slightly Saline",
    range: "2 – 4",
    impact: "Yields of very sensitive crops may be restricted",
    level: "good" as const,
  },
  {
    label: "Slightly Saline",
    range: "4 – 8",
    impact: "Yields of many crops restricted; tolerant crops grow well",
    level: "caution" as const,
  },
  {
    label: "Moderately Saline",
    range: "8 – 16",
    impact: "Only tolerant crops yield satisfactorily",
    level: "alarm" as const,
  },
  {
    label: "Strongly Saline",
    range: "> 16",
    impact: "Few crops survive; reclamation required",
    level: "alarm" as const,
  },
];

const causes = [
  {
    icon: Waves,
    title: "Irrigation Water Quality",
    text: "Groundwater and surface water with high dissolved salts gradually increase soil salinity when evaporation exceeds drainage.",
  },
  {
    icon: Flame,
    title: "High Evaporation Rates",
    text: "In arid and semi-arid climates, water evaporates faster than it drains, leaving salts to concentrate near the surface.",
  },
  {
    icon: Factory,
    title: "Industrial & Urban Runoff",
    text: "Road salts, industrial effluents, and wastewater discharge can introduce sodium, chloride, and heavy metals into soils.",
  },
  {
    icon: Leaf,
    title: "Fertilizer Overuse",
    text: "Excessive application of mineral fertilizers adds soluble salts (nitrate, sulfate, potassium) that accumulate over time.",
  },
];

const impacts = [
  {
    title: "Osmotic Stress",
    text: "High salt concentrations in soil water make it harder for roots to absorb water, even when moisture is present. Plants show drought-like symptoms.",
  },
  {
    title: "Ion Toxicity",
    text: "Excess sodium and chloride ions interfere with enzyme function and nutrient uptake, causing leaf burn, necrosis, and stunted growth.",
  },
  {
    title: "Soil Structure Degradation",
    text: "Sodium disperses clay particles, reducing permeability and aeration. This creates hard, compacted layers that resist root penetration.",
  },
  {
    title: "Reduced Microbial Activity",
    text: "Salinity suppresses beneficial soil bacteria and fungi, slowing organic matter decomposition and nutrient cycling.",
  },
];

function LevelPill({ level }: { level: "good" | "caution" | "alarm" }) {
  const map = {
    good: "bg-success/10 text-success border-success/20",
    caution: "bg-warning/10 text-warning border-warning/20",
    alarm: "bg-destructive/10 text-destructive border-destructive/20",
  };
  const labelMap = {
    good: "Low Risk",
    caution: "Moderate Risk",
    alarm: "High Risk",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${map[level]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          level === "good"
            ? "bg-success"
            : level === "caution"
              ? "bg-warning"
              : "bg-destructive"
        }`}
      />
      {labelMap[level]}
    </span>
  );
}

export default function SalinityPage() {
  const [openImpact, setOpenImpact] = useState<number | null>(0);

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-muted/30 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-primary/10">
              <Droplets className="h-6 w-6 text-primary" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Education
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Soil Salinity
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Understand how dissolved salts affect soil health, crop
            productivity, and what thresholds define safe growing conditions.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-14">
        {/* Definition */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <BookOpen className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              What is Electrical Conductivity (EC)?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border rounded-xl p-6 shadow-subtle">
              <p className="text-foreground leading-relaxed">
                Electrical conductivity (EC) measures how well soil water can
                conduct an electric current. Since dissolved salts carry charge,
                higher EC values indicate greater salt concentration. It is the
                standard proxy for soil salinity in agriculture and
                environmental science.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Gauge className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  Measured in deciSiemens per metre (dS/m)
                </span>
              </div>
            </div>
            <div className="bg-card border rounded-xl p-6 shadow-subtle flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground">
                  EC Scale
                </span>
                <span className="text-xs text-muted-foreground">dS/m</span>
              </div>
              <div className="space-y-2">
                {salinityClasses.map((cls) => (
                  <div
                    key={cls.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-foreground font-medium">
                      {cls.label}
                    </span>
                    <span className="text-sm font-mono text-muted-foreground">
                      {cls.range}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Classification Table */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Gauge className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Salinity Classification
            </h2>
          </div>
          <div className="overflow-x-auto rounded-xl border bg-card shadow-subtle">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/40">
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Class
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    EC Range (dS/m)
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Impact on Crops
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Risk Level
                  </th>
                </tr>
              </thead>
              <tbody>
                {salinityClasses.map((cls, i) => (
                  <tr
                    key={cls.label}
                    className={`border-b last:border-0 ${
                      i % 2 === 1 ? "bg-muted/20" : ""
                    }`}
                  >
                    <td className="px-5 py-3.5 font-medium text-foreground">
                      {cls.label}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-muted-foreground">
                      {cls.range}
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground max-w-xs">
                      {cls.impact}
                    </td>
                    <td className="px-5 py-3.5">
                      <LevelPill level={cls.level} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Causes */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <AlertTriangle className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Causes of Soil Salinity
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {causes.map((c) => (
              <div
                key={c.title}
                className="bg-card border rounded-xl p-5 shadow-subtle hover:shadow-md transition-smooth"
              >
                <div className="p-2.5 rounded-lg bg-primary/10 w-fit mb-3">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1.5">
                  {c.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Impacts */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Leaf className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Impacts on Plants & Soil
            </h2>
          </div>
          <div className="bg-card border rounded-xl shadow-subtle divide-y">
            {impacts.map((item, idx) => (
              <div key={item.title}>
                <button
                  type="button"
                  onClick={() => setOpenImpact(openImpact === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/30 transition-smooth"
                  data-ocid={`salinity.impact.item.${idx + 1}`}
                >
                  <span className="font-semibold text-foreground">
                    {item.title}
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 text-muted-foreground transition-transform ${
                      openImpact === idx ? "rotate-90" : ""
                    }`}
                  />
                </button>
                {openImpact === idx && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Visual Severity Scale */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Gauge className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Visual Severity Scale
            </h2>
          </div>
          <div className="bg-card border rounded-xl p-6 shadow-subtle">
            <div className="space-y-4">
              {salinityClasses.map((cls) => (
                <div key={cls.label} className="flex items-center gap-4">
                  <div
                    className={`h-3 w-3 rounded-full shrink-0 ${
                      cls.level === "good"
                        ? "bg-success"
                        : cls.level === "caution"
                          ? "bg-warning"
                          : "bg-destructive"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {cls.label}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {cls.range} dS/m
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          cls.level === "good"
                            ? "bg-success"
                            : cls.level === "caution"
                              ? "bg-warning"
                              : "bg-destructive"
                        }`}
                        style={{
                          width:
                            cls.label === "Non-Saline"
                              ? "20%"
                              : cls.label === "Very Slightly Saline"
                                ? "20%"
                                : cls.label === "Slightly Saline"
                                  ? "30%"
                                  : cls.label === "Moderately Saline"
                                    ? "25%"
                                    : "15%",
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-success" />
                Safe
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-warning" />
                Caution
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-destructive" />
                Critical
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
