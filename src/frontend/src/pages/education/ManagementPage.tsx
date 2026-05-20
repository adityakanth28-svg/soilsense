import {
  ArrowRight,
  Beaker,
  CheckCircle2,
  Droplets,
  Leaf,
  ListChecks,
  Settings,
  Shovel,
  Sprout,
} from "lucide-react";

const amendments = [
  {
    name: "Gypsum (Calcium Sulfate)",
    use: "Replaces sodium on clay particles, improving structure and permeability",
    bestFor: "Sodic soils with high sodium content",
  },
  {
    name: "Elemental Sulfur",
    use: "Oxidizes to sulfuric acid, lowering pH and releasing calcium in calcareous soils",
    bestFor: "Calcareous (high-carbonate) soils",
  },
  {
    name: "Organic Matter",
    use: "Improves water infiltration, cation exchange capacity, and microbial activity",
    bestFor: "All soil types; especially sandy or degraded soils",
  },
  {
    name: "Biochar",
    use: "Increases water retention and nutrient holding capacity; sequesters carbon",
    bestFor: "Sandy soils and long-term soil improvement",
  },
];

const reclamationSteps = [
  {
    title: "Assess Soil Salinity",
    text: "Collect samples from multiple depths. Measure EC, pH, sodium adsorption ratio (SAR), and exchangeable sodium percentage (ESP).",
    icon: Beaker,
  },
  {
    title: "Improve Drainage",
    text: "Install subsurface drains or raised beds to ensure excess water and salts can move out of the root zone.",
    icon: Droplets,
  },
  {
    title: "Apply Amendments",
    text: "Add gypsum, sulfur, or organic matter based on soil test results. Incorporate to 15 – 20 cm depth.",
    icon: Shovel,
  },
  {
    title: "Leach Salts",
    text: "Apply excess irrigation water (leaching requirement) to dissolve and transport salts below the root zone.",
    icon: Droplets,
  },
  {
    title: "Monitor & Adjust",
    text: "Re-test soil EC every 3 – 6 months. Adjust amendment rates and irrigation based on progress.",
    icon: ListChecks,
  },
];

const irrigationSchedule = [
  {
    stage: "Germination / Establishment",
    frequency: "Daily or every 2 days",
    amount: "Light (10 – 15 mm)",
    note: "Keep topsoil moist; avoid crusting",
  },
  {
    stage: "Vegetative Growth",
    frequency: "Every 3 – 5 days",
    amount: "Moderate (20 – 30 mm)",
    note: "Deep watering encourages root expansion",
  },
  {
    stage: "Flowering / Fruit Set",
    frequency: "Every 2 – 4 days",
    amount: "Adequate (25 – 35 mm)",
    note: "Critical stage; moisture stress reduces yield",
  },
  {
    stage: "Ripening / Maturation",
    frequency: "Every 5 – 7 days",
    amount: "Reduced (15 – 20 mm)",
    note: "Some crops benefit from slight drying",
  },
];

