"use client";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

type FormData = { name: string; email: string; message: string };

export default function ContactForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const onSubmit = (data: FormData) => {
    alert("Form submitted! Thank you.");
    reset();
  };

  return (
    <section id="contact" className="py-24 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-2xl mx-auto glass p-10 flex flex-col gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <input {...register("name")} placeholder="Name" className="p-3 rounded-lg bg-black/30 text-white" required />
        <input {...register("email")} placeholder="Email" className="p-3 rounded-lg bg-black/30 text-white" required />
        <textarea {...register("message")} placeholder="Message" className="p-3 rounded-lg bg-black/30 text-white" required />
        <button type="submit" className="btn btn-primary">Send Message</button>
      </motion.form>
    </section>
  );
}
