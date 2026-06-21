/**
 * CashLens Transaction SMS Parser
 * Parses financial transaction SMS alerts from banks and UPI apps.
 * Uses Groq AI (llama-3.3-70b-versatile) for primary parsing,
 * with a regex fallback for offline/fast processing.
 */

// ─── Regex Fallback Parser ──────────────────────────────────────────────────

const MERCHANT_CLEANUPS = [
  ['ZOMATO', 'Zomato'], ['SWIGGY', 'Swiggy'], ['AMAZON', 'Amazon'],
  ['FLIPKART', 'Flipkart'], ['UBER', 'Uber'], ['OLA', 'Ola'],
  ['NETFLIX', 'Netflix'], ['SPOTIFY', 'Spotify'], ['AIRTEL', 'Airtel'],
  ['JIO', 'Jio'], ['ZARA', 'Zara'], ['STARBUCKS', 'Starbucks'],
  ['CRED', 'CRED'], ['PAYTM', 'Paytm'], ['PHONEPE', 'PhonePe'],
  ['GOOGLE PAY', 'Google Pay'], ['BLINKIT', 'Blinkit'], ['ZEPTO', 'Zepto'],
  ['DUNZO', 'Dunzo'], ['MYNTRA', 'Myntra'], ['NYKAA', 'Nykaa'],
  ['RAPIDO', 'Rapido'], ['IRCTC', 'IRCTC'], ['MCD', 'McDonald\'s'],
];

const cleanMerchant = (raw) => {
  if (!raw) return 'Merchant';
  let m = raw.trim()
    .replace(/\s+(via|using|to|at|on|for|from)\s+/i, ' ')
    .replace(/\b(bank|card|acct|acc|ref|upi|val|limit|avl|bal|inr|rs|dr|cr|ending|pvt|ltd)\b/gi, '')
    .replace(/[^a-zA-Z0-9\s\.\-\&]/g, '')
    .trim()
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
    .trim();

  for (const [pattern, label] of MERCHANT_CLEANUPS) {
    if (m.toUpperCase().includes(pattern)) return label;
  }
  return m.length >= 2 ? m : 'Merchant';
};

const categorize = (merchant) => {
  const m = merchant.toLowerCase();
  if (/zomato|swiggy|food|restaurant|starbucks|cafe|mcd|kfc|pizza|eats|blinkit|zepto/.test(m)) return 'Food';
  if (/uber|ola|rapido|fuel|petrol|metro|irctc|railway|cab|taxi|rapido|bus/.test(m)) return 'Travel';
  if (/amazon|flipkart|zara|myntra|nykaa|shopping|mall|ajio/.test(m)) return 'Shopping';
  if (/netflix|spotify|hotstar|prime|theatre|cinema|bookmyshow|disney/.test(m)) return 'Entertainment';
  if (/airtel|jio|electricity|broadband|bill|recharge|power|water/.test(m)) return 'Bills';
  if (/salary|dividend|refund|cashback|interest|payroll|credit/.test(m)) return 'Income';
  if (/zerodha|groww|mutual|fund|invest|sip|stock/.test(m)) return 'Investments';
  return 'Groceries';
};

export const parseSMSLocal = (smsText) => {
  const sms = smsText.trim();

  // Amount extraction
  let amount = 0;
  const amtMatch = sms.match(/(?:Rs\.?|INR|₹)\s*([\d,]+(?:\.\d{1,2})?)/i)
    || sms.match(/([\d,]+\.\d{2})/);
  if (amtMatch) amount = parseFloat(amtMatch[1].replace(/,/g, ''));

  // Debit / Credit
  const isDebit = !sms.match(/credited|received|added|deposited|refunded|cashback/i);

  // Source
  let source = 'Bank';
  if (sms.match(/upi|vpa|gpay|phonepe|paytm/i)) source = 'UPI';
  else if (sms.match(/card|ending|credit card|cc |dc /i)) source = 'Card';

  // Merchant
  let merchant = '';
  const patterns = [
    /at\s+([A-Za-z0-9\s\.\&\-]+?)\s+(?:on|using|via|date|ref|bal)/i,
    /to\s+([A-Za-z0-9\s\.\&\-]+?)\s+(?:via|on|from|bal|ref)/i,
    /info:\s*UPI-([A-Za-z0-9\s\.\&\-]+?)-/i,
    /paid\s+(?:to\s+)?([A-Za-z0-9\s\.\&\-]+?)\s+(?:via|on|bal)/i,
    /from\s+([A-Za-z0-9\s\.\&\-]+?)\s+(?:on|bal)/i,
  ];
  for (const p of patterns) {
    const m = sms.match(p);
    if (m?.[1]) { merchant = cleanMerchant(m[1]); break; }
  }
  if (!merchant) merchant = isDebit ? 'Merchant' : 'Salary / Refund';

  const category = categorize(merchant);

  return {
    id: 'tx_' + Math.random().toString(36).slice(2, 11),
    amount,
    isDebit,
    merchant,
    category,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    date: new Date().toISOString().split('T')[0],
    source,
    rawText: smsText,
    parsedBy: 'regex',
  };
};

// ─── Groq AI Parser ──────────────────────────────────────────────────────────

export const parseSMSGroq = async (smsText, groqApiKey) => {
  if (!groqApiKey) return parseSMSLocal(smsText);

  try {
    const { default: Groq } = await import('groq-sdk');
    const groq = new Groq({ apiKey: groqApiKey, dangerouslyAllowBrowser: true });

    const chat = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `You are a financial SMS parser. Given a bank/UPI/card SMS alert, extract:
- amount: number (no currency symbols)
- isDebit: boolean (true = money left account, false = money arrived)
- merchant: clean merchant/payee name (e.g. "Zomato", "Amazon", "Salary Credit")
- source: one of "UPI", "Card", "Bank"
- category: one of "Food", "Travel", "Shopping", "Entertainment", "Bills", "Groceries", "Investments", "Income"
Respond ONLY with a JSON object containing these 5 fields.`
        },
        { role: 'user', content: `Parse this SMS: "${smsText}"` }
      ],
    });

    const result = JSON.parse(chat.choices[0].message.content);

    return {
      id: 'tx_' + Math.random().toString(36).slice(2, 11),
      amount: parseFloat(result.amount) || 0,
      isDebit: result.isDebit !== false,
      merchant: result.merchant || 'Merchant',
      category: result.category || 'Groceries',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0],
      source: result.source || 'Bank',
      rawText: smsText,
      parsedBy: 'groq',
    };
  } catch (err) {
    console.warn('[CashLens] Groq parse failed, falling back to regex:', err.message);
    return parseSMSLocal(smsText);
  }
};
