import { apiError, json } from "../../../lib/api";
import { requireSession } from "../../../lib/auth-server";
import { collections } from "../../../lib/db";

export async function GET() {
  try {
    await requireSession();
    const { projects, skills, messages } = collections();
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [projectCounts, skillCount, unreadCount, weekCount, recentMessages] = await Promise.all([
      projects.aggregate<{ _id: boolean; count: number }>([{ $group: { _id: "$published", count: { $sum: 1 } } }]).toArray(),
      skills.countDocuments(),
      messages.countDocuments({ read: false }),
      messages.countDocuments({ createdAt: { $gte: since } }),
      messages.find({}, { projection: { name: 1, email: 1, subject: 1, body: 1, read: 1, createdAt: 1 } }).sort({ createdAt: -1 }).limit(5).toArray(),
    ]);
    return json({
      counts: { publishedProjects: projectCounts.find((item) => item._id === true)?.count ?? 0, draftProjects: projectCounts.find((item) => item._id === false)?.count ?? 0, skills: skillCount, unreadMessages: unreadCount, messagesThisWeek: weekCount },
      recentMessages: recentMessages.map((message) => ({ ...message, _id: message._id?.toString(), createdAt: message.createdAt.toISOString() })),
      activity: [],
    });
  } catch (error) { return apiError(error); }
}
