import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(request) {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return NextResponse.json({ error: 'Missing webhook secret' }, { status: 500 });
  }

  const payload = await request.text();
  const headerPayload = await headers();

  const svixId = headerPayload.get('svix-id');
  const svixTimestamp = headerPayload.get('svix-timestamp');
  const svixSignature = headerPayload.get('svix-signature');

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: 'Missing svix headers' }, { status: 400 });
  }

  const wh = new Webhook(webhookSecret);
  let event;

  try {
    event = wh.verify(payload, {
      'svix-id': svixId,
      'svix-timestamp': svixTimestamp,
      'svix-signature': svixSignature,
    });
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

if (event.type === 'user.created' || event.type === 'user.updated') {
  const { id, first_name, last_name, email_addresses } = event.data;
  const primaryEmail = email_addresses?.[0]?.email_address ?? null;

try {
      // CHANGED — check existence first instead of relying on ON CONFLICT,
      // so the customers.id sequence is only advanced on a genuine new row
      const [existing] = await sql`
        SELECT customer_id FROM customers WHERE clerk_id = ${id}
      `;

      if (existing) {
        await sql`
          UPDATE customers
          SET first_name = ${first_name},
              last_name = ${last_name},
              email = ${primaryEmail}
          WHERE clerk_id = ${id}
        `;
        console.log("✅ User updated successfully");
      } else {
        await sql`
          INSERT INTO customers (clerk_id, first_name, last_name, email)
          VALUES (${id}, ${first_name}, ${last_name}, ${primaryEmail})
        `;
        console.log("✅ User inserted successfully");
      }
  } catch (dbError) {
    console.error('DB upsert failed:', dbError);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

  return NextResponse.json({ received: true });
}