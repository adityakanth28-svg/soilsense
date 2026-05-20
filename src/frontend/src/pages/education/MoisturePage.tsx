import {
  Clock,
  CloudRain,
  Droplets,
  Gauge,
  Layers,
  ThermometerSun,
  Waves,
} from "lucide-react";

const soilTypes = [
  {
    name: "Sand",
    fieldCapacity: "8 – 12%",
    wiltingPoint: "3 – 5%",
    optimalRange: "10 – 15%",
    retention: "Low",
    notes: "Drains quickly; frequent light irrigation preferred",
  },
  {
    name: "Loam",
    fieldCapacity: "25 – 35%",
    wiltingPoint: "10 – 15%",
    optimalRange: "20 – 30%",
    retention: "Moderate",
    notes: "Balanced drainage and retention; ideal for most crops",
  },
  {
    name: "Clay",
    fieldCapacity: "40 – 55%",
    wiltingPoint: "20 – 30%",
    optimalRange: "35 – 50%",
    retention: "High",
    notes: "Holds water well but risks waterlogging; slower infiltration",
  },
];

const cropImpacts = [
  {
    title: "Seed Germination",
    text: "Most seeds require 50 – 75% of field capacity to germinate. Too dry delays emergence; too wet causes rot and fungal diseases.",
    icon: Droplets,
  },
  {
    title: "Nutrient Uptake",
    text: "Water is the carrier for dissolved nutrients. At moisture levels below 60% of field capacity, nutrient mobility drops sharply.",
    icon: Layers,
  },
  {
    title: "Root Development",
    text: "Consistent moisture encourages deep rooting. Fluctuating wet-dry cycles create shallow root systems vulnerable to drought.",
    icon: Waves,
  },
  {
    title: "Yield Formation",
    text: "Critical growth stages (flowering, grain filling) are most sensitive to water stress. Even short deficits can reduce yields 20 – 40%.",
    icon: Gauge,
  },
];

const irrigationTips = [
  {
    icon: Clock,
    title: "Early Morning",
    text: "Irrigate between 4:00 – 8:00 AM to minimize evaporation loss and allow foliage to dry before evening.",
  },
  {
    icon: ThermometerSun,
    title: "Avoid Midday Heat",
    text: "Watering during peak sun (11:00 AM – 3:00 PM) can waste 30 – 50% of applied water to evaporation.",
  },
  {
    icon: CloudRain,
    title: "Match Rainfall",
    text: "Reduce irrigation after significant rainfall. Use soil sensors or simple feel tests to confirm need before watering.",
  },
];

export default function MoisturePage() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-muted/30 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-primary/10">
              <Waves className="h-6 w-6 text-primary" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Education
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Soil Moisture
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Learn how water availability, soil texture, and timing shape crop
            health — and how to keep moisture in the optimal zone.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-14">
        {/* Field Capacity & Wilting Point */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Gauge className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Field Capacity & Wilting Point
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border rounded-xl p-6 shadow-subtle">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <Droplets className="h-5 w-5 text-success" />
                </div>
                <h3 className="font-semibold text-foreground">
                  Field Capacity
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The maximum amount of water soil can hold against gravity after
                excess has drained. It represents the upper limit of
                plant-available water and is typically reached 24 – 48 hours
                after saturation.
              </p>
            </div>
            <div className="bg-card border rounded-xl p-6 shadow-subtle">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-destructive/10">
                  <ThermometerSun className="h-5 w-5 text-destructive" />
                </div>
                <h3 className="font-semibold text-foreground">
                  Permanent Wilting Point
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The soil moisture level at which plants can no longer extract
                water and will wilt irreversibly, even in humid air. Below this
                point, irrigation is urgently required to prevent crop loss.
              </p>
            </div>
          </div>
        </section>

        {/* Optimal Ranges by Soil Type */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Layers className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Optimal Moisture Ranges by Soil Type
            </h2>
          </div>
          <div className="overflow-x-auto rounded-xl border bg-card shadow-subtle">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/40">
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Soil Type
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Field Capacity
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Wilting Point
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Optimal Range
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Water Retention
                  </th>
                </tr>
              </thead>
              <tbody>
                {soilTypes.map((soil, i) => (
                  <tr
                    key={soil.name}
                    className={`border-b last:border-0 ${
                      i % 2 === 1 ? "bg-muted/20" : ""
                    }`}
                  >
                    <td className="px-5 py-3.5 font-medium text-foreground">
                      {soil.name}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-muted-foreground">
                      {soil.fieldCapacity}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-muted-foreground">
                      {soil.wiltingPoint}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success/10 text-success border border-success/20">
                        {soil.optimalRange}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground">
                      {soil.retention}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid sm:grid-cols-3 gap-4">
            {soilTypes.map((soil) => (
              <div
                key={soil.name}
                className="bg-card border rounded-xl p-4 shadow-subtle"
              >
                <h4 className="font-semibold text-foreground mb-1">
                  {soil.name}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {soil.notes}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Water Retention Impact */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Droplets className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Water Retention Impact on Crops
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {cropImpacts.map((item) => (
              <div
                key={item.title}
                className="bg-card border rounded-xl p-5 shadow-subtle"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Irrigation Timing */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Clock className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Irrigation Timing Guidance
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {irrigationTips.map((tip) => (
              <div
                key={tip.title}
                className="bg-card border rounded-xl p-5 shadow-subtle hover:shadow-md transition-smooth"
              >
                <div className="p-2.5 rounded-lg bg-primary/10 w-fit mb-3">
                  <tip.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1.5">
                  {tip.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {tip.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
