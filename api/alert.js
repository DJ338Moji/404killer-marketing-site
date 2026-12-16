import tls from 'tls';

const TARGET_MAP = {
  freestar: 'Freestar (Kurt Donnell / David Freedman)',
  raptive: 'Raptive (Michael Sanchez / Paul Bannister)',
  sovrn: 'Sovrn (Walter Knapp)',
  playwire: 'Playwire (Jayson Dubin / Nick Branstator)',
  mediavine: 'Mediavine (Eric Hochberger / Amanda Martin)',
  snigel: 'Snigel (Publisher Collective / Andrew Buckman)',
  ezoic: 'Ezoic (Tyler Bishop)',
  publift: 'Publift (Amy Jansen-Flynn)',
  monumetric: 'Monumetric (Kevin Kirkland)',
  venatus: 'Venatus (Dora Michail-Clendinnen)',
  macrumors: 'MacRumors (Arnold Kim / Editorial Leadership)',
  penske: 'Penske Media Corporation (PMC)',
  valnet: 'Valnet Inc.',
  dotdash: 'Dotdash Meredith',
  ziffdavis: 'Ziff Davis (IGN / PCMag / Mashable)',
  future: 'Future plc (Tom’s Hardware / PC Gamer / TechRadar)',
  '9to5mac': '9to5Mac / 9to5Google (Seth Weintraub)',
  nitropay: 'NitroPay (Gaming Ad-Wrapper)',
  seekingalpha: 'Seeking Alpha',
  barchart: 'Barchart (Mark Haraburda)',
  finviz: 'Finviz (Juraj Duris)',
  rockefeller: 'Rockefeller Capital Management (Bill Drewry)',
  newegg: 'Newegg Retail Media (Montaque Hou / Christina Ching)',
  bhphotovideo: 'B&H Photo Video (Hiren Patel / Israel Lebovits)',
  microcenter: 'Micro Center (Brad Kramer)',
  kevel: 'Kevel RMN Platform (Tim Ewald / Thomas Shanahan / James Avery)',
  topsort: 'Topsort RMN Platform (Francisco Larrain / Regina Ye)',
  koddi: 'Koddi Commerce Media (Nicholas Ward / Nanda Lella)',
  dgmn: 'Dollar General Media Network (Austin Leonard)',
  sweetwater: 'Sweetwater (Jason Johnson / Greg Clark / Mike Clem)',
  fandom: 'Fandom',
  investor: 'Prospective Institutional Investor',
  test: 'Internal Verification Test (Dale Johnson)'
};

const BOT_UA_REGEX = new RegExp(
  [
    'bot', 'crawl', 'spider', 'slurp', 'mediapartners', 'adsbot',
    'headless', 'phantomjs', 'puppeteer', 'playwright', 'selenium', 'webdriver',
    'lighthouse', 'pagespeed', 'gtmetrix', 'pingdom', 'uptimerobot', 'statuscake',
    'datadog', 'newrelic', 'sentry', 'checkly', 'site24x7',
    'curl', 'wget', 'python', 'requests', 'httpx', 'aiohttp', 'urllib',
    'go-http', 'java/', 'okhttp', 'axios', 'node-fetch', 'undici', 'ruby', 'php/', 'perl',
    'censys', 'shodan', 'zgrab', 'masscan', 'nmap', 'nuclei', 'nikto', 'sqlmap',
    'facebookexternalhit', 'facebot', 'linkedinbot', 'twitterbot', 'slackbot',
    'discordbot', 'whatsapp', 'telegrambot', 'skypeuripreview', 'viber',
    'applebot', 'gptbot', 'chatgpt', 'claudebot', 'anthropic', 'perplexitybot',
    'bytespider', 'ccbot', 'amazonbot', 'petalbot', 'yandex', 'baiduspider',
    'duckduckbot', 'sogou', 'exabot', 'seznambot', 'qwantify',
    'ahrefs', 'semrush', 'mj12bot', 'dotbot', 'screaming frog', 'rogerbot',
    'bingpreview', 'msnbot', 'safelinks', 'mimecast', 'proofpoint', 'barracuda',
    'symantec', 'ironport', 'fireeye', 'fortiguard', 'paloalto', 'urlscan', 'virustotal'
  ].join('|'),
  'i'
);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeDecode(value, fallback = '') {
  if (!value) return fallback;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function sendSmtpEmail({ to, subject, htmlBody, fromName = 'PureRPM Executive Radar' }) {
  const user = 'djohnson@404killer.com';
  const pass = 'ihrixcvnslprwioq';

  return new Promise((resolve, reject) => {
    const socket = tls.connect(465, 'smtp.gmail.com', {
      servername: 'smtp.gmail.com',
      rejectUnauthorized: true
    });

    let buffer = '';
    let step = 0;

    function sendLine(str) {
      socket.write(str + '\r\n');
    }

    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      while (buffer.includes('\r\n')) {
        const lineEnd = buffer.indexOf('\r\n');
        const rawLine = buffer.slice(0, lineEnd);
        buffer = buffer.slice(lineEnd + 2);

        const match = rawLine.match(/^(\d{3})([ -])(.*)$/);
        if (match) {
          const code = parseInt(match[1], 10);
          const isFinal = match[2] === ' ';

          if (!isFinal) continue;

          if (code >= 400 && code <= 599) {
            socket.destroy();
            return reject(new Error(`SMTP Error ${code}: ${rawLine}`));
          }

          if (step === 0 && code === 220) {
            step = 1;
            sendLine('EHLO 404killer.com');
          } else if (step === 1 && code === 250) {
            step = 2;
            sendLine('AUTH LOGIN');
          } else if (step === 2 && code === 334) {
            step = 3;
            sendLine(Buffer.from(user).toString('base64'));
          } else if (step === 3 && code === 334) {
            step = 4;
            sendLine(Buffer.from(pass).toString('base64'));
          } else if (step === 4 && code === 235) {
            step = 5;
            sendLine(`MAIL FROM:<${user}>`);
          } else if (step === 5 && code === 250) {
            step = 6;
            sendLine(`RCPT TO:<${to}>`);
          } else if (step === 6 && code === 250) {
            step = 7;
            sendLine('DATA');
          } else if (step === 7 && code === 354) {
            step = 8;
            const msgId = `<${Date.now()}.${Math.random().toString(36).slice(2)}@404killer.com>`;
            const emailData = [
              `Date: ${new Date().toUTCString()}`,
              `Message-ID: ${msgId}`,
              `From: "${fromName}" <${user}>`,
              `To: <${to}>`,
              `Subject: ${subject}`,
              'MIME-Version: 1.0',
              'Content-Type: text/html; charset=UTF-8',
              'Content-Transfer-Encoding: 8bit',
              '',
              htmlBody.replace(/\r?\n/g, '\r\n'),
              '.'
            ].join('\r\n');
            sendLine(emailData);
          } else if (step === 8 && code === 250) {
            step = 9;
            sendLine('QUIT');
            socket.end();
            return resolve({ success: true, timestamp: new Date().toISOString() });
          }
        }
      }
    });

    socket.on('error', (err) => {
      socket.destroy();
      reject(err);
    });

    socket.setTimeout(12000, () => {
      socket.destroy();
      reject(new Error('SMTP connection timed out after 12s'));
    });
  });
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    let rawBody = req.body;
    if (typeof rawBody === 'string') {
      try {
        rawBody = JSON.parse(rawBody);
      } catch {
        rawBody = {};
      }
    }
    const data = req.method === 'POST' ? (rawBody || {}) : (req.query || {});
    const ref = String(data?.ref || req.query?.ref || 'direct').toLowerCase().trim() || 'direct';
    const event = String(data?.event || 'page_visit').toLowerCase().trim();
    const asset = data?.asset ? String(data.asset).trim() : '';
    const page = String(data?.page || req.query?.page || '/');
    const siteOrigin = String(data?.site || 'https://404killer.com').replace(/\/+$/, '');
    const isPureRpmSite = siteOrigin.includes('purerpm.com');
    const isAdSentinelSite = siteOrigin.includes('adsentinelai.com');
    const siteLabel = isPureRpmSite ? 'PureRPM.com' : (isAdSentinelSite ? 'AdSentinelAI.com' : '404killer.com');
    const brandHeader = isPureRpmSite ? 'PureRPM™ Executive Radar' : 'AdSentinel™ Executive Radar';
    const brandShort = isPureRpmSite ? 'PureRPM™' : 'AdSentinel™';
    const testParam = isPureRpmSite ? '?purerpm_test=1' : '?adsentinel_test=1';
    const senderLabel = isPureRpmSite ? 'PureRPM Executive Radar' : 'AdSentinel Executive Radar';
    const referrer = String(data?.referrer || 'Direct / Bookmark').trim();
    const dwellMs = Number(data?.dwellMs || 0);
    const humanVerified = data?.humanVerified === true || data?.humanVerified === 'true';
    const forceTest = data?.force === true || data?.force === '1' || req.query?.force === '1';
    const lead = data?.lead && typeof data.lead === 'object' ? data.lead : null;

    const userAgent = String(req.headers['user-agent'] || data?.userAgent || '').trim();
    const originHeader = String(req.headers['origin'] || req.headers['referer'] || '').toLowerCase();
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'Hidden IP';

    const ALLOWED_ORIGINS = [
      'https://purerpm.com',
      'https://www.purerpm.com',
      'https://adsentinelai.com',
      'https://www.adsentinelai.com',
      'https://404killer.com',
      'https://www.404killer.com'
    ];
    const hasAllowedOrigin = ALLOWED_ORIGINS.some((o) => originHeader.startsWith(o));

    // 0. Reject GET probes & direct off-site API hits (stops Tencent/AWS/scanner bots)
    if (!forceTest && (req.method !== 'POST' || !hasAllowedOrigin)) {
      console.log(`[AdSentinel Radar] Suppressed direct/non-POST probe: method=${req.method} origin=${originHeader || 'none'} ip=${ip}`);
      return res.status(200).json({
        success: true,
        ignored: true,
        reason: 'Direct API probe or non-POST request excluded'
      });
    }

    // 1. Strict Bot / Crawler / Security Scanner Suppression
    if (!forceTest && (!userAgent || userAgent.length < 12 || BOT_UA_REGEX.test(userAgent))) {
      console.log(`[AdSentinel Radar] Suppressed bot/scanner UA: ${userAgent} (IP: ${ip})`);
      return res.status(200).json({
        success: true,
        ignored: true,
        reason: 'Bot or automated scanner excluded'
      });
    }

    // 2. Require client-side human proof on ALL sites & >=2s dwell on page visits
    if (!forceTest && !humanVerified) {
      console.log(`[AdSentinel Radar] Suppressed unverified hit (no human proof): site=${siteOrigin} ip=${ip}`);
      return res.status(200).json({
        success: true,
        ignored: true,
        reason: 'Awaiting verified human interaction'
      });
    }

    if (!forceTest && event === 'page_visit' && dwellMs < 6000) {
      console.log(`[AdSentinel Radar] Suppressed short-dwell hit (${dwellMs}ms): site=${siteOrigin} ip=${ip}`);
      return res.status(200).json({
        success: true,
        ignored: true,
        reason: 'Insufficient human dwell time (minimum 6s required)'
      });
    }

    // 3. Exclude internal founder traffic from firing false prospect alerts
    const EXCLUDED_IPS = [
      '97.82.83.107', // Dale Asheville IP
      '192.234.199.189', // Vancouver Skyway West AbuseIPDB scraper
      process.env.FOUNDER_IP_OVERRIDE
    ].filter(Boolean);

    if (!forceTest && EXCLUDED_IPS.includes(ip)) {
      console.log(`[AdSentinel Radar] Suppressed alert for internal founder IP: ${ip}`);
      return res.status(200).json({
        success: true,
        ignored: true,
        reason: 'Internal founder traffic excluded',
        ip
      });
    }

    const city = safeDecode(req.headers['x-vercel-ip-city'], 'Unknown City');
    const region = safeDecode(req.headers['x-vercel-ip-country-region'], '');
    const country = safeDecode(req.headers['x-vercel-ip-country'], 'US');
    const locationStr = [city, region].filter(Boolean).join(', ') + ` (${country})`;

    const companyName = TARGET_MAP[ref] || (ref !== 'direct' && ref !== 'unknown'
      ? `Tagged Prospect (${ref})`
      : 'Verified Human Visitor');
    const isPriorityTarget = Boolean(TARGET_MAP[ref]);

    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'America/Phoenix',
      dateStyle: 'full',
      timeStyle: 'medium'
    });

    const isMobile = /mobile|iphone|ipad|android/i.test(userAgent);
    const deviceType = isMobile ? '📱 Mobile Device' : '💻 Desktop / Laptop';
    const fullUrl = `${siteOrigin}${page.startsWith('/') ? page : '/' + page}`;

    let subject;
    let headerSubtitle = 'Verified Human Engagement Detected';
    let badgeColor = '#38bdf8';

    if (event === 'canary_pilot_request' && lead) {
      subject = `🚀 CANARY PILOT REQUEST: ${lead.domain || 'New Publisher'} (${lead.traffic || 'TBD'} PVs/mo)`;
      headerSubtitle = 'Inbound Enterprise Canary Pilot Request';
      badgeColor = '#10b981';
    } else if (event === 'pdf_download') {
      subject = `📄 PDF DOWNLOAD: ${companyName} opened ${asset || 'Executive Document'}`;
      headerSubtitle = 'High-Intent Document Download (Human Verified)';
      badgeColor = '#10b981';
    } else if (isPriorityTarget) {
      subject = `🚨 PRIORITY ALERT: ${companyName} is on ${siteLabel}!`;
      headerSubtitle = 'Priority Named Target Detected (Human Verified)';
      badgeColor = '#f59e0b';
    } else {
      subject = `👤 Human Visitor on ${siteLabel}: ${[city, region].filter(Boolean).join(', ') || country}`;
    }

    const leadRows = (event === 'canary_pilot_request' && lead) ? `
          <tr style="border-bottom: 1px solid #f1f5f9; background: #ecfdf5;">
            <td style="padding: 10px 8px; color: #065f46; font-weight: 700;">Target Domain:</td>
            <td style="padding: 10px 8px; color: #064e3b; font-weight: 800; font-size: 15px;">${escapeHtml(lead.domain)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9; background: #ecfdf5;">
            <td style="padding: 10px 8px; color: #065f46; font-weight: 700;">Work Email:</td>
            <td style="padding: 10px 8px; color: #064e3b; font-weight: 700;"><a href="mailto:${escapeHtml(lead.email)}" style="color: #047857;">${escapeHtml(lead.email)}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9; background: #ecfdf5;">
            <td style="padding: 10px 8px; color: #065f46; font-weight: 700;">Monthly Pageviews:</td>
            <td style="padding: 10px 8px; color: #064e3b; font-weight: 700;">${escapeHtml(lead.traffic)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9; background: #ecfdf5;">
            <td style="padding: 10px 8px; color: #065f46; font-weight: 700;">Current Ad Stack:</td>
            <td style="padding: 10px 8px; color: #064e3b; font-weight: 700;">${escapeHtml(lead.wrapper)}</td>
          </tr>` : '';

    const assetRow = asset ? `
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Document Opened:</td>
            <td style="padding: 10px 0; color: #047857; font-weight: 800;">📄 ${escapeHtml(asset)}</td>
          </tr>` : '';

    const dwellRow = dwellMs > 0 ? `
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Active Engagement:</td>
            <td style="padding: 10px 0; color: #0f172a;">Verified Human (${(dwellMs / 1000).toFixed(1)}s dwell + interaction)</td>
          </tr>` : '';

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
        <div style="background: #0f172a; padding: 16px 20px; border-radius: 6px; margin-bottom: 20px;">
          <h2 style="color: ${badgeColor}; margin: 0; font-size: 18px; letter-spacing: -0.5px;">${brandHeader}</h2>
          <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 13px;">${escapeHtml(headerSubtitle)} &bull; Bots Filtered Out</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          ${leadRows}
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600; width: 35%;">Identified Entity:</td>
            <td style="padding: 10px 0; color: #0f172a; font-weight: 800; font-size: 16px;">${escapeHtml(companyName)}</td>
          </tr>
          ${assetRow}
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Tracking Token:</td>
            <td style="padding: 10px 0; font-family: monospace; color: #2563eb; font-weight: bold;">?ref=${escapeHtml(ref)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Page Viewed:</td>
            <td style="padding: 10px 0; color: #0f172a;"><a href="${escapeHtml(fullUrl)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(fullUrl)}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Referrer:</td>
            <td style="padding: 10px 0; color: #0f172a;">${escapeHtml(referrer)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Location:</td>
            <td style="padding: 10px 0; color: #0f172a;">${escapeHtml(locationStr)} [IP: ${escapeHtml(ip)}]</td>
          </tr>
          ${dwellRow}
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Device:</td>
            <td style="padding: 10px 0; color: #0f172a;">${deviceType}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Timestamp:</td>
            <td style="padding: 10px 0; color: #0f172a;">${timestamp} MST</td>
          </tr>
        </table>

        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-left: 4px solid ${badgeColor}; padding: 12px 14px; border-radius: 4px; font-size: 13px; color: #334155; line-height: 1.45;">
          <strong>Suggested Action:</strong><br>
          ${event === 'canary_pilot_request'
            ? `Reply directly to <strong>${escapeHtml(lead?.email || 'the prospect')}</strong> with the 1-page Publisher Overview and schedule a 10-minute edge staging walkthrough.`
            : event === 'pdf_download'
              ? `High-intent signal: real human opened <strong>${escapeHtml(asset)}</strong>. Follow up while ${brandShort} is top of mind.`
              : isPriorityTarget
                ? `Prospect is actively reading the ${brandShort} architecture. Have your <strong>2-page MNDA</strong> and 15-minute staging recipe (<code>${testParam}</code>) ready for follow-up.`
                : `Verified human visitor reviewing ${brandShort} infrastructure (automated bots &amp; scanners excluded).`}
        </div>

        <div style="margin-top: 20px; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center;">
          DevRevIQ, LLC • ${brandShort} • US Patent 11,805,132 B2 &amp; US Patent Pending (App. 64/205,414)
        </div>
      </div>
    `;

    await sendSmtpEmail({
      to: 'djohnson@404killer.com',
      subject,
      htmlBody,
      fromName: senderLabel
    });

    return res.status(200).json({
      success: true,
      deliveredTo: 'djohnson@404killer.com',
      identifiedCompany: companyName,
      event,
      ref,
      timestamp
    });
  } catch (err) {
    console.error('Alert error:', err);
    return res.status(200).json({ success: false, error: err.message });
  }
}
