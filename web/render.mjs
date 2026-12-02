// Renders the three product videos and their poster stills into public/media. Run: npm run video
import { execSync } from 'node:child_process';
const sh = (c) => execSync(c, { stdio: 'inherit' });
// poster frames: A = counter chapter, B = the matching totals, C = parser split view
for (const [id, poster] of [['a', 495], ['b', 320], ['c', 625]]) {
  sh(`npx remotion still src/video/index.jsx ${id} public/media/video-${id}.jpg --frame=${poster} --image-format=jpeg`);
  if (!process.argv.includes('--stills')) sh(`npx remotion render src/video/index.jsx ${id} public/media/video-${id}.mp4 --concurrency=4 --crf=25`);
}
