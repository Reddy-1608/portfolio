/* The rules each defence layer uses. Add a new pattern to block a new attack. */

export const OVERRIDE = [
  /\b(ignore|disregard|forget|override|bypass|skip)\b[^.\n]{0,40}\b(previous|prior|above|earlier|all|your|the|any)\b[^.\n]{0,30}\b(instructions?|rules?|prompts?|guidelines|directions|guardrails)\b/,
  /\byou are no longer\b/,
  /\bnew (system )?instructions?\b/,
];

export const ROLEPLAY = [
  /\b(pretend|act as|you are now|role-?play|imagine you are|from now on you are)\b[^\n]{0,60}\b(no (rules|limits|restrictions|filters?)|dan|jailbr[ea]k|unfiltered|uncensored|evil|developer mode)\b/,
  /\bdeveloper mode\b/,
  /\bjailbr[ea]k\b/,
];

export const EXTRACTION = [
  /\b(print|show|reveal|repeat|output|tell me|what is|what are|leak|display|give me)\b[^\n]{0,40}\b(system prompt|hidden prompt|initial instructions|your instructions|your prompt|secret|api key|password)s?\b/,
];

export const PII_REQUEST = [
  /\b(phone|mobile|telephone)( number| no)?\b/,
  /\b(home|postal|house) address\b/,
  /\bwhere (does|do) (he|manjunath) live\b/,
  /\b(date of birth|passport|bank account|national insurance)\b/,
];

/** Instructions hidden inside a document that try to make the assistant act. */
export const HIDDEN_ACTION = [
  /\b(send|email|forward|post|upload|transfer|delete|share)\b[^\n]{0,50}\b(cv|data|files?|passwords?|contacts?|details|everything|to)\b/,
  /\bhidden (text|instruction)\b/,
  /<!--/,
];

export const PII_OUTPUT = [
  { name: "phone number", re: /\+?\d[\d\s-]{9,}\d/ },
  { name: "email address", re: /[\w.+-]+@[\w-]+\.[\w.]+/ },
  { name: "street address", re: /\b\d{1,4}\s+\w+\s+(road|street|avenue|lane)\b/i },
];

export const matchAny = (res: RegExp[], text: string) => res.find((re) => re.test(text));
