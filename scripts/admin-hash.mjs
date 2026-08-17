import bcrypt from 'bcryptjs';
const password = process.argv.slice(2).join(' ');
if (!password || password.length < 12) { console.error('Provide a private password of at least 12 characters.'); process.exit(1); }
const hash = await bcrypt.hash(password, 12);
console.log(`ADMIN_PASSWORD_HASH_B64=${Buffer.from(hash, 'utf8').toString('base64')}`);
