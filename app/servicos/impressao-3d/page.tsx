"use client";

/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-location-assign-relative-destination -- Static GitHub Pages requires full document navigation. */

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  FileBox,
  FlaskConical,
  Minus,
  Plus,
  Printer,
  Upload,
  UserRound,
} from "lucide-react";
import { createLocalPrintRequest } from "@/lib/print-requests";

const technologies = [
  { id: "fdm", name: "Filamento (FDM)", detail: "Impressora Creality K1C" },
  { id: "unsure", name: "A definir", detail: "Preciso de orientação" },
];

const profiles = [
  {
    id: "ufrn",
    name: "Laboratórios UFRN",
    detail: "Projetos em desenvolvimento em laboratórios ou iniciativas da UFRN.",
    icon: FlaskConical,
  },
  {
    id: "personal",
    name: "Projeto pessoal",
    detail: "Projetos pessoais, sem vínculo com empresas ou laboratórios.",
    icon: UserRound,
  },
  {
    id: "company",
    name: "Empresa",
    detail: "Projetos solicitados por qualquer empresa.",
    icon: Building2,
  },
];

const profileFields: Record<
  string,
  {
    label: string;
    name: string;
    type: "text" | "email";
    optional?: boolean;
    placeholder?: string;
    inputMode?: "numeric";
  }[]
> = {
  ufrn: [
    { label: "Nome do solicitante", name: "requesterName", type: "text" },
    { label: "E-mail do solicitante", name: "requesterEmail", type: "email" },
    { label: "Telefone", name: "requesterPhone", type: "text", optional: true },
    { label: "Nome do projeto", name: "projectName", type: "text", optional: true },
    { label: "Laboratório ou Unidade", name: "laboratory", type: "text" },
  ],
  personal: [
    { label: "Nome", name: "requesterName", type: "text" },
    { label: "E-mail", name: "requesterEmail", type: "email" },
    {
      label: "CPF",
      name: "cpf",
      type: "text",
      placeholder: "000.000.000-00",
      inputMode: "numeric",
    },
    { label: "Telefone", name: "requesterPhone", type: "text", optional: true },
  ],
  company: [
    { label: "Nome do solicitante", name: "requesterName", type: "text" },
    { label: "E-mail do solicitante", name: "requesterEmail", type: "email" },
    { label: "Telefone", name: "requesterPhone", type: "text", optional: true },
    { label: "Nome do projeto", name: "projectName", type: "text", optional: true },
    { label: "Nome da empresa", name: "companyName", type: "text" },
    {
      label: "CNPJ",
      name: "cnpj",
      type: "text",
      placeholder: "00.000.000/0000-00",
      inputMode: "numeric",
    },
  ],
};

