import { Mastra } from '@mastra/core/mastra';
import { Agent } from '@mastra/core/agent';
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { MCPClient } from '@mastra/mcp';
import { KlavisClient, Klavis } from 'klavis';
import open from 'open';

// Creates an MCP Agent with tools from Klavis Strata server and OpenRouter as LLM provider
export const createMcpAgent = async (userId: string = 'test-user'): Promise<Agent> => {
  // Initialize Klavis client
  const klavis = new KlavisClient({ apiKey: process.env.KLAVIS_API_KEY! });

  // Create a Strata MCP Server with Gmail and Google Calendar
  const response = await klavis.mcpServer.createStrataServer({
    servers: [Klavis.McpServerName.Gmail, Klavis.McpServerName.GoogleCalendar],
    userId
  });

  // Initialize OpenRouter provider
  const openrouter = createOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
  });

  // Handle OAuth authorization for each service
  if (response.oauthUrls) {
    for (const [serverName, oauthUrl] of Object.entries(response.oauthUrls)) {
      await open(oauthUrl);
      console.log(`Please complete ${serverName} OAuth authorization at: ${oauthUrl}`);
    }
  }

  // Initialize the MCP client with Strata server URL
  const mcpClient = new MCPClient({
    servers: {
      strata: {
        url: new URL(response.strataServerUrl)
      }
    }
  });

  // Get MCP tools
  const tools = await mcpClient.getTools();

  // Create agent with OpenRouter
  return new Agent({
    name: 'MCP Agent with OpenRouter',
    instructions: `You are an AI agent with access to MCP tools for Gmail and Google Calendar.
    You can help users manage their emails and calendar events efficiently.`,
    model: openrouter('anthropic/claude-3.5-sonnet'),
    tools
  });
};

const agent = await createMcpAgent();

export const mastra = new Mastra({
  agents: { agent }
});

console.log('Mastra agent initialized with OpenRouter and Klavis MCP tools!');
