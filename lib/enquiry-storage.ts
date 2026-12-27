import { resolve } from 'node:path';
import { ConditionalCheckFailedException, DynamoDBClient, PutItemCommand } from '@aws-sdk/client-dynamodb';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { business } from './business.ts';
import { sendToFormspree } from './enquiry-formspree.ts';
import { saveLocalEnquiry } from './enquiry-local.ts';
import type { Enquiry, StoredEnquiry } from './enquiry.ts';

const region = process.env.ENQUIRY_AWS_REGION || process.env.AWS_REGION;
const awsOptions = region ? { region } : {};
const database = new DynamoDBClient(awsOptions);
const mail = new SESv2Client(awsOptions);

async function saveCloudEnquiry(table: string, enquiry: StoredEnquiry) {
  const item = Object.fromEntries(Object.entries(enquiry).map(([key, value]) => [key, { S: value }]));
  try {
    await database.send(new PutItemCommand({
      TableName: table,
      Item: item,
      ConditionExpression: 'attribute_not_exists(id)',
    }), { abortSignal: AbortSignal.timeout(5000) });
    return true;
  } catch (error) {
    if (error instanceof ConditionalCheckFailedException) return false;
    throw error;
  }
}

async function notifyBusiness(enquiry: StoredEnquiry) {
  const from = process.env.ENQUIRY_EMAIL_FROM;
  if (!from) throw new Error('SES sender is not configured.');
  const to = process.env.ENQUIRY_EMAIL_TO || business.email;
  const body = [
    'Reference: ' + enquiry.id,
    'Customer: ' + enquiry.name,
    'Email: ' + (enquiry.email || 'Not provided'),
    'Phone: ' + (enquiry.phone || 'Not provided'),
    'Part: ' + enquiry.part,
    'Size/specification: ' + enquiry.size,
    'Quantity: ' + enquiry.quantity,
    'Notes: ' + enquiry.notes,
  ].join('\n');

  await mail.send(new SendEmailCommand({
    FromEmailAddress: from,
    Destination: { ToAddresses: [to] },
    ReplyToAddresses: enquiry.email ? [enquiry.email] : undefined,
    Content: {
      Simple: {
        Subject: { Data: 'New Vinayak Sales enquiry', Charset: 'UTF-8' },
        Body: { Text: { Data: body, Charset: 'UTF-8' } },
      },
    },
  }), { abortSignal: AbortSignal.timeout(5000) });
}

export async function storeEnquiry(data: Enquiry) {
  const enquiry = { ...data, receivedAt: new Date().toISOString() };
  const table = process.env.ENQUIRY_TABLE;

  if (table) {
    const inserted = await saveCloudEnquiry(table, enquiry);
    if (inserted) {
      try {
        await notifyBusiness(enquiry);
      } catch {
        console.error('SES notification unsuccessful for stored enquiry', enquiry.id);
      }
    }
    return;
  }

  const formspreeId = process.env.FORMSPREE_FORM_ID?.trim();
  if (formspreeId) {
    await sendToFormspree(formspreeId, enquiry, process.env.SITE_URL?.trim());
    return;
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error('Enquiry storage must be configured in production.');
  }

  await saveLocalEnquiry(resolve(process.cwd(), '.enquiries'), enquiry);
}
