# masProject

A Mastra agent project with OpenRouter AI provider and Klavis MCP tools integration.

## Features

- **OpenRouter Integration**: Uses Claude 3.5 Sonnet via OpenRouter as the AI provider
- **Klavis MCP Tools**: Integrates Gmail and Google Calendar tools through Klavis Strata server
- **TypeScript**: Full TypeScript support for type-safe development

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Edit the `.env` file and add your API keys:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   KLAVIS_API_KEY=your_klavis_api_key_here
   ```

   - Get your OpenRouter API key from: https://openrouter.ai/keys
   - Get your Klavis API key from: https://klavis.ai

3. **Run the development server:**
   ```bash
   npm run dev
   ```

   The app will open OAuth authorization pages for Gmail and Google Calendar in your browser.

## Available Scripts

- `npm run dev` - Run the development server with hot reload
- `npm run build` - Build the TypeScript project
- `npm start` - Run the built project

## Project Structure

```
masProject/
├── src/
│   └── mastra/
│       └── index.ts          # Main Mastra agent configuration
├── .env                       # Environment variables (not in git)
├── .gitignore                 # Git ignore file
├── .npmrc                     # NPM configuration
├── package.json               # Project dependencies
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## Agent Configuration

The agent is configured with:
- **Model**: Claude 3.5 Sonnet via OpenRouter
- **Tools**: Gmail and Google Calendar via Klavis MCP
- **Instructions**: Help users manage emails and calendar events

You can modify the agent configuration in `src/mastra/index.ts`.

## Available MCP Servers

You can add more MCP servers by modifying the `servers` array in `src/mastra/index.ts`:

```typescript
servers: [
  Klavis.McpServerName.Gmail,
  Klavis.McpServerName.GoogleCalendar,
  // Add more servers here
]
```

## Troubleshooting

- If you get peer dependency errors, the `.npmrc` file is configured to use `legacy-peer-deps=true`
- Make sure all environment variables are set correctly in `.env`
- OAuth URLs will open automatically - complete the authorization process for each service
