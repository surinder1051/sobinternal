const fs = require('fs');
const path = require('path');
const { publishSourcemap } = require('@newrelic/publish-sourcemap');
require('dotenv').config();
 
const BASE_CDN_URL = process.env.NEXT_PUBLIC_BASE_URL;
const PUBLIC_JS_BASE = `${BASE_CDN_URL}/_next/static/chunks`;
const NEW_RELIC_LICENSE_KEY = process.env.NEXT_PUBLIC_NEWRELIC_API_KEY;
const APPLICATION_ID = process.env.NEXT_PUBLIC_NEWRELIC_APPLICATION_ID;
const RELEASE_NAME = process.env.NEXT_PUBLIC_RELEASE_NAME || 'next-app';
const RELEASE_ID = Date.now().toString();
 
const MAP_DIR = path.resolve('.next/static/chunks');
 
async function uploadSourceMap(filePath, fileName) {
  try {
    await publishSourcemap({
      sourcemapPath: filePath,
      javascriptUrl: `${PUBLIC_JS_BASE}/${fileName.replace(/\.map$/, '')}`,
      applicationId: APPLICATION_ID,
      releaseName: RELEASE_NAME,
      releaseId: RELEASE_ID,
      apiKey: NEW_RELIC_LICENSE_KEY,
    });
 
    console.log(`Uploaded: ${fileName}`);
  } catch (error) {
    console.warn(`Error uploading ${fileName}:`, error.message);
  }
}
 
async function run() {
  try {
    if (!NEW_RELIC_LICENSE_KEY || !APPLICATION_ID) {
      console.warn('Missing required environment variables. Skipping source map upload.');
      return;
    }
 
    if (!fs.existsSync(MAP_DIR)) {
      console.warn(`Directory not found: ${MAP_DIR}`);
      return;
    }
 
    const files = fs.readdirSync(MAP_DIR).filter(file => file.endsWith('.js.map'));
 
    console.log(`Found ${files.length} .map files in ${MAP_DIR}`);
 
    for (const file of files) {
      const filePath = path.join(MAP_DIR, file);
      await uploadSourceMap(filePath, file);
    }
  } catch (err) {
    console.warn(`Unexpected error: ${err.message}`);
  }
}
 
run();
 