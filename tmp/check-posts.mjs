import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';

// Extract Sanity credentials from .env.local in the current directory or parent
function findEnv() {
    let curr = process.cwd();
    while (curr !== path.parse(curr).root) {
        const p = path.join(curr, '.env.local');
        if (fs.existsSync(p)) return p;
        const pWeb = path.join(curr, 'apps/web/.env.local');
        if (fs.existsSync(pWeb)) return pWeb;
        curr = path.dirname(curr);
    }
    return null;
}

const envPath = findEnv();
if (!envPath) {
    console.error('Could not find .env.local');
    process.exit(1);
}

console.log('Using env:', envPath);
const envContent = fs.readFileSync(envPath, 'utf8');

const getEnv = (key) => {
    const match = envContent.match(new RegExp(`${key}=["']?(.*?)["']?$` , 'm'));
    return match ? match[1] : null;
};

const projectId = getEnv('NEXT_PUBLIC_SANITY_PROJECT_ID');
const dataset = getEnv('NEXT_PUBLIC_SANITY_DATASET') || 'production';
const token = getEnv('SANITY_API_TOKEN');

if (!projectId || !token) {
    console.error('Missing Sanity credentials in .env.local');
    process.exit(1);
}

const client = createClient({
    projectId,
    dataset,
    apiVersion: '2023-01-01',
    token,
    useCdn: false,
});

async function check() {
    try {
        const posts = await client.fetch(`*[_type=="post" && !defined(mainImage)]{_id, title}`);
        console.log(`COUNT_START:${posts.length}:COUNT_END`);
        posts.forEach(p => console.log(`POST:${p._id}:${p.title}`));
    } catch (err) {
        console.error('Fetch error:', err.message);
    }
}

check();
