import { ArrowRight, BarChart3, BookOpen, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: BookOpen,
    title: "Learn",
    description:
      "Understand how salinity and moisture shape soil health, crop tolerance, and sustainable management practices.",
    to: "/education/salinity",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: BarChart3,
    title: "Explorer",
    description:
      "Visualize real soil datasets with interactive charts. Compare EC and moisture trends across regions and seasons.",
    to: "/explorer",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: ShieldCheck,
    title: "Decision Tool",
    description:
      "Input your soil and crop data to receive a risk score and tailored recommendations for healthier fields.",
    to: "/decision-tool",
    color: "text-warning",
    bg: "bg-warning/10",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-muted/30 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Understand Your Soil
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Soil salinity and moisture are two of the most critical factors
              determining crop yield and land sustainability. SoilSense helps
              farmers, scientists, and policymakers make informed decisions with
              clear data and actionable insights.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/explorer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-smooth"
                data-ocid="hero.explore_button"
              >
                Explore Data
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/decision-tool"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-smooth"
                data-ocid="hero.decision_button"
              >
                Assess Risk
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
              Why Soil Health Matters
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Healthy soil is the foundation of food security and environmental
              resilience. Excess salinity reduces water uptake and damages
              roots, while poor moisture management leads to erosion, nutrient
              loss, and declining productivity. Monitoring these two variables
              together reveals the true condition of your land and guides
              precise interventions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={feature.to}
                  className="group block h-full rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-smooth"
                  data-ocid={`home.feature.${feature.title.toLowerCase().replace(" ", "_")}.card`}
                >
                  <div
                    className={`inline-flex items-center justify-center rounded-lg ${feature.bg} p-3`}
                  >
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground group-hover:text-primary transition-smooth">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Get started
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
