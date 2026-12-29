import emailjs from "@emailjs/browser";

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

// Sends the contact form with EmailJS. The keys are in .env.local (see README).
export async function sendEmail(data: ContactMessage) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("The EmailJS keys are missing");
  }

  await emailjs.send(serviceId, templateId, data, publicKey);
}
