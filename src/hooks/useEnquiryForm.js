import { useState } from "react";

// Replace with your own endpoint from formspree.io (Form > Integration)
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xgaapzvj";

/**
 * Shared state + Formspree submission for the project-enquiry form.
 * Used by both the ContactModal and the /contact page so there is one
 * endpoint and one submit implementation.
 */
export function useEnquiryForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [need, setNeed] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const canSend = name.trim() && contact.trim() && need.trim();
  const sending = status === "sending";

  const resetStatus = () => setStatus("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSend || sending) return;

    setStatus("sending");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: contact.trim(),
          message: need.trim(),
          _subject: `Project enquiry from ${name.trim()}`,
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setName("");
      setContact("");
      setNeed("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return {
    name,
    setName,
    contact,
    setContact,
    need,
    setNeed,
    status,
    canSend,
    sending,
    resetStatus,
    handleSubmit,
  };
}
