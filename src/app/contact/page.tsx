"use client";
import ContactForm from "../../components/ContactForm";
// Ensure the file exists at the specified path, or update the path if necessary
import AppointmentDialog from "../../components/AppointmentDialog";
import { useState } from "react";

export default function ContactPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="mb-4">Have questions or want to book an appointment? Fill out the contact form below or schedule an appointment directly.</p>
      <ContactForm />
      
    </main>
  );
}
