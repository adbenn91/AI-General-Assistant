import { NextResponse } from 'next/server';


export async function POST(req: Request) {
try {
const body = await req.json();
const { model, messages } = body;


const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
if (!OPENROUTER_API_KEY) {
return NextResponse.json({ error: 'Missing OPENROUTER_API_KEY in env' }, { status: 500 });
}


const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'Authorization': `Bearer ${OPENROUTER_API_KEY}`
},
body: JSON.stringify({ model, messages })
});


const data = await resp.json();
return NextResponse.json(data);
} catch (err: any) {
return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
}
}