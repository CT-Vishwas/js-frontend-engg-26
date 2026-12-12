const BASE_URL = (import.meta.env.VITE_API_BASE_URL||'http://localhost:5000').replace(
    /\/$/, ''
);

export async function request(endpoint, {method = 'GET', params, body, signal} ={}) {
    const url = new URL(`${BASE_URL}${endpoint}`);
    console.log(url);
    

    if(params){
        Object.entries(params).forEach(([key, value])=>{
            if(value!=undefined && value !== null && value !== ''){
                url.searchParams.set(key, String(value))
            }
        });
    }

    const response = await fetch(url.toString(), {
        method,
        headers: body ? {'Content-Type': 'application/json'} : undefined,
        body: body ? JSON.stringify(body) : undefined,
        signal
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
        throw new Error(data?.message || `Request failed with status ${response.status}`);
    }

    return data;
}