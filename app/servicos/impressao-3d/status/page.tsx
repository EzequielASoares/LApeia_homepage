"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Search } from "lucide-react";
import { findLocalPrintRequest, type LocalPrintRequest } from "@/lib/print-requests";

export default function StatusImpressao3DPage() {
  const searchParams = useSearchParams();
  const [id, setId] = useState(searchParams.get("id") ?? "");
  const [request, setRequest] = useState<LocalPrintRequest | null>(null);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setRequest(null);

    try {
      const foundRequest = findLocalPrintRequest(id);
      if (!foundRequest) {
        setMessage("Não encontramos esse ID neste navegador. Confira o código e tente novamente.");
        return;
      }

      setRequest(foundRequest);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível consultar o status. Tente novamente.",
      );
    }
  }

  return (
    <main className="print-page">
      <header className="print-header">
        <Link className="print-wordmark" href="/" aria-label="LaPEIA, página inicial">
          <span className="print-brand-mark" aria-hidden="true">✳</span>
          <span>LaPEIA<small>ECT · UFRN</small></span>
        </Link>
        <nav className="print-nav" aria-label="Navegação da página">
          <Link href="/servicos/impressao-3d">Nova solicitação</Link>
          <Link href="/#iniciativas">Iniciativas</Link>
          <Link className="print-nav-cta" href="/servicos/impressao-3d">
            Impressão 3D <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </nav>
      </header>

      <section className="print-intro print-status-intro">
        <Link className="print-back" href="/servicos/impressao-3d">
          <ArrowLeft aria-hidden="true" size={15} /> Nova solicitação
        </Link>
        <div className="print-intro-content">
          <p className="print-eyebrow"><span /> 04 — SERVIÇOS DO LAB</p>
          <div className="print-title-row">
            <div>
              <h1>Acompanhe <em>seu projeto.</em></h1>
              <p className="print-lead">
                Informe o ID recebido após solicitar uma impressão 3D para consultar
                o status.
              </p>
            </div>
          </div>
        </div>
        <div className="print-steps" aria-label="Etapas da solicitação">
          <span><b>01</b> Solicitação</span>
          <i />
          <span><b>02</b> ID do projeto</span>
          <i />
          <span><b>03</b> Status</span>
        </div>
      </section>

      <section className="print-content print-status-content">
        <div className="print-form print-status-form">
          <div className="print-form-heading">
            <div>
              <p className="print-section-label">( CONSULTA DE PROJETO )</p>
              <h2>Consultar status</h2>
            </div>
            <span className="print-preview-badge">PRÉVIA LOCAL</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="print-status-label" htmlFor="print-request-id">
              ID da solicitação
              <input
                id="print-request-id"
                name="requestId"
                value={id}
                onChange={(event) => {
                  setId(event.target.value);
                  setMessage("");
                  setRequest(null);
                }}
                placeholder="3D-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                autoComplete="off"
                required
              />
            </label>
            <button type="submit" className="print-submit">
              <Search size={16} aria-hidden="true" />
              Consultar status
            </button>
          </form>

          {message && <p className="print-notice" role="alert">{message}</p>}

          {request && (
            <section className="print-status-result" aria-live="polite">
              <div className="print-status-result-heading">
                <CheckCircle2 size={21} aria-hidden="true" />
                <div>
                  <span>Status da solicitação</span>
                  <strong>{request.status}</strong>
                </div>
              </div>
              <dl>
                <div>
                  <dt>ID</dt>
                  <dd>{request.id}</dd>
                </div>
                <div>
                  <dt>Data da solicitação</dt>
                  <dd>{new Date(request.submittedAt).toLocaleString("pt-BR")}</dd>
                </div>
              </dl>
            </section>
          )}

          <p className="print-local-note print-status-disclaimer">
            Esta prévia salva somente o ID e o status neste navegador. A consulta
            de solicitações reais depende da integração com o backend.
          </p>
          <Link className="print-status-back-link" href="/servicos/impressao-3d">
            Fazer uma nova solicitação <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <aside className="print-aside">
          <p className="print-section-label">( COMO FUNCIONA )</p>
          <h2>Um ID.<br />Seu projeto.</h2>
          <p>
            Ao enviar uma solicitação, um código único é gerado. Guarde esse ID
            para consultar o andamento do pedido.
          </p>
          <div className="print-aside-rule" />
          <div className="print-aside-note">
            <span>01</span>
            <p><strong>Já concluiu o formulário?</strong> Use o código gerado nesta prévia.</p>
          </div>
          <div className="print-aside-note">
            <span>02</span>
            <p><strong>Não tem um ID?</strong> Comece uma nova solicitação de impressão.</p>
          </div>
          <span className="print-aside-orbit" aria-hidden="true">✳</span>
        </aside>
      </section>

      <footer className="print-footer">
        <Link className="print-wordmark" href="/" aria-label="LaPEIA, página inicial">
          <span className="print-brand-mark" aria-hidden="true">✳</span>
          <span>LaPEIA<small>ECT · UFRN</small></span>
        </Link>
        <span>Laboratório de Pesquisa, Extensão e Inovação em Astronomia</span>
        <Link href="/servicos/impressao-3d">Nova solicitação <ArrowUpRight size={14} /></Link>
      </footer>
    </main>
  );
}
