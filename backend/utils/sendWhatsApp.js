export const sendWhatsApp = async ({ phone, message }) => {
  try {
    const url = "https://app.wireweb.co.in/api/v1/messages"; 
    const apiKey = process.env.WHATSAPP_API_KEY;
    const sessionId = process.env.WHATSAPP_SESSION_ID;

    // Standardize phone number format for international delivery (e.g. 03001234567 -> 923001234567)
    let formattedPhone = phone;
    if (phone.startsWith("0") && phone.length === 11) {
      formattedPhone = "92" + phone.substring(1);
    } else if (!phone.startsWith("+") && !phone.startsWith("92")) {
      formattedPhone = "92" + phone;
    }

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        sessionId: sessionId,
        to: formattedPhone,
        text: message
      })
    });

    if (!response.ok) {
      console.error(`WhatsApp API Error: ${response.status} ${response.statusText}`);
      // If we can get a JSON response from the error, print it
      const errorData = await response.json().catch(() => null);
      if (errorData) console.error("WhatsApp API Error Details:", errorData);
    } else {
      console.log(`WhatsApp message successfully sent to ${formattedPhone}`);
    }
  } catch (error) {
    console.error("Failed to send WhatsApp message:", error);
  }
};
