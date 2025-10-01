const newrelic = require("newrelic");
const { createServer } = require("http");
const { parse } = require("url");
require("dotenv").config();
const next = require("next");
const compression = require("compression");

const basicuser = process.env.BASIC_AUTH_BASICNAME ?? '';
const basicpass = process.env.BASIC_AUTH_BASICPASS ?? '';
const auth_enable = process.env.BASIC_AUTH_ENABLE ?? 'FALSE';

const port = parseInt(process.env.PORT || '3000', 10);
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

// Custom compression middleware wrapper
const compressMiddleware = compression({ threshold: 1024 });

function applyCompressionIfRoot(req, res, next) {
  const { pathname } = parse(req.url || '', true);
  if (pathname === '/') {
    compressMiddleware(req, res, next);
  } else {
    next();
  }
}

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url || '', true);
    req.newrelic = newrelic;
    const { pathname } = parsedUrl;

    // Basic Auth (skip for API)
    if (
      auth_enable === 'TRUE' &&
      !pathname.startsWith("/api/") &&
      req.headers.authorization !== `Basic ` + Buffer.from(`${basicuser}:${basicpass}`).toString('base64')
    ) {
      if (!res.headersSent) {
        res.writeHead(401, { "WWW-Authenticate": "Basic" });
      }
      res.end();
      return;
    }

    // Apply compression only for `/`
    applyCompressionIfRoot(req, res, (err) => {
      if (err) {
        console.error('Compression error:', err);
        if (!res.headersSent) {
          res.removeHeader('Content-Encoding');
        }
      }
      handle(req, res, parsedUrl);
    });

  }).listen(port);

  console.log(
    `> Server listening at http://localhost:${port} as ${dev ? 'development' : process.env.NODE_ENV}`
  );
}).catch((err) => {
  console.error('Error preparing Next.js app:', err);
  process.exit(1);
});
