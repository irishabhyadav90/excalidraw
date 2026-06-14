import { routeAgentRequest } from "agents";
import {DesignAgent } from "./agent";

export { DesignAgent };

export default {
  async fetch(request: Request, env: Env) {
    return (
      (await routeAgentRequest(request, env)) || new Response("Not found", { status: 404 })
    )
  },
} satisfies ExportedHandler<Env>;

interface Env {
  DesignAgent: DurableObject;
  OPENAI_API_KEY: string;
}
