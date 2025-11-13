import { Auth } from "aws-amplify";

const BASE_URL = process.env.REACT_APP_API_URL;

export async function apiRequest(method, path, body = null) {
  try {
    const token = (await Auth.currentSession()).getIdToken().getJwtToken();
    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: body ? JSON.stringify(body) : undefined
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`API Error ${res.status}: ${text}`);
    }

    return await res.json();
  } catch (err) {
    console.error("API request failed:", err);
    throw err;
  }
}
