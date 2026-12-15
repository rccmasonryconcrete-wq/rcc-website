import { Client } from '@microsoft/microsoft-graph-client';

interface OutlookConnectionSettings {
  settings: {
    access_token?: string;
    expires_at?: string;
    oauth?: {
      credentials?: {
        access_token?: string;
      };
    };
  };
}

interface ConnectorResponse {
  items?: OutlookConnectionSettings[];
}

let cachedSettings: OutlookConnectionSettings | null = null;

async function getOutlookClient(): Promise<Client> {
  if (cachedSettings?.settings?.expires_at && new Date(cachedSettings.settings.expires_at).getTime() > Date.now()) {
    const token = cachedSettings.settings.access_token;
    if (token) {
      return Client.initWithMiddleware({
        authProvider: { getAccessToken: async () => token }
      });
    }
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  if (!hostname) {
    throw new Error('REPLIT_CONNECTORS_HOSTNAME not set');
  }

  const xReplitToken = process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? 'depl ' + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error('X-Replit-Token not found');
  }

  const res = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=outlook',
    {
      headers: {
        'Accept': 'application/json',
        'X-Replit-Token': xReplitToken
      }
    }
  );

  if (!res.ok) {
    throw new Error(`Outlook connector fetch failed: ${res.status}`);
  }

  const data: ConnectorResponse = await res.json();
  cachedSettings = data.items?.[0] || null;

  const accessToken = cachedSettings?.settings?.access_token
    || cachedSettings?.settings?.oauth?.credentials?.access_token;

  if (!cachedSettings || !accessToken) {
    throw new Error('Outlook not connected');
  }

  return Client.initWithMiddleware({
    authProvider: { getAccessToken: async () => accessToken }
  });
}

function sanitizeSubject(str: string): string {
  return str.replace(/[\r\n\t]/g, ' ').trim().slice(0, 200);
}

export async function sendReviewRequestEmail(opts: {
  to: string;
  customerName: string;
  jobType?: string;
  reviewUrl: string;
  pixelUrl: string;
}): Promise<void> {
  const client = await getOutlookClient();
  const firstName = (opts.customerName || "").trim().split(/\s+/)[0] || "there";
  const subject = sanitizeSubject(
    `Thank you, ${firstName} — would you share a quick review?`,
  );

  const jobLine = opts.jobType
    ? `for your recent ${escapeHtml(opts.jobType)} project`
    : "for your recent project";

  const htmlBody = `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
      <div style="background: #9e1b22; padding: 28px 32px; border-radius: 8px 8px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-family: 'Montserrat', Arial, sans-serif;">
          Thank you from RCC Masonry &amp; Concrete
        </h1>
      </div>
      <div style="padding: 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; color: #1f2937; font-size: 15px; line-height: 1.55;">
        <p style="margin: 0 0 16px 0;">Hi ${escapeHtml(firstName)},</p>
        <p style="margin: 0 0 16px 0;">
          Thank you for choosing RCC Masonry &amp; Concrete ${jobLine}. It was a pleasure working with you, and we hope you're thrilled with the results.
        </p>
        <p style="margin: 0 0 24px 0;">
          As a newer local business, honest reviews from neighbors like you make a huge difference. If you have 60 seconds, we'd be incredibly grateful if you'd share a quick review on Google.
        </p>
        <p style="text-align: center; margin: 28px 0;">
          <a href="${escapeHtml(opts.reviewUrl)}"
             style="display: inline-block; background: #9e1b22; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 6px; font-weight: 700; font-family: 'Montserrat', Arial, sans-serif; font-size: 16px;">
            Leave a Google Review
          </a>
        </p>
        <p style="margin: 0 0 8px 0;">Thanks again,</p>
        <p style="margin: 0; font-weight: 600;">The RCC Masonry &amp; Concrete Team</p>
        <p style="margin: 4px 0 0 0; color: #6b7280; font-size: 13px;">
          (224) 441-5284 &middot; rccmanagement@outlook.com
        </p>
        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af;">
          If the button doesn't work, copy and paste this link into your browser:<br />
          <a href="${escapeHtml(opts.reviewUrl)}" style="color: #9e1b22; word-break: break-all;">${escapeHtml(opts.reviewUrl)}</a>
        </div>
        <img src="${escapeHtml(opts.pixelUrl)}" width="1" height="1" alt="" style="display: block; width: 1px; height: 1px; border: 0;" />
      </div>
    </div>
  `;

  const sendMailBody = {
    message: {
      subject,
      body: { contentType: "HTML", content: htmlBody },
      toRecipients: [{ emailAddress: { address: opts.to } }],
    },
    saveToSentItems: true,
  };

  await client.api("/me/sendMail").post(sendMailBody);
  console.log(`Review request email sent to ${opts.to}`);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
