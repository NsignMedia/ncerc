import { connectDB, disconnectDB } from '../config/db';
import { env } from '../config/env';
import { otpEmail, sendMail, verifyMail } from '../config/mail';
import { User } from '../modules/users/user.model';

/** Usage: npx tsx src/scripts/testOtp.ts someone@example.com */
const run = async () => {
    const to = process.argv[2]?.trim().toLowerCase();
    if (!to) throw new Error('Give an email address after the file name');

    console.log('1) Sender:', env.MAIL_FROM);
    await verifyMail();

    console.log('2) Sending a test OTP email (123456)...');
    await sendMail({ to, ...otpEmail('Test User', '123456', 'password_reset') });

    console.log('3) Waiting 15 seconds, then asking Mailjet what happened...');
    await new Promise((r) => setTimeout(r, 15_000));
    const auth = Buffer.from(`${env.MAIL_API_KEY?.trim()}:${env.SECRET_MAIL_KEY?.trim()}`).toString('base64');
    const res = await fetch(
        `https://api.mailjet.com/v3/REST/message?ContactAlt=${encodeURIComponent(to)}&ShowSubject=true&Sort=ArrivedAt+DESC&Limit=3`,
        { headers: { Authorization: `Basic ${auth}` } },
    );
    const data = (await res.json()) as { Data?: { Status: string; Subject: string; ArrivedAt: string }[] };
    if (!data.Data?.length) console.log(`   No record yet (HTTP ${res.status})`);
    for (const m of data.Data ?? []) console.log(`   ${m.ArrivedAt}  status=${m.Status}  ${m.Subject}`);

    console.log('4) Checking the account for forgot-password...');
    await connectDB();
    const user = await User.findOne({ email: to });
    console.log(user ? `   Found, status: ${user.status}` : '   No user with this email: forgot-password sends nothing');
    await disconnectDB();
};

run().catch((err) => {
    console.error('❌', (err as Error).message);
    process.exit(1);
});