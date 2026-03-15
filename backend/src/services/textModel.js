const { BedrockRuntimeClient, ConverseCommand } = require('@aws-sdk/client-bedrock-runtime');

const REGION = process.env.AWS_REGION || 'us-east-1';
const MODEL_ID = process.env.BEDROCK_MODEL_TEXT || 'amazon.nova-lite-v1:0';

const client = new BedrockRuntimeClient({ region: REGION });

function hasAwsCredentials() {
  return Boolean(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY);
}

function createFallbackAnswer(prompt) {
  const oneLine = prompt.replace(/\s+/g, ' ').trim().slice(0, 140);
  return [
    '## Quick Explanation',
    '',
    `Here is a practical explanation for: **${oneLine || 'your topic'}**.`,
    '',
    '### Key Points',
    '- Start with the core definition.',
    '- Break the concept into smaller steps.',
    '- Use one real-world example to lock understanding.',
    '',
    '### Study Tip',
    'Teach this in your own words to someone else in under 1 minute.',
  ].join('\n');
}

async function askTextModel(prompt, systemPrompt = 'You are a helpful study tutor.') {
  if (!hasAwsCredentials()) {
    return createFallbackAnswer(prompt);
  }

  const command = new ConverseCommand({
    modelId: MODEL_ID,
    system: [{ text: systemPrompt }],
    messages: [
      {
        role: 'user',
        content: [{ text: prompt }],
      },
    ],
    inferenceConfig: {
      maxTokens: 1000,
      temperature: 0.4,
      topP: 0.9,
    },
  });

  const result = await client.send(command);
  const text = result?.output?.message?.content?.[0]?.text;

  if (!text) {
    throw new Error('Model returned an empty response');
  }

  return text;
}

module.exports = {
  askTextModel,
};
