import type { Request, Response } from "express";
import { createMcpExpressApp } from "@modelcontextprotocol/express";
import { NodeStreamableHTTPServerTransport } from "@modelcontextprotocol/node";
import { McpServer } from "@modelcontextprotocol/server";
import { registerBulbTools } from "./mcp-tools.js";
import { getBulbAddress } from "./service.js";
import dotenv from "dotenv";
import { router } from "./bulb.routes.js";
dotenv.config();

const PORT = 3000;
const app = createMcpExpressApp({
  host: "0.0.0.0",
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    service: "smart-bulb-mcp-server",
  });
});

app.get("/", (_req: Request, res: Response) => {
  res.send("Hello from smart-bulb-mcp-server!");
});

app.use("/bulb", router);

app.use("/mcp", async (req, res) => {
  const server = new McpServer({
    name: "smart-bulb-mcp-server",
    version: "1.0.0",
  });

  registerBulbTools(server);

  const transport = new NodeStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP request error:", error);

    if (!res.headersSent) {
      res.status(500).json({ error: "Internal server error" });
    }
  }
});

const httpServer = app.listen(PORT, "0.0.0.0", () => {
  const { ip, port } = getBulbAddress();
  console.log(`Bulb address: ${ip}:${port}`);
  console.log(`MCP server running on port ${PORT}`);
});

process.on("SIGINT", () => {
  console.log("Received SIGINT. Closing server...");
  httpServer.close();
});

process.on("SIGTERM", () => {
  console.log("Received SIGTERM. Closing server...");
  httpServer.close();
});
