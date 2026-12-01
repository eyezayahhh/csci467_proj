// -- make a simple /api GET request with specified options
export async function request(url, options) {
    const res = await fetch(url, options);
    
    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed (${res.status})`);
    }
    
    return res.json();
}

export async function post(url, content) {
    return request(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
    });
}

export async function del(url) {
    return request(url, { method: 'DELETE', })
}