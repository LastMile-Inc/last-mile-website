import { useEffect, useRef } from "react";
import { Droplets, Factory, Server, Snowflake } from "lucide-react";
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
  /** The use case shown on this page under the industry introduction. */
  scenario: OperatingScenarioKey;
};

const industries: Industry[] = [
  {id: "manufacturing", name: "Manufacturing", icon: Factory, title: "Keep the line moving.", role: "For plant leaders, maintenance teams, and the people responsible for production continuity.", text: "A developing equipment issue can involve maintenance, production, and the next shift. Last Mile is designed to connect the warning with the people and work needed to respond.", priorities: ["Equipment reliability", "Production continuity", "Clear responsibility"], scenario: "air"},
  {id: "data-centers", name: "Data centers", icon: Server, title: "Keep critical facilities ready.", role: "For facilities leaders and the teams responsible for cooling, equipment readiness, and continuity.", text: "When facility conditions change, the response needs clear ownership and careful follow-through. Bring the people and operating evidence together around the issue.", priorities: ["Cooling performance", "Facility readiness", "Coordinated response"], scenario: "cooling"},
  {id: "cold-storage", name: "Cold storage", icon: Snowflake, title: "Protect what depends on you.", role: "For cold storage leaders and the teams responsible for temperature conditions and equipment performance.", text: "When storage conditions drift, context and coordination matter. Give the team a connected view of what changed, who is responding, and what the equipment shows afterward.", priorities: ["Temperature conditions", "Equipment health", "Timely follow-through"], scenario: "refrigeration"},
  {id: "municipal-wastewater", name: "Municipal wastewater", icon: Droplets, title: "Keep lift-station response coordinated.", role: "For utility leaders and the teams responsible for lift stations and pumping capacity.", text: "Connect station conditions, equipment context, and response work so teams can understand what needs attention and track the result.", priorities: ["Pumping capacity", "Wet-well level", "Clear responsibility"], scenario: "wastewater"},
];

/** Opens on the industry named in the address (for example /industries#cold-storage), otherwise on the first. */
function initialIndustry() {
  const fromAddress = typeof window === "undefined" ? "" : window.location.hash.slice(1);
  return industries.some((item) => item.id === fromAddress) ? fromAddress : industries[0].id;
}

export function IndustryExplorer() {
  const explorer = useRef<HTMLDivElement>(null);
  // Arriving at a named industry (including from a retired use-case address) brings its tab into view.
  useEffect(() => {
    if (industries.some((item) => item.id === window.location.hash.slice(1))) explorer.current?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <Tabs ref={explorer} defaultValue={initialIndustry()} className="industry-explorer">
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
          <div className="sector-use-case">
            <OperatingUseCaseBody scenario={operatingScenarios[item.scenario]} />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
