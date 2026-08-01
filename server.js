const express = require('express');
const fs = require('node:fs/promises');
const path = require('node:path');

const app = express();
const port = Number(process.env.PORT || 8787);
const dataFile = process.env.DATA_FILE || path.join(__dirname, 'data', 'wheels.json');

app.use(express.json({ limit: '256kb' }));

function isValidWheels(value) {
  return Array.isArray(value) && value.length === 2 && value.every((wheel) =>
    wheel && typeof wheel.id === 'string' && typeof wheel.title === 'string' &&
    typeof wheel.subtitle === 'string' && Array.isArray(wheel.choices) &&
    wheel.choices.length >= 2 && wheel.choices.every((choice) =>
      Array.isArray(choice) && choice.length === 2 &&
      typeof choice[0] === 'string' && choice[0].trim().length > 0 &&
      typeof choice[1] === 'string'
    )
  );
}

async function readWheels() {
  return JSON.parse(await fs.readFile(dataFile, 'utf8'));
}

app.get('/api/wheels', async (_request, response) => {
  try {
    response.set('Cache-Control', 'no-store').json(await readWheels());
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: 'Unable to load wheels' });
  }
});

app.put('/api/wheels', async (request, response) => {
  if (!isValidWheels(request.body)) {
    return response.status(400).json({ error: 'Invalid wheel data' });
  }

  try {
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    const tempFile = `${dataFile}.tmp`;
    await fs.writeFile(tempFile, `${JSON.stringify(request.body, null, 2)}\n`);
    await fs.rename(tempFile, dataFile);
    response.json(request.body);
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: 'Unable to save wheels' });
  }
});

app.use(express.static(__dirname, { index: 'index.html' }));
app.listen(port, '0.0.0.0', () => console.log(`OAFG Game Night listening on ${port}`));
