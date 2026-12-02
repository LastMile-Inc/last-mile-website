import { Droplets, Factory, Server, Snowflake, ArrowUpRight, ArrowRight } from "lucide-react";
import { OperatingUseCaseBody } from "@/app/components/OperatingUseCaseBody";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { operatingScenarios, type OperatingScenarioKey } from "@/app/pages/platformReferenceData";
import "@/styles/supporting-pages.css";

type Industry = {
  id: string;
  name: string;
  icon: typeof Factory;
  title: string;
  role: string;
  text: string;
  priorities: string[];
  question: string;
  useCaseHref: string;
  useCaseLabel: string;
  /** When set, the use case is shown on this page under the introduction instead of being linked. */
  inlineScenario?: OperatingScenarioKey;
};

const industries: Industry[] = [
  {id: "manufacturing", name: "Manufacturing", icon: Factory, title: "Keep the line moving.", role: "For plant leaders, maintenance teams, and the people responsible for production continuity.", text: "A developing equipment issue can involve maintenance, production, and the next shift. Last Mile is designed to connect the warning with the people and work needed to respond.", priorities: ["Equipment reliability", "Production continuity", "Clear responsibility"], question: "Which recurring equipment issue sends your team chasing answers?", useCaseHref: "/use-cases/manufacturing-compressed-air", useCaseLabel: "Explore compressed-air use case", inlineScenario: "air"},
  {id: "data-centers", name: "Data centers", icon: Server, title: "Keep critical facilities ready.", role: "For facilities leaders and the teams responsible for cooling, equipment readiness, and continuity.", text: "When facility conditions change, the response needs clear ownership and careful follow-through. Bring the people and operating evidence together around the issue.", priorities: ["Cooling performance", "Facility readiness", "Coordinated response"], question: "Where does a facility warning become a difficult handoff?", useCaseHref: "/use-cases/data-center-cooling", useCaseLabel: "Explore cooling redundancy use case"},
  {id: "cold-storage", name: "Cold storage", icon: Snowflake, title: "Protect what depends on you.", role: "For cold storage leaders and the teams responsible for temperature conditions and equipment performance.", text: "When storage conditions drift, context and coordination matter. Give the team a connected view of what changed, who is responding, and what the equipment shows afterward.", priorities: ["Temperature conditions", "Equipment health", "Timely follow-through"], question: "How does your team know a temperature issue is truly resolved?", useCaseHref: "/use-cases/cold-storage-refrigeration", useCaseLabel: "Explore refrigeration use case"},
  {id: "municipal-wastewater", name: "Municipal wastewater", icon: Droplets, title: "Keep lift-station response coordinated.", role: "For utility leaders and the teams responsible for lift stations and pumping capacity.", text: "Connect station conditions, equipment context, and response work so teams can understand what needs attention and track the result.", priorities: ["Pumping capacity", "Wet-well level", "Clear responsibility"], question: "How does your team know a pump is moving the water it should?", useCaseHref: "/use-cases/municipal-wastewater", useCaseLabel: "Explore lift-station use case"},
];

export function IndustryExplorer() {
  return (
    <Tabs defaultValue="manufacturing" className="industry-explorer">
      <TabsList aria-label="Choose your industry" className="sector-list">
        {industries.map((item) => <TabsTrigger value={item.id} key={item.id} className="sector-trigger"><item.icon size={22} />{item.name}</TabsTrigger>)}
      </TabsList>
      {industries.map((item) => (
        <TabsContent value={item.id} key={item.id} className="sector-panel">
          <div className="sector-overview">
            <div>
              <p className="eyebrow">{item.name.toUpperCase()}</p>
              <h2>{item.title}</h2>
              <p className="sector-role">{item.role}</p>
              <p>{item.text}</p>
            </div>
            <div className="sector-priorities">
              <span className="item-number sector-priorities-label"><item.icon size={22} strokeWidth={1.4} aria-hidden="true" />WHAT’S AT STAKE</span>
              {item.priorities.map((priority) => <strong key={priority}>{priority}</strong>)}
            </div>
          </div>
          {item.inlineScenario ? (
            <div className="sector-use-case">
              <OperatingUseCaseBody scenario={operatingScenarios[item.inlineScenario]} embedded />
            </div>
          ) : (
            // Kept until this industry's use case is shown on the page: it carries the link to it.
            <div className="sector-question">
              <div>
                <h3>{item.question}</h3>
                <p><a className="text-link" href={item.useCaseHref}>{item.useCaseLabel} <ArrowRight size={17} /></a></p>
              </div>
              <div className="sector-actions"><a className="button" href="/demo">Request a demo <ArrowUpRight size={18} /></a></div>
            </div>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