export default function ManagementPage() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-muted/30 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-primary/10">
              <Settings className="h-6 w-6 text-primary" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Education
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Soil Management
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Practical strategies for managing salinity and moisture — from
            leaching calculations to crop selection and soil reclamation.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-14">
        {/* Leaching Requirements */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Droplets className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Leaching Requirements
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border rounded-xl p-6 shadow-subtle">
              <h3 className="font-semibold text-foreground mb-3">
                What is Leaching?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Leaching is the process of applying extra irrigation water to
                dissolve salts and move them below the root zone. The leaching
                requirement (LR) is the fraction of irrigation water that must
                pass through the root zone to maintain acceptable salinity.
              </p>
              <div className="bg-muted/40 rounded-lg p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Simplified Formula
                </p>
                <code className="block text-sm font-mono text-foreground">
                  LR = ECiw / (5 × ECe – ECiw)
                </code>
                <p className="mt-2 text-xs text-muted-foreground">
                  Where ECiw = irrigation water EC, ECe = desired soil EC
                </p>
              </div>
            </div>
            <div className="bg-card border rounded-xl p-6 shadow-subtle">
              <h3 className="font-semibold text-foreground mb-3">
                Practical Guidelines
              </h3>
              <ul className="space-y-3">
                {[
                  "Apply 10 – 20% extra water per irrigation in moderately saline soils",
                  "Use high-quality water for leaching when available",
                  "Leach during periods of low crop water demand (early growth or post-harvest)",
                  "Ensure drainage is adequate before leaching to avoid waterlogging",
                ].map((item, _i) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <ArrowRight className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Irrigation Scheduling */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <ListChecks className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Irrigation Scheduling by Growth Stage
            </h2>
          </div>
          <div className="overflow-x-auto rounded-xl border bg-card shadow-subtle">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/40">
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Growth Stage
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Frequency
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Amount
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Key Note
                  </th>
                </tr>
              </thead>
              <tbody>
                {irrigationSchedule.map((row, i) => (
                  <tr
                    key={row.stage}
                    className={`border-b last:border-0 ${
                      i % 2 === 1 ? "bg-muted/20" : ""
                    }`}
                  >
                    <td className="px-5 py-3.5 font-medium text-foreground">
                      {row.stage}
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground">
                      {row.frequency}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-muted-foreground">
                      {row.amount}
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground max-w-xs">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Crop Selection */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Sprout className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Crop Selection Guidance
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: "High Salinity (> 8 dS/m)",
                crops: "Cotton, barley, sugar beet, Bermuda grass",
                tip: "Prioritize salt-tolerant varieties and ensure drainage",
                level: "good" as const,
              },
              {
                title: "Moderate Salinity (4 – 8 dS/m)",
                crops: "Wheat, sorghum, soybean, tomato",
                tip: "Moderate leaching and periodic soil testing recommended",
                level: "caution" as const,
              },
              {
                title: "Low Salinity (< 4 dS/m)",
                crops: "Lettuce, beans, strawberry, citrus",
                tip: "Reclamation or raised beds needed for saline soils",
                level: "alarm" as const,
              },
            ].map((zone) => (
              <div
                key={zone.title}
                className="bg-card border rounded-xl p-5 shadow-subtle"
              >
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border mb-3 ${
                    zone.level === "good"
                      ? "bg-success/10 text-success border-success/20"
                      : zone.level === "caution"
                        ? "bg-warning/10 text-warning border-warning/20"
                        : "bg-destructive/10 text-destructive border-destructive/20"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      zone.level === "good"
                        ? "bg-success"
                        : zone.level === "caution"
                          ? "bg-warning"
                          : "bg-destructive"
                    }`}
                  />
                  {zone.level === "good"
                    ? "Tolerant Zone"
                    : zone.level === "caution"
                      ? "Moderate Zone"
                      : "Sensitive Zone"}
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {zone.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Crops:</span>{" "}
                  {zone.crops}
                </p>
                <p className="text-xs text-muted-foreground">{zone.tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Soil Amendments */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Beaker className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Soil Amendments Overview
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {amendments.map((am) => (
              <div
                key={am.name}
                className="bg-card border rounded-xl p-5 shadow-subtle"
              >
                <h3 className="font-semibold text-foreground mb-1.5">
                  {am.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                  {am.use}
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Best for:</span>{" "}
                  {am.bestFor}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reclamation Steps */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Leaf className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Steps for Soil Reclamation
            </h2>
          </div>
          <div className="bg-card border rounded-xl shadow-subtle">
            <div className="divide-y">
              {reclamationSteps.map((step, i) => (
                <div
                  key={step.title}
                  className="flex items-start gap-4 px-5 py-5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                    <span className="text-sm font-bold text-primary">
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <step.icon className="h-4 w-4 text-accent" />
                      <h3 className="font-semibold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
