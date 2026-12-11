export const WHATSAPP_NUMBER = "2349075025164";
export const EMAIL = "olamoyegunabdulsalam59@gmail.com";

export const whatsappLink = (text = "Hi Abdulsalam, I have a project I'd like to talk to you about.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
