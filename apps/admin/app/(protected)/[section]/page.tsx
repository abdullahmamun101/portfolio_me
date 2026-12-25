import { notFound } from "next/navigation";
import DataScreen from "../../../components/data-screen";
const allowed = new Set(["projects", "skills", "profile", "messages", "settings"]);
export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) { const { section } = await params; if (!allowed.has(section)) notFound(); return <DataScreen section={section}/>; }
