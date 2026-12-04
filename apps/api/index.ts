export interface Env {
  APP_ENV: string;
}

const json = (data: unknown, init: ResponseInit = {}) =>
  Response.json(data, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...init.headers
    }
  });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return json({
        ok: true,
        service: "openwindow-api",
        environment: env.APP_ENV,
        timestamp: new Date().toISOString()
      });
    }

    return json(
      {
        ok: false,
        error: {
          code: "NOT_FOUND",
          message: "The requested API endpoint was not found."
        }
      },
      { status: 404 }
    );
  }
} satisfies ExportedHandler<Env>;
