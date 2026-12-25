import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "../../../../lib/auth";
const handler = (method: "GET" | "POST") => (request: Request) => toNextJsHandler(getAuth())[method](request);
export const GET = handler("GET");
export const POST = handler("POST");
