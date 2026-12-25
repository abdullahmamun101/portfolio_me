import { requireSession } from "../../lib/auth-server";
import AdminShell from "../../components/admin-shell";
export const dynamic = "force-dynamic";
export default async function ProtectedLayout({ children }: Readonly<{ children: React.ReactNode }>) { const session = await requireSession(); return <AdminShell name={session.user.name} email={session.user.email}>{children}</AdminShell>; }
