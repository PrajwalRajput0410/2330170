const fs=require("fs")
require("dotenv").config()
const path=require("path")
const filepath = './notifation_system_design.md'

const URL = "C:\Users\cgc university\test\notifation_system_design.md";

export async function logEvent(stack,
        level,package,message) {
  try {
    const token =process.env.token

    const response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        stack,
        level,
        package,
        message
      }),
    });

    if (!response.ok) {
      throw new Error(`Logging failed: ${response.status}`);
    }

    return await response.json();
  } catch (err) {
    console.error("Log error:", err);
  }
  
}
logEvent("null","null","null")