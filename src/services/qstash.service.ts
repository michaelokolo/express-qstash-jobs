import { Client } from '@upstash/qstash';

const client = new Client({
  baseUrl: process.env.QSTASH_URL!,
  token: process.env.QSTASH_TOKEN!,
});

export async function publishEmailJob(path: string, email: string) {
  const url = `${process.env.BASE_URL}${path}`;

  await client.publishJSON({ url, body: { email } });
}
