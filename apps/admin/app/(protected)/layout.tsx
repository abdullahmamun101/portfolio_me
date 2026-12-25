import { requireSession } from "../../lib/auth-server";
import AdminShell from "../../components/admin-shell";
import { collections } from "../../lib/db";
export const dynamic = "force-dynamic";
export default async function ProtectedLayout({ children }: Readonly<{ children: React.ReactNode }>) { const session = await requireSession(); const unreadCount = await collections().messages.countDocuments({ read: false }); return <AdminShell name={session.user.name} email={session.user.email} unreadCount={unreadCount}>{children}</AdminShell>; }
