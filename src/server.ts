import {
  createStartHandler,
  defaultStreamHandler,
  createServerEntry as createCoreServerEntry,
} from '@tanstack/react-start/server';
import type { Register } from '@tanstack/react-router';
import type { RequestHandler } from '@tanstack/react-start/server';
import { paraglideMiddleware } from './paraglide/server';

const fetchStart = createStartHandler(defaultStreamHandler);

type ServerEntry = { fetch: RequestHandler<Register> };
export const createServerEntry: (entry: ServerEntry) => ServerEntry =
  createCoreServerEntry<Register>;
export default createServerEntry({
  fetch: (request) => {
    const requestUrl = new URL(request.url);
    if (
      requestUrl.pathname === '/pt' ||
      requestUrl.pathname.startsWith('/pt/')
    ) {
      requestUrl.pathname =
        requestUrl.pathname.replace(/^\/pt(?=\/|$)/, '') || '/';
      return Response.redirect(requestUrl, 308);
    }

    return paraglideMiddleware(request, () => fetchStart(request), {
      redirect: 'navigation',
    });
  },
});
