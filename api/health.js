// PHISTHER backend health check.
// Vercel deploys this file as a serverless function at /api/health.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    ok: true,
    service: "PHISTHER API",
    status: "operational",
    timestamp: new Date().toISOString(),
    nextStep: "Connect persistent product and order storage."
  });
}
