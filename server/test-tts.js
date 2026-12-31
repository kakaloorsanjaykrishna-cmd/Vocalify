
import fs from "node:fs";

async function testTTS() {
  try {
    const response = await fetch("http://localhost:5000/api/tts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: "Hello! Welcome to Vocalify. This is my first generated audio.",
        language: "en-US",
        voice: "en-US-AvaNeural",
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Request failed (${response.status}): ${errorText}`);
    }

    const audioBuffer = Buffer.from(await response.arrayBuffer());

    fs.writeFileSync("vocalify-test.mp3", audioBuffer);

    console.log("Audio generated successfully!");
    console.log("Saved as: vocalify-test.mp3");
    console.log("File size:", audioBuffer.length, "bytes");
  } catch (error) {
    console.error("TTS test failed:", error.message);
  }
}

testTTS();
