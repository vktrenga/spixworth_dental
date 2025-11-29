import React, { useState } from "react";

const ContactForm: React.FC = () => {
	const [form, setForm] = useState({ name: "", email: "", message: "" });
	const [submitted, setSubmitted] = useState(false);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setSubmitted(true);
		// Here you would handle sending the form data to your backend or email service
	};

	if (submitted) {
		return <div className="p-4 bg-green-100 rounded">Thank you for contacting us! We'll get back to you soon.</div>;
	}

	return (
		<form className="space-y-4" onSubmit={handleSubmit}>
			<input
				type="text"
				name="name"
				placeholder="Your Name"
				className="w-full border rounded px-3 py-2"
				value={form.name}
				onChange={handleChange}
				required
			/>
			<input
				type="email"
				name="email"
				placeholder="Email"
				className="w-full border rounded px-3 py-2"
				value={form.email}
				onChange={handleChange}
				required
			/>
			<textarea
				name="message"
				placeholder="Your Message"
				className="w-full border rounded px-3 py-2"
				rows={4}
				value={form.message}
				onChange={handleChange}
				required
			/>
			<button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Send Message</button>
		</form>
	);
};

export default ContactForm;
