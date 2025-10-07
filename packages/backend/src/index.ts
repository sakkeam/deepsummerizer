import { google } from "@ai-sdk/google";
import VoltAgent, { Agent, VoltOpsClient } from "@voltagent/core";
import { createPinoLogger } from "@voltagent/logger";
import serverlessHono from "@voltagent/serverless-hono";

type Env = {
	GOOGLE_GENERATIVE_AI_API_KEY: string;
	VOLTAGENT_PUBLIC_KEY?: string;
	VOLTAGENT_SECRET_KEY?: string;
};

const getEnv = (key: keyof Env): string => process.env[key] ?? "";

const logger = createPinoLogger({
	name: "deepsummerizer-agent",
	level: "info",
});

const agent = new Agent({
	name: "deepsummerizer-agent",
	instructions: "You are a helpful assistant.",
	model: google("gemini-2.5-pro"),
});

const voltAgent = new VoltAgent({
	agents: { agent },
	serverless: serverlessHono(),
	logger,
	voltOpsClient: new VoltOpsClient({
		publicKey: getEnv("VOLTAGENT_PUBLIC_KEY"),
		secretKey: getEnv("VOLTAGENT_SECRET_KEY"),
	}),
});

export default voltAgent.serverless().toCloudflareWorker();
