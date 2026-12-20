import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR, buildFreshState } from './db.js';
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.writeFileSync(path.join(DATA_DIR, 'db.json'), JSON.stringify(buildFreshState(), null, 2));
console.log('seeded', path.join(DATA_DIR, 'db.json'));
