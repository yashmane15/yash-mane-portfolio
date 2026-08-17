import 'dotenv/config';
import bcrypt from 'bcryptjs';
import readline from 'node:readline';
const decoded = Buffer.from(process.env.ADMIN_PASSWORD_HASH_B64 || '', 'base64').toString('utf8');
if (!/^\$2[aby]\$\d{2}\$/.test(decoded) || decoded.length !== 60) { console.error('ADMIN_PASSWORD_HASH_B64 is invalid. Run npm run admin:hash first.'); process.exit(1); }
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
process.stdout.write('Password: ');
process.stdin.setRawMode?.(true);
let password = '';
process.stdin.on('data', async (chunk) => {
  const value = chunk.toString();
  if (value === '\r' || value === '\n') { process.stdin.setRawMode?.(false); rl.close(); process.stdout.write('\n'); console.log(`PASSWORD MATCH: ${await bcrypt.compare(password, decoded)}`); }
  else if (value === '\u0003') process.exit(130);
  else if (value === '\u007f') password = password.slice(0, -1);
  else password += value;
});
