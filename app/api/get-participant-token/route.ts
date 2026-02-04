import { AccessToken } from 'livekit-server-sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const room = req.nextUrl.searchParams.get('room');
  const username = req.nextUrl.searchParams.get('username');

  if (!room || !username) return NextResponse.json({ error: 'Thiếu info' }, { status: 400 });

  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;

  if (!apiKey || !apiSecret) return NextResponse.json({ error: 'Lỗi Config' }, { status: 500 });

  const at = new AccessToken(apiKey, apiSecret, { identity: username });

  at.addGrant({ 
    roomJoin: true, 
    room: room,
    canPublish: true,   
    canSubscribe: true, 
    canChat: true,      // Phải có dòng này mới chat được
  });

  return NextResponse.json({ token: await at.toJwt() });
}