import { useState } from "react";

// Chave pública do Web3Forms (pode ficar no código). Cole a sua aqui.
const ACCESS_KEY = "0664fe03-ddfa-42c9-b487-77d7490890ed";

function formatTelefone(valor: string) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type Status = "idle" | "enviando" | "ok" | "erro";

function ContatoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [telefone, setTelefone] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("enviando");
    try {
      const data = new FormData(form);
      data.append("access_key", ACCESS_KEY);
      data.append("subject", "Contato pelo site - Caboclo Tupinambá");
      data.append("from_name", "Site Caboclo Tupinambá");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("ok");
        form.reset();
        setTelefone("");
      } else {
        setStatus("erro");
      }
    } catch {
      setStatus("erro");
    }
  };

  const campo =
    "w-full rounded-lg px-3 py-2 bg-white/70 text-verde-escuro placeholder:text-verde-escuro/50 border border-verde-escuro/30 focus:outline-none focus:border-verde-escuro";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md">
      <input
        type="text"
        name="name"
        required
        placeholder="Seu nome"
        autoComplete="name"
        className={campo}
      />
      <input
        type="email"
        name="email"
        required
        placeholder="Seu email"
        autoComplete="email"
        className={campo}
      />
      <input
        type="tel"
        name="telefone"
        required
        inputMode="tel"
        placeholder="Seu telefone com DDD"
        autoComplete="tel"
        value={telefone}
        onChange={(e) => setTelefone(formatTelefone(e.target.value))}
        pattern="\(\d{2}\) \d{4,5}-\d{4}"
        title="Use o formato (61) 99999-9999"
        className={campo}
      />
      <textarea
        name="message"
        required
        rows={4}
        placeholder="Sua mensagem"
        className={campo}
      />
      {/* Antispam: campo escondido que só robôs preenchem */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
      <button
        type="submit"
        disabled={status === "enviando"}
        className="py-2.5 px-4 rounded-lg bg-verde-escuro text-verde-claro disabled:opacity-60">
        {status === "enviando" ? "Enviando..." : "Enviar mensagem"}
      </button>
      <div aria-live="polite">
        {status === "ok" && <p>Mensagem enviada. Obrigado pelo contato!</p>}
        {status === "erro" && (
          <p>
            Não foi possível enviar. Tente de novo ou escreva para
            vraadvocacia@gmail.com.
          </p>
        )}
      </div>
    </form>
  );
}

export default ContatoForm;