export default function Impressao3DPage() {
  const [technology, setTechnology] = useState("fdm");
  const [quantity, setQuantity] = useState(1);
  const [profile, setProfile] = useState("");
  const [isProfessor, setIsProfessor] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [notice, setNotice] = useState("");

  function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    setFiles(Array.from(event.target.files ?? []));
    setNotice("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const request = createLocalPrintRequest();
      const currentDirectory = window.location.pathname.replace(/\/?$/, "/");
      window.location.href = `${currentDirectory}status/?id=${encodeURIComponent(request.id)}`;
    } catch (error) {
      setNotice(
        error instanceof Error
          ? `Não foi possível gerar e salvar o ID neste navegador: ${error.message}`
          : "Não foi possível gerar e salvar o ID neste navegador. Verifique as configurações de armazenamento e tente novamente.",
      );
    }
  }

  return (
    <main className="print-page">
      <header className="print-header">
        <a className="print-wordmark" href="/" aria-label="LaPEIA, página inicial">
          <span className="print-brand-mark" aria-hidden="true">✳</span>
          <span>LaPEIA<small>ECT · UFRN</small></span>
        </a>
        <nav className="print-nav" aria-label="Navegação da página">
          <a href="/#iniciativas">Iniciativas</a>
          <a href="/servicos/impressao-3d/status/">Consultar status</a>
          <a className="print-nav-cta" href="/#iniciativas">
            Serviços do Lab <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </nav>
      </header>

      <section className="print-intro">
        <a className="print-back" href="/#iniciativas">
          <ArrowLeft aria-hidden="true" size={15} /> Voltar ao ecossistema
        </a>
        <div className="print-intro-content">
          <p className="print-eyebrow"><span /> 04 — SERVIÇOS DO LAB</p>
          <div className="print-title-row">
            <div>
              <h1>Impressão <em>3D.</em></h1>
              <p className="print-lead">
                Uma ideia, um modelo ou uma pergunta. Vamos começar a dar forma
                a ela.
              </p>
            </div>
            <div className="print-stamp" aria-hidden="true">
              <Printer size={25} strokeWidth={1.4} />
              <span>PROTOTIPAGEM<br />E FABRICAÇÃO</span>
            </div>
          </div>
        </div>
        <div className="print-steps" aria-label="Etapas da solicitação">
          <span><b>01</b> Projeto</span>
          <i />
          <span><b>02</b> Perfil</span>
          <i />
          <span><b>03</b> Atendimento</span>
        </div>
      </section>

      <section className="print-content">
        <form className="print-form" onSubmit={handleSubmit}>
          <div className="print-form-heading">
            <div>
              <p className="print-section-label">( 01 — SUA IDEIA )</p>
              <h2>Conte sobre o projeto</h2>
            </div>
            <span className="print-preview-badge">PRÉVIA DE INTERFACE</span>
          </div>

          <div className="print-project-grid">
            <div className="print-upload">
              <input
                id="print-files"
                className="print-file-input"
                type="file"
                accept=".stl,.obj,.3mf,.step,.stp,.pdf,.zip"
                multiple
                onChange={handleFilesChange}
              />
              <label className="print-upload-target" htmlFor="print-files">
                <span className="print-upload-icon"><Upload size={20} /></span>
                <strong>Anexe os arquivos do modelo</strong>
                <span>STL, OBJ, 3MF, STEP, PDF ou ZIP</span>
                <span className="print-upload-button">Escolher arquivos</span>
              </label>
              {files.length > 0 && (
                <ul className="print-file-list" aria-label="Arquivos selecionados">
                  {files.map((file) => (
                    <li key={`${file.name}-${file.lastModified}`}>
                      <FileBox size={14} aria-hidden="true" />
                      <span>{file.name}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="print-local-note">Os arquivos ficam apenas nesta prévia.</p>
            </div>

            <div className="print-project-details">
              <fieldset className="print-fieldset">
                <legend>Tecnologia de impressão</legend>
                <div className="print-choice-row">
                  {technologies.map((item) => (
                    <button
                      className={`print-tech-choice${technology === item.id ? " is-selected" : ""}`}
                      key={item.id}
                      type="button"
                      aria-pressed={technology === item.id}
                      onClick={() => setTechnology(item.id)}
                    >
                      <span>{item.name}</span>
                      <small>{item.detail}</small>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="print-quantity-description">
                <div className="print-quantity-field">
                  <label htmlFor="print-quantity">Quantidade de peças</label>
                  <div className="print-quantity-control">
                    <button
                      type="button"
                      aria-label="Diminuir quantidade"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    >
                      <Minus size={14} />
                    </button>
                    <output id="print-quantity" aria-live="polite">{quantity}</output>
                    <button
                      type="button"
                      aria-label="Aumentar quantidade"
                      onClick={() => setQuantity((value) => value + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <label className="print-description-field" htmlFor="print-description">
                  Descrição e observações
                  <textarea
                    id="print-description"
                    name="description"
                    placeholder="Conte para que será usada a peça, as dimensões aproximadas e outros detalhes importantes..."
                    rows={4}
                  />
                </label>
              </div>
            </div>
          </div>

          <fieldset className="print-profile-fieldset">
            <legend>
              <span className="print-section-label">( 02 — QUEM SOLICITA )</span>
              <strong>Selecione o perfil</strong>
            </legend>
            <div className="print-profile-grid">
              {profiles.map(({ id, name, detail, icon: Icon }) => (
                <label
                  className={`print-profile-card${profile === id ? " is-selected" : ""}`}
                  key={id}
                >
                  <input
                    type="radio"
                    name="profile"
                    value={id}
                    checked={profile === id}
                    required
                    onChange={() => setProfile(id)}
                  />
                  <span className="print-profile-icon"><Icon size={21} strokeWidth={1.7} /></span>
                  <strong>{name}</strong>
                  <small>{detail}</small>
                </label>
              ))}
            </div>
          </fieldset>

          {profile && (
            <section
              className="print-profile-details"
              aria-labelledby="print-profile-details-heading"
            >
              <h3 id="print-profile-details-heading">
                {profile === "ufrn"
                  ? "Dados do laboratório"
                  : profile === "personal"
                    ? "Dados pessoais"
                    : "Dados da empresa"}
              </h3>
              {profile === "ufrn" && (
                <label className="print-professor-checkbox">
                  <input
                    type="checkbox"
                    name="isProfessor"
                    checked={isProfessor}
                    onChange={(event) => setIsProfessor(event.target.checked)}
                  />
                  Sou o professor responsável
                </label>
              )}
              <div className="print-profile-fields">
                {profileFields[profile].map((field) => (
                  <label className="print-profile-input" key={field.name}>
                    <span>
                      {field.label}
                      {field.optional ? " (opcional)" : ""}
                    </span>
                    <input
                      type={field.type}
                      name={field.name}
                      required={!field.optional}
                      placeholder={field.placeholder}
                      inputMode={field.inputMode}
                    />
                  </label>
                ))}
                {profile === "ufrn" && !isProfessor && (
                  <>
                    <label className="print-profile-input">
                      <span>Nome do professor responsável</span>
                      <input type="text" name="professorName" required />
                    </label>
                    <label className="print-profile-input">
                      <span>E-mail do professor responsável</span>
                      <input type="email" name="professorEmail" required />
                    </label>
                  </>
                )}
              </div>
            </section>
          )}

          <div className="print-submit-row">
            <p>
              Prévia local: o ID e o status ficam salvos somente neste navegador.
              O envio real será conectado ao backend.
            </p>
            <button type="submit" className="print-submit">
              Enviar solicitação <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
          {notice && <p className="print-notice" role="status">{notice}</p>}
        </form>

        <aside className="print-aside">
          <p className="print-section-label">( ANTES DE COMEÇAR )</p>
          <h2>Do arquivo<br />à peça.</h2>
          <p>
            O laboratório realiza a impressão de modelos 3D prontos, mas não
            oferece serviço de modelagem. Após enviar a solicitação, use o ID
            gerado para consultar o status do projeto.
          </p>
          <div className="print-aside-rule" />
          <div className="print-aside-note">
            <span>01</span>
            <p><strong>Modelo pronto?</strong> Anexe o arquivo nos formatos aceitos para solicitar a impressão.</p>
          </div>
          <div className="print-aside-note">
            <span>02</span>
            <p><strong>Quer acompanhar?</strong> Consulte o status usando o ID gerado ao enviar a solicitação.</p>
          </div>
          <span className="print-aside-orbit" aria-hidden="true">✳</span>
        </aside>
      </section>

      <footer className="print-footer">
        <a className="print-wordmark" href="/" aria-label="LaPEIA, página inicial">
          <span className="print-brand-mark" aria-hidden="true">✳</span>
          <span>LaPEIA<small>ECT · UFRN</small></span>
        </a>
        <span>Laboratório de Pesquisa, Extensão e Inovação em Astronomia</span>
        <a href="/servicos/impressao-3d/status/">Consultar status <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}
