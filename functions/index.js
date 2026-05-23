const functions = require('firebase-functions');
const fetch = require('node-fetch');

exports.analyzeNews = functions
  .region('asia-northeast1')
  .https.onCall(async (data) => {
    const { newsTitle, newsSummary } = data;

    if (!newsTitle) {
      throw new functions.https.HttpsError('invalid-argument', 'ニュースタイトルが必要です');
    }

    const apiKey = process.env.CLAUDE_API_KEY;
    if (!apiKey) {
      throw new functions.https.HttpsError('internal', 'APIキーが設定されていません');
    }

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: 'あなたは株式市場の専門アナリストです。ニュースを分析し、投資家にとって有益な情報を日本語で簡潔に提供してください。',
          messages: [{
            role: 'user',
            content:
              `以下の株式ニュースを分析してください。\n\n` +
              `タイトル: ${newsTitle}\n概要: ${newsSummary}\n\n` +
              `以下のJSON形式のみで回答してください（他のテキスト不要）:\n` +
              `{"summary":"3行以内の要約","impact":"positive/negative/neutralのいずれか","points":["注目点1","注目点2","注目点3"],"advice":"投資家へのワンポイントアドバイス"}`,
          }],
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        console.error('Claude API error:', response.status, err);
        throw new Error(`Claude API returned ${response.status}`);
      }

      const result = await response.json();
      const text = result.content[0].text;

      // JSONブロックが```json ... ```で囲まれている場合にも対応
      const jsonText = text.replace(/```json\n?/g, '').replace(/```/g, '').trim();
      const analysis = JSON.parse(jsonText);

      return { analysis };

    } catch (error) {
      console.error('analyzeNews error:', error);
      throw new functions.https.HttpsError('internal', '分析に失敗しました');
    }
  });
