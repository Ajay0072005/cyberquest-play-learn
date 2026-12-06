import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, BriefcaseBusiness, ChartNoAxesColumn, Monitor, PlayCircle, Trophy } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import heroImage from "@/assets/cyberquest-home-hero.png.asset.json";

const homeHighlights = [
  {
    title: "Hands-on Labs",
    description: "Practice in safe, real-world environments",
    icon: Monitor,
    to: "/labs",
    color: "text-cyber-blue",
  },
  {
    title: "Structured Learning",
    description: "Move from first steps to advanced skills",
    icon: ChartNoAxesColumn,
    to: "/career-roles",
    color: "text-primary",
  },
  {
    title: "CTF Challenges",
    description: "Sharpen your skills one mission at a time",
    icon: Trophy,
    to: "/cyber-game",
    color: "text-primary",
  },
  {
    title: "Career Opportunities",
    description: "Turn your skills into your next role",
    icon: BriefcaseBusiness,
    to: "/jobs",
    color: "text-primary",
  },
];

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const scrollToChallenges = () => document.getElementById("challenges")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={heroImage.url}
          alt=""
          className="h-full w-full object-cover object-[72%_center] sm:object-[center_45%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/65 to-background/20 md:bg-gradient-to-r md:from-background md:via-background/85 md:to-background/10" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[700px] max-w-7xl flex-col px-5 pb-24 pt-12 md:min-h-[740px] md:px-10 md:pb-8 lg:px-14">
        <div className="max-w-[740px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-4 py-2 text-sm font-medium text-foreground backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>Learn</span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span>Practice</span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span>Grow</span>
          </div>

          <h1 className="max-w-[700px] text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl lg:text-6xl">
            Anyone can build a career and master cybersecurity skills
            <span className="mt-1 block text-primary">with CyberQuest.</span>
          </h1>

          <p className="mt-7 max-w-xl border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Learn. Hack. Grow. — Your journey in cybersecurity starts here.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="xl" className="group min-w-[190px] justify-between" onClick={scrollToChallenges}>
              Start Learning
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="min-w-[220px] border-foreground/60 bg-background/35 text-foreground hover:bg-muted"
              onClick={() => navigate("/career-roles")}
            >
              <PlayCircle />
              Explore Career Path
            </Button>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 border-t border-border/70 pt-6 sm:gap-5 md:mt-16 lg:grid-cols-4 lg:gap-0 lg:pt-7">
          {homeHighlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className={`group flex items-center gap-2 rounded-sm py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-3 lg:px-5 ${index > 0 ? "lg:border-l lg:border-border/70" : "lg:pl-0"}`}
              >
                <Icon className={`h-7 w-7 shrink-0 sm:h-9 sm:w-9 ${item.color} transition-transform group-hover:-translate-y-0.5`} strokeWidth={1.8} />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">{item.title}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground sm:text-sm">{item.description}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};