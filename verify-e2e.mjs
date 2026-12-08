import { spawn } from 'node:child_process';

const server = spawn(process.execPath, ['server/index.js'], {
  stdio: ['ignore', 'pipe', 'pipe'],
});

let logs = '';
server.stdout.on('data', (d) => { logs += d.toString(); });
server.stderr.on('data', (d) => { logs += d.toString(); });

async function waitForHealth() {
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch('http://127.0.0.1:5000/api/health');
      if (res.ok) return res.json();
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw new Error('Server did not become healthy. Logs: ' + logs);
}

try {
  const health = await waitForHealth();
  console.log('HEALTH:', health);

  const [servicesRes, portRes, testRes] = await Promise.all([
    fetch('http://127.0.0.1:5000/api/services'),
    fetch('http://127.0.0.1:5000/api/portfolio'),
    fetch('http://127.0.0.1:5000/api/testimonials'),
  ]);
  const services = await servicesRes.json();
  const portfolio = await portRes.json();
  const testimonials = await testRes.json();
  console.log(`SEEDED COUNTS -> Services: ${services.length}, Portfolio: ${portfolio.length}, Testimonials: ${testimonials.length}`);

  // Test contact POST
  const cPost = await fetch('http://127.0.0.1:5000/api/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      full_name: 'E2E Test User',
      email: 'e2e@example.com',
      phone: '+1 555 0100',
      company_name: 'Test Corp',
      service_required: 'Website Development',
      project_details: 'E2E check',
      message: 'Testing end-to-end contact persistence.',
    }),
  });
  const cData = await cPost.json();
  if (!cPost.ok) throw new Error('Contact POST failed: ' + JSON.stringify(cData));

  // Test career POST
  const crPost = await fetch('http://127.0.0.1:5000/api/careers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      full_name: 'E2E Career Applicant',
      email: 'career-e2e@example.com',
      phone: '',
      track: 'Web Development Careers',
      experience_level: 'Student / Fresher',
      portfolio_url: '',
      message: 'Testing end-to-end career enquiry persistence.',
    }),
  });
  const crData = await crPost.json();
  if (!crPost.ok) throw new Error('Career POST failed: ' + JSON.stringify(crData));

  // Admin Login
  const loginRes = await fetch('http://127.0.0.1:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.ADMIN_EMAIL || 'admin@tenacioustechies.local',
      password: process.env.ADMIN_PASSWORD || 'Tenacious@2026',
    }),
  });
  const loginData = await loginRes.json();
  if (!loginRes.ok || !loginData.token) throw new Error('Admin login failed: ' + JSON.stringify(loginData));

  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${loginData.token}`,
  };

  // Verify admin GETs & clean up test rows
  const adminContacts = await (await fetch('http://127.0.0.1:5000/api/admin/contacts', { headers: authHeaders })).json();
  const adminCareers = await (await fetch('http://127.0.0.1:5000/api/admin/careers', { headers: authHeaders })).json();
  console.log(`ADMIN VERIFIED -> Contacts: ${adminContacts.length}, Careers: ${adminCareers.length}`);

  await fetch(`http://127.0.0.1:5000/api/admin/contacts/${cData.id}`, { method: 'DELETE', headers: authHeaders });
  await fetch(`http://127.0.0.1:5000/api/admin/careers/${crData.id}`, { method: 'DELETE', headers: authHeaders });

  // Verify SPA routes & assets
  const routes = ['/', '/about', '/services', '/careers', '/business-growth', '/portfolio', '/contact', '/admin', '/images/tech-team-office.jpg', '/images/portfolio-webapp.jpg'];
  for (const r of routes) {
    const resp = await fetch(`http://127.0.0.1:5000${r}`);
    if (resp.status !== 200) throw new Error(`Route ${r} returned status ${resp.status}`);
  }
  console.log('ALL SPA ROUTES & ASSETS RETURNED 200 OK');
} finally {
  server.kill();
}
