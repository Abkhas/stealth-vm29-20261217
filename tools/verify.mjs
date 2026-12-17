// Measured claims for the sheet: campaign sums + bot result.
import { campaignTotals } from '../game/campaign-quays.js';
import { botVerifyAll } from '../game/bot-verifies-every-level.js';
const tot = campaignTotals();
const bot = botVerifyAll();
console.log(JSON.stringify({ ...tot, bot }, null, 2));
if (bot.unseen !== bot.total) process.exit(1);
