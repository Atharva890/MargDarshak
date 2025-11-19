import { serve } from "inngest/next";
import {inngest} from "@/lib/inngest/client";
import { generateAIInsights } from "@/actions/dashboard";



export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    generateAIInsights,
  ],
});