import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';

export async function hello(
  _request: HttpRequest,
  _context: InvocationContext
): Promise<HttpResponseInit> {
  return {
    status: 200,
    jsonBody: {
      message: 'Hello from Azure Functions starter',
      now: new Date().toISOString()
    }
  };
}

app.http('hello', {
  methods: ['GET'],
  authLevel: 'anonymous',
  handler: hello
});
