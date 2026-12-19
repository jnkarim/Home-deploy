import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Deployment Status | J. N. Karim</title>

            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    background: #0d1117;
                    color: #e6edf3;
                    font-family: Arial, sans-serif;
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 24px;
                }

                .container {
                    width: 100%;
                    max-width: 680px;
                    padding: 40px;
                    background: #161b22;
                    border: 1px solid #30363d;
                    border-radius: 16px;
                }

                .status {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    color: #3fb950;
                    background: #3fb95015;
                    border: 1px solid #3fb95040;
                    padding: 8px 14px;
                    border-radius: 20px;
                    font-size: 13px;
                    margin-bottom: 24px;
                }

                .dot {
                    width: 8px;
                    height: 8px;
                    background: #3fb950;
                    border-radius: 50%;
                    box-shadow: 0 0 12px #3fb950;
                }

                h1 {
                    font-size: clamp(28px, 5vw, 40px);
                    letter-spacing: -1.5px;
                    margin-bottom: 14px;
                }

                .description {
                    color: #8b949e;
                    font-size: 16px;
                    line-height: 1.7;
                    margin-bottom: 32px;
                }

                .section-title {
                    color: #8b949e;
                    font-size: 12px;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                    margin-bottom: 16px;
                }

                .row {
                    display: flex;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 8px;
                    padding: 16px 0;
                    border-bottom: 1px solid #30363d;
                    font-size: 14px;
                }

                .label {
                    color: #8b949e;
                }

                .value {
                    font-weight: 600;
                }

                footer {
                    margin-top: 28px;
                    display: flex;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 12px;
                    color: #8b949e;
                    font-size: 12px;
                }

                a {
                    color: #58a6ff;
                    text-decoration: none;
                }
            </style>
        </head>

        <body>
            <main class="container">

                <div class="status">
                    <span class="dot"></span>
                    Server online
                </div>

                <h1>From Localhost to Production.</h1>

                <p class="description">
                    A self-hosted Express.js application powered by
                    an automated CI/CD pipeline and Cloudflare Tunnel.
                </p>

                <h2 class="section-title">Infrastructure</h2>

                <div class="row">
                    <span class="label">Runtime</span>
                    <span class="value">Node.js + Express</span>
                </div>

                <div class="row">
                    <span class="label">Hosting</span>
                    <span class="value">Self-hosted Windows Server</span>
                </div>

                <div class="row">
                    <span class="label">CI/CD</span>
                    <span class="value">GitHub Actions</span>
                </div>

                <div class="row">
                    <span class="label">Deployment</span>
                    <span class="value">Self-hosted Runner</span>
                </div>

                <div class="row">
                    <span class="label">Networking</span>
                    <span class="value">Cloudflare Tunnel</span>
                </div>
            </main>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});