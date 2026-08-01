"use client";

import { useState } from "react";
import { assistants } from "@/data/assistants";
import SectionHeading from "../ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "../ui/Reveal";
import GlowBackground from "../ui/GlowBackground";
import Modal from "../ui/Modal";
import AssistantCard from "./AssistantCard";
import AssistantDetails from "./AssistantDetails";

export default function AssistantsCatalog() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const activeAssistant = assistants.find((a) => a.slug === activeSlug) ?? null;

  return (
    <section id="assistants" className="section-padding relative">
      <GlowBackground variant="section" />
      <div className="container-xl relative flex flex-col gap-14">
        <SectionHeading
          eyebrow="Каталог ассистентов"
          title="Выберите ИИ-сотрудника для вашей задачи"
          subtitle="Каждый ассистент обучен на реальных бизнес-сценариях и готов приступить к работе сразу после подключения."
        />

        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {assistants.map((assistant) => (
            <StaggerItem key={assistant.slug} variant="up">
              <AssistantCard assistant={assistant} onDetails={() => setActiveSlug(assistant.slug)} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <Modal open={!!activeAssistant} onClose={() => setActiveSlug(null)}>
        {activeAssistant && <AssistantDetails assistant={activeAssistant} />}
      </Modal>
    </section>
  );
}
