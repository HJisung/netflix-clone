import { Header } from "@/components/layout/header";
import { contentSections } from "../data/mock-content";
import { ContentRail } from "./content-rail";
import { HeroBanner } from "./hero-banner";
export function HomePage() { return <main className="min-h-screen overflow-hidden bg-black"><Header/><HeroBanner/><div className="relative z-10 mx-auto -mt-20 max-w-[1600px] pb-16 sm:-mt-28">{contentSections.map((section, index) => <ContentRail key={section.title} section={section} ranked={index === 0}/>)}</div></main>; }
