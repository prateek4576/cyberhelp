
import { auth } from "./firebase";

async function postRequest(url, body) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please sign in with Google to continue.");
  }

  const idToken = await user.getIdToken();

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`
    },
    body: JSON.stringify(body)
  });

  const data = await response.json();

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Your login session is invalid. Please sign in again.");
    }

    throw new Error(data.error || "Request failed");
  }

  return data;
}

export async function sendMessage(message, history, language) {
  return postRequest("/api/chat", {
    message,
    history,
    language
  });
}

export async function generateComplaint(history, language) {
  return postRequest("/api/complaints/generate", {
    history,
    language
  });
}
