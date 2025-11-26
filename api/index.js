const express = require('express');
const fetch = require('node-fetch'); // npm i node-fetch
const app = express();

// JSON parsing
app.use(express.json());

// API Endpoint
app.get('/api/chat', async (req, res) => {
  const prompt = req.query.prompt;
  if (!prompt) return res.status(400).json({ error: "prompt is required" });

  try {
    const apiUrl = `https://gpt-3-5.apis-bj-devs.workers.dev/?prompt=${encodeURIComponent(prompt)}`;
    const response = await fetch(apiUrl);
    const text = await response.text();
    res.json({
      model: "Professor Amar J.A.I.",
      original_prompt: prompt,
      response: text
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Dashboard UI served from Express directly
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Professor Ammar API Dashboard</title>
        <style>
          body { font-family: Arial; padding: 20px; background: #f5f5f5; }
          input { width: 300px; padding: 5px; }
          button { padding: 5px 10px; }
          pre { background: #eee; padding: 10px; }
        </style>
      </head>
      <body>
        <h1>API Dashboard</h1>
        <form id="form">
          <input type="text" name="prompt" placeholder="Enter prompt" />
          <button type="submit">Send</button>
        </form>
        <pre id="output"></pre>

        <script>
          const form = document.getElementById('form');
          const output = document.getElementById('output');

          form.addEventListener('submit', async e => {
            e.preventDefault();
            const prompt = form.prompt.value;
            const res = await fetch('/api/chat?prompt=' + encodeURIComponent(prompt));
            const data = await res.json();
            output.innerText = JSON.stringify(data, null, 2);
          });
        </script>
      </body>
    </html>
  `);
});

module.exports = app;
