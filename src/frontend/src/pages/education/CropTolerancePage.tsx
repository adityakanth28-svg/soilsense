import {
  Bean,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Leaf,
  Salad,
  Sprout,
  Wheat,
} from "lucide-react";
import { useState } from "react";

const toleranceCategories = [
  {
    label: "Sensitive",
    range: "< 2.5 dS/m",
    description:
      "Crops suffer yield loss at low salinity. Requires high-quality irrigation water and careful drainage.",
    level: "alarm" as const,
  },
  {
    label: "Moderately Sensitive",
    range: "2.5 – 4.0 dS/m",
    description:
      "Some yield reduction expected above threshold. Manageable with moderate leaching and soil amendments.",
    level: "caution" as const,
  },
  {
    label: "Moderately Tolerant",
    range: "4.0 – 8.0 dS/m",
    description:
      "Can produce acceptable yields under moderate salinity. Good drainage and periodic leaching recommended.",
    level: "good" as const,
  },
  {
    label: "Tolerant",
    range: "> 8.0 dS/m",
    description:
      "Thrives or tolerates high salinity. Preferred for saline soils and water-scarce regions.",
    level: "good" as const,
  },
];

const crops = [
  {
    name: "Cotton",
    ec: 8.0,
    category: "Tolerant",
    icon: Leaf,
    notes: "Can tolerate high salinity; widely grown in semi-arid regions",
  },
  {
    name: "Wheat",
    ec: 6.0,
    category: "Moderately Tolerant",
    icon: Wheat,
    notes: "Moderate tolerance; yield declines above 6 dS/m",
  },
  {
    name: "Alfalfa",
    ec: 4.0,
    category: "Moderately Sensitive",
    icon: Sprout,
    notes: "High water demand; sensitive to both salinity and moisture stress",
  },
  {
    name: "Beans",
    ec: 2.5,
    category: "Moderately Sensitive",
    icon: Bean,
    notes:
      "Legumes generally sensitive; inoculation helps but salinity still limits",
  },
  {
    name: "Lettuce",
    ec: 1.3,
    category: "Sensitive",
    icon: Salad,
    notes:
      "Very sensitive; even slight salinity causes leaf tip burn and quality loss",
  },
];

function CategoryBadge({ level }: { level: "good" | "caution" | "alarm" }) {
  const map = {
    good: "bg-success/10 text-success border-success/20",
    caution: "bg-warning/10 text-warning border-warning/20",
    alarm: "bg-destructive/10 text-destructive border-destructive/20",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${map[level]}`}
    >
      {level === "good" && <CheckCircle2 className="h-3 w-3 mr-1" />}
      {level === "caution" && (
        <span className="h-2 w-2 rounded-full bg-warning mr-1.5" />
      )}
      {level === "alarm" && (
        <span className="h-2 w-2 rounded-full bg-destructive mr-1.5" />
      )}
      {level === "good"
        ? "Tolerant"
        : level === "caution"
          ? "Moderate"
          : "Sensitive"}
    </span>
  );
}

export default function CropTolerancePage() {
  const [openCategory, setOpenCategory] = useState<number | null>(0);

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-muted/30 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-primary/10">
              <Sprout className="h-6 w-6 text-primary" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Education
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Crop Salt Tolerance
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Different crops respond differently to salinity. Use these
            thresholds to match crop selection with your soil conditions.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-14">
        {/* Tolerance Categories */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <BookOpen className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Tolerance Categories
            </h2>
          </div>
          <div className="bg-card border rounded-xl shadow-subtle divide-y">
            {toleranceCategories.map((cat, idx) => (
              <div key={cat.label}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenCategory(openCategory === idx ? null : idx)
                  }
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/30 transition-smooth"
                  data-ocid={`tolerance.category.item.${idx + 1}`}
                >
                  <div className="flex items-center gap-3">
                    <CategoryBadge level={cat.level} />
                    <span className="font-semibold text-foreground">
                      {cat.label}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground hidden sm:inline">
                      {cat.range}
                    </span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 text-muted-foreground transition-transform ${
                      openCategory === idx ? "rotate-90" : ""
                    }`}
                  />
                </button>
                {openCategory === idx && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                    {cat.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Crop Table */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Leaf className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Common Crops & EC Thresholds
            </h2>
          </div>
          <div className="overflow-x-auto rounded-xl border bg-card shadow-subtle">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/40">
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Crop
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    EC Threshold
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground">
                    Category
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-foreground hidden md:table-cell">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {crops.map((crop, i) => (
                  <tr
                    key={crop.name}
                    className={`border-b last:border-0 ${
                      i % 2 === 1 ? "bg-muted/20" : ""
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-md bg-primary/10">
                          <crop.icon className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">
                          {crop.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-muted-foreground">
                        {crop.ec} dS/m
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <CategoryBadge
                        level={
                          crop.category === "Tolerant"
                            ? "good"
                            : crop.category === "Sensitive"
                              ? "alarm"
                              : "caution"
                        }
                      />
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground hidden md:table-cell max-w-xs">
                      {crop.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* How to Use */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <CheckCircle2 className="h-5 w-5 text-accent" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              How to Use This Data
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: "Test Your Soil",
                text: "Measure EC with a handheld meter or lab analysis. Compare your value against the crop threshold.",
              },
              {
                title: "Match the Crop",
                text: "Choose crops with thresholds above your soil EC. This avoids yield loss and reduces input costs.",
              },
              {
                title: "Plan Amendments",
                text: "If you want to grow sensitive crops, calculate leaching requirements and select appropriate soil amendments.",
              },
            ].map((step, i) => (
              <div
                key={step.title}
                className="bg-card border rounded-xl p-5 shadow-subtle"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <h3 className="font-semibold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
