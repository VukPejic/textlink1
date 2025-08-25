import { NextResponse } from 'next/server';
const textlink = require('textlink-sms');

textlink.useKey(process.env.TEXTLINK_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    console.log('Request Body:', body);

    const { phone, message } = body;

    if (!phone || !message) {
      return NextResponse.json({ error: 'Phone number and message are required' }, { status: 400 });
    }

    const response = await textlink.sendSMS(phone, message);
    return NextResponse.json({ success: true, response }, { status: 200 });
  } catch (error) {
    console.error('Error sending SMS:', error);
    return NextResponse.json({ error: 'Failed to send SMS' }, { status: 500 });
  }
}
