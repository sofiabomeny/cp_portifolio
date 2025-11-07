import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Nome: ${form.name}\nEmail: ${form.email}\nMensagem: ${form.message}`);
  };

  return (
    <section className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Contato</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Nome"
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="p-2 rounded border border-gray-300"
        />
        <input
          type="email"
          placeholder="E-mail"
          required
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="p-2 rounded border border-gray-300"
        />
        <textarea
          placeholder="Mensagem"
          required
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="p-2 rounded border border-gray-300"
        />
        <button
          type="submit"
          className="bg-rose-300 hover:bg-rose-400 text-gray-800 font-semibold p-2 rounded transition"
        >
          Enviar
        </button>
      </form>
    </section>
  );
}
export default Contact;
