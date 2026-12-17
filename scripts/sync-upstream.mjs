import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BOARDS_DATA_FILE = path.join(ROOT, 'assets', 'js', 'boards-data.js');
const RELEASE_DATA_FILE = path.join(ROOT, 'assets', 'js', 'release-data.js');

const UPSTREAM_REPO = 'omenspace/omen-space';
const WINDOWS_REPO = 'omenspace/omen-space-windows';
const RAW_BOARDS_URL = `https://raw.githubusercontent.com/${UPSTREAM_REPO}/main/src/omen-space-daemon/src/boards.json`;
const LATEST_RELEASE_URL = `https://api.github.com/repos/${UPSTREAM_REPO}/releases/latest`;
const WINDOWS_RELEASE_URL = `https://api.github.com/repos/${WINDOWS_REPO}/releases/latest`;
const RECENT_COMMITS_URL = `https://api.github.com/repos/${UPSTREAM_REPO}/commits?per_page=5`;

async function fetchJson(url) {
  const headers = {
    'User-Agent': 'omenspace-site-sync/1.0',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

function mapBoards(raw) {
  const verifiedSet = new Set(Array.isArray(raw.verified_boards) ? raw.verified_boards : []);
  const models = (Array.isArray(raw.models) ? raw.models : []).map((m) => {
    let rgb = 'none';
    if (m.has_per_key_rgb) rgb = 'per-key';
    else if (m.has_four_zone_rgb) rgb = '4-zone';
    else if (m.has_keyboard_backlight) rgb = '1-zone';

    return {
      id: m.product_id,
      name: m.model_name,
      year: m.model_year,
      family: m.family,
      verified: verifiedSet.has(m.product_id),
      fanWmi: Boolean(m.supports_fan_control_wmi),
      fanCurves: Boolean(m.supports_fan_curves),
      mux: Boolean(m.has_mux_switch),
      advOpt: Boolean(m.supports_advanced_optimus),
      gpuBoost: Boolean(m.supports_gpu_power_boost),
      rgb,
      lightbar: Boolean(m.has_light_bar),
      undervolt: Boolean(m.supports_undervolt),
      powerLimits: Boolean(m.supports_power_limits),
      plRange: [m.pl1_min_w ?? 15, m.pl2_max_w ?? 110],
      batteryCare: Boolean(m.supports_battery_care),
    };
  });

  const verifiedCount = models.filter((m) => m.verified).length;
  return {
    modelCount: models.length,
    verifiedCount,
    models,
  };
}

async function main() {
  let changed = false;

  // 1. Sync latest release tag & recent commits
  try {
    const [rel, winRel, commits] = await Promise.all([
      fetchJson(LATEST_RELEASE_URL),
      fetchJson(WINDOWS_RELEASE_URL).catch(() => null),
      fetchJson(RECENT_COMMITS_URL).catch(() => []),
    ]);

    if (rel && rel.tag_name) {
      const recentCommits = Array.isArray(commits)
        ? commits.slice(0, 5).map((c) => ({
            sha: (c.sha || '').slice(0, 7),
            message: ((c.commit && c.commit.message) || '').split('\n')[0].slice(0, 96),
            date: (c.commit && c.commit.author && c.commit.author.date) || '',
            url: c.html_url || '',
          }))
        : [];

      const nextRelease = {
        tag: rel.tag_name,
        name: rel.name || rel.tag_name,
        publishedAt: rel.published_at || '',
        url: rel.html_url || `https://github.com/${UPSTREAM_REPO}/releases/tag/${rel.tag_name}`,
        windowsTag: (winRel && winRel.tag_name) || '0.0.2',
        windowsUrl: (winRel && winRel.html_url) || `https://github.com/${WINDOWS_REPO}/releases/latest`,
        recentCommits,
      };
      const nextContent = `window.OMEN_RELEASE = ${JSON.stringify(nextRelease, null, 2)};\n`;
      const prevContent = fs.existsSync(RELEASE_DATA_FILE)
        ? fs.readFileSync(RELEASE_DATA_FILE, 'utf8')
        : '';
      if (nextContent !== prevContent) {
        fs.writeFileSync(RELEASE_DATA_FILE, nextContent, 'utf8');
        changed = true;
        console.log(`Updated release-data.js -> ${rel.tag_name} (${recentCommits.length} commits)`);
      } else {
        console.log(`release-data.js already at ${rel.tag_name}`);
      }
    }
  } catch (err) {
    console.warn(`Warning: failed to fetch latest release/commits: ${err.message}`);
  }

  // 2. Sync boards.json -> assets/js/boards-data.js
  try {
    const rawBoards = await fetchJson(RAW_BOARDS_URL);
    const mapped = mapBoards(rawBoards);
    if (mapped.modelCount > 0) {
      const nextBoardsContent = `window.OMEN_BOARDS = ${JSON.stringify(mapped)};\n`;
      const prevBoardsContent = fs.existsSync(BOARDS_DATA_FILE)
        ? fs.readFileSync(BOARDS_DATA_FILE, 'utf8')
        : '';
      if (nextBoardsContent !== prevBoardsContent) {
        fs.writeFileSync(BOARDS_DATA_FILE, nextBoardsContent, 'utf8');
        changed = true;
        console.log(`Updated boards-data.js -> ${mapped.modelCount} models, ${mapped.verifiedCount} verified`);
      } else {
        console.log(`boards-data.js already up to date (${mapped.modelCount} models, ${mapped.verifiedCount} verified)`);
      }
    }
  } catch (err) {
    console.warn(`Warning: failed to fetch boards.json: ${err.message}`);
  }

  console.log(`Sync complete (changed=${changed})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
