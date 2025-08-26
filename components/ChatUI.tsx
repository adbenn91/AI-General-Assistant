'use client';
setLoading(true);
const userMsg = { role: 'user', content: question };
setMessages(prev => [...prev, userMsg]);


try {
const res = await fetch('/api/chat', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ model, messages: [userMsg] })
});
const data = await res.json();
const ai = data?.choices?.[0]?.message?.content || data?.error || 'No reply';
setMessages(prev => [...prev, { role: 'assistant', content: String(ai) }]);
} catch (err: any) {
setMessages(prev => [...prev, { role: 'assistant', content: 'Error: ' + err.message }]);
} finally {
setLoading(false);
}
}


return (
<div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow">
<h2 className="text-2xl font-semibold mb-4">AI Travel Planner — Chat</h2>


<label className="block text-sm font-medium">Model</label>
<select
value={model}
onChange={(e) => setModel(e.target.value)}
className="w-full p-2 border rounded mb-4"
>
<option value="mistralai/mistral-7b-instruct:default">Mistral 7B (free)</option>
<!-- If you add paid models, ensure you have budget/permissions -->
</select>


<label className="block text-sm font-medium">Ask something</label>
<textarea
value={question}
onChange={(e) => setQuestion(e.target.value)}
rows={4}
className="w-full p-3 border rounded mb-3"
/>


<div className="flex gap-2">
<button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>
{loading ? 'Thinking...' : 'Send'}
</button>
</div>


<div className="mt-6 space-y-4">
{messages.map((m, i) => (
<div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
<div className={`inline-block p-3 rounded-lg ${m.role === 'user' ? 'bg-blue-50' : 'bg-gray-50'}`}>
<div className="text-sm text-gray-800 whitespace-pre-wrap">{m.content}</div>
</div>
</div>
))}
</div>
</div>
);
}