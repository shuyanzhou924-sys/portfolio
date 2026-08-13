"use client";

import { useEffect } from "react";

export default function MotionController() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      root.classList.add("motion-disabled");
    } else {
      root.classList.add("motion-ready");
    }

    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".intro-frame, .manual-title, .collab-console, .manual-grid article, .process-flow, .support-title, .warning-panel, .support-panel, .system-section-head, .feedback-console, .team-dashboard, .section-head, .project, .rust-case-head, .rust-gallery, .rust-case-foot, .contact-side, .contact-main"
      )
    );

    revealTargets.forEach((element, index) => {
      element.classList.add("motion-item");
      element.style.setProperty("--motion-order", String(index % 5));
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.13, rootMargin: "0px 0px -8% 0px" }
    );

    revealTargets.forEach((element) => revealObserver.observe(element));

    const animatedSystems = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".collab-console, .manual-grid, .process-flow, .support-layout, .feedback-console, .team-dashboard, .project-list, .rust-gallery"
      )
    );
    const systemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("system-active");
          systemObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.22 }
    );
    animatedSystems.forEach((element) => systemObserver.observe(element));

    const tiltTargets = Array.from(
      document.querySelectorAll<HTMLElement>(".project-visual, .support-map, .team-map")
    );
    const cleanups = tiltTargets.map((element) => {
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const pointerX = x * 8;
        const pointerY = y * 8;
        element.style.setProperty("--pointer-x", `${pointerX.toFixed(2)}px`);
        element.style.setProperty("--pointer-y", `${pointerY.toFixed(2)}px`);
        element.style.setProperty("--pointer-x-neg", `${(-pointerX).toFixed(2)}px`);
        element.style.setProperty("--pointer-y-neg", `${(-pointerY).toFixed(2)}px`);
      };
      const onPointerLeave = () => {
        element.style.setProperty("--pointer-x", "0px");
        element.style.setProperty("--pointer-y", "0px");
        element.style.setProperty("--pointer-x-neg", "0px");
        element.style.setProperty("--pointer-y-neg", "0px");
      };
      element.addEventListener("pointermove", onPointerMove);
      element.addEventListener("pointerleave", onPointerLeave);
      return () => {
        element.removeEventListener("pointermove", onPointerMove);
        element.removeEventListener("pointerleave", onPointerLeave);
      };
    });

    const warningButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".warning-list button")
    );
    const loadMonitor = document.querySelector<HTMLElement>(".load-monitor");
    const loadValue = document.querySelector<HTMLElement>(".load-value");
    const loadTitle = document.querySelector<HTMLElement>(".load-title");
    const loadCopy = document.querySelector<HTMLElement>(".load-copy");
    const loadScale = document.querySelector<HTMLElement>(".load-scale");
    const warningCleanups = warningButtons.map((button) => {
      const onClick = () => {
        const level = button.dataset.level ?? "35";
        warningButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        loadMonitor?.setAttribute("data-level", level);
        loadMonitor?.style.setProperty("--load-level", `${level}%`);
        loadValue && (loadValue.textContent = `${level}%`);
        loadTitle && (loadTitle.textContent = button.dataset.title ?? "LOAD SIGNAL");
        loadCopy && (loadCopy.textContent = button.dataset.copy ?? "");
        loadScale?.setAttribute("aria-label", `当前压力指数 ${level}%`);
        loadMonitor?.classList.remove("is-changing");
        requestAnimationFrame(() => loadMonitor?.classList.add("is-changing"));
      };
      button.addEventListener("click", onClick);
      return () => button.removeEventListener("click", onClick);
    });

    const supportNodes = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".support-node")
    );
    const supportTitle = document.querySelector<HTMLElement>(".support-readout-title");
    const supportCopy = document.querySelector<HTMLElement>(".support-readout-copy");
    const routeSteps = Array.from(document.querySelectorAll<HTMLElement>(".reset-route li"));
    const supportCleanups = supportNodes.map((button) => {
      const onClick = () => {
        supportNodes.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        supportTitle && (supportTitle.textContent = button.dataset.title ?? "SUPPORT NODE");
        supportCopy && (supportCopy.textContent = button.dataset.copy ?? "");
        const step = Number(button.dataset.step ?? 0);
        routeSteps.forEach((item, index) => item.classList.toggle("is-active", index <= step));
      };
      button.addEventListener("click", onClick);
      return () => button.removeEventListener("click", onClick);
    });

    const collabButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".collab-steps button")
    );
    const collabCode = document.querySelector<HTMLElement>(".collab-code");
    const collabTitle = document.querySelector<HTMLElement>(".collab-title");
    const collabCopy = document.querySelector<HTMLElement>(".collab-copy");
    const collabSignal = document.querySelector<HTMLElement>(".collab-signal");
    const collabCleanups = collabButtons.map((button) => {
      const onClick = () => {
        collabButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", String(active));
        });
        collabCode && (collabCode.textContent = button.dataset.code ?? "COLLAB");
        collabTitle && (collabTitle.textContent = button.dataset.title ?? "");
        collabCopy && (collabCopy.textContent = button.dataset.copy ?? "");
        collabSignal?.style.setProperty("--signal", `${button.dataset.signal ?? "25"}%`);
        collabSignal?.classList.remove("is-updating");
        requestAnimationFrame(() => collabSignal?.classList.add("is-updating"));
      };
      button.addEventListener("click", onClick);
      return () => button.removeEventListener("click", onClick);
    });

    const feedbackButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".feedback-selector button")
    );
    const feedbackScreen = document.querySelector<HTMLElement>(".feedback-screen");
    const feedbackLabel = document.querySelector<HTMLElement>(".feedback-label");
    const feedbackTitle = document.querySelector<HTMLElement>(".feedback-title");
    const feedbackCopy = document.querySelector<HTMLElement>(".feedback-copy");
    const feedbackScore = document.querySelector<HTMLElement>(".feedback-score");
    const feedbackFill = document.querySelector<HTMLElement>(".feedback-meter i");
    const feedbackExamples: Record<string, string> = {
      positive: "“信息层级很清楚，标题和正文的区分有效，这个方向继续保留。”",
      corrective: "“当前主标题抢了人物视觉，请先降低字号，确保第一眼看到角色。”",
      noise: "“太棒了绝绝子！” / “反正就是感觉不对，你再改改。”",
    };
    const feedbackExample = document.querySelector<HTMLElement>(".feedback-example p");
    const feedbackCleanups = feedbackButtons.map((button) => {
      const onClick = () => {
        feedbackButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", String(active));
        });
        const tone = button.dataset.tone ?? "positive";
        const score = button.dataset.score ?? "0";
        feedbackScreen?.setAttribute("data-tone", tone);
        feedbackLabel && (feedbackLabel.textContent = button.dataset.label ?? "FEEDBACK");
        feedbackTitle && (feedbackTitle.textContent = button.dataset.title ?? "");
        feedbackCopy && (feedbackCopy.textContent = button.dataset.copy ?? "");
        feedbackScore && (feedbackScore.textContent = score);
        feedbackFill?.style.setProperty("--feedback-score", `${score}%`);
        feedbackExample && (feedbackExample.textContent = feedbackExamples[tone] ?? "");
        feedbackScreen?.classList.remove("is-updating");
        requestAnimationFrame(() => feedbackScreen?.classList.add("is-updating"));
      };
      button.addEventListener("click", onClick);
      return () => button.removeEventListener("click", onClick);
    });

    const teamNodes = Array.from(document.querySelectorAll<HTMLButtonElement>(".team-node"));
    const teamCode = document.querySelector<HTMLElement>(".team-code");
    const teamTitle = document.querySelector<HTMLElement>(".team-title");
    const teamCopy = document.querySelector<HTMLElement>(".team-copy");
    const teamValue = document.querySelector<HTMLElement>(".team-value");
    const teamDashboard = document.querySelector<HTMLElement>(".team-dashboard");
    const teamCleanups = teamNodes.map((button) => {
      const onClick = () => {
        teamNodes.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        teamCode && (teamCode.textContent = button.dataset.code ?? "TEAM VALUE");
        teamTitle && (teamTitle.textContent = button.dataset.title ?? "");
        teamCopy && (teamCopy.textContent = button.dataset.copy ?? "");
        if (teamValue) teamValue.innerHTML = `${button.dataset.value ?? "0"}<small>%</small>`;
        teamDashboard?.classList.remove("is-updating");
        requestAnimationFrame(() => teamDashboard?.classList.add("is-updating"));
      };
      button.addEventListener("click", onClick);
      return () => button.removeEventListener("click", onClick);
    });

    const caseDialogs = Array.from(document.querySelectorAll<HTMLElement>(".rust-case"));
    let activeCase: { dialog: HTMLElement; opener: HTMLButtonElement } | null = null;
    const caseCleanups = caseDialogs.flatMap((caseDialog) => {
      const gallery = caseDialog.querySelector<HTMLElement>(".rust-gallery");
      const openCase = document.querySelector<HTMLButtonElement>(`.open-case[aria-controls="${caseDialog.id}"]`);
      const closeCaseButtons = Array.from(caseDialog.querySelectorAll<HTMLButtonElement>(".close-case, .rust-backdrop"));
      const galleryImage = gallery?.querySelector<HTMLImageElement>(".rust-main-image");
      const galleryCounter = gallery?.querySelector<HTMLElement>(".rust-counter");
      const galleryTitle = gallery?.querySelector<HTMLElement>(".rust-caption-title");
      const galleryCopy = gallery?.querySelector<HTMLElement>(".rust-caption-copy");
      const galleryButtons = Array.from(gallery?.querySelectorAll<HTMLButtonElement>(".rust-thumbs button") ?? []);

      const buttonCleanups = galleryButtons.map((button) => {
        const onClick = () => {
          const index = Number(button.dataset.index ?? 0);
          galleryButtons.forEach((item) => {
            const active = item === button;
            item.classList.toggle("is-active", active);
            item.setAttribute("aria-selected", String(active));
          });
          gallery?.setAttribute("data-active", String(index));
          gallery?.classList.add("is-switching");
          window.setTimeout(() => {
            if (galleryImage) {
              galleryImage.src = button.dataset.src ?? galleryImage.src;
              galleryImage.alt = button.dataset.alt ?? "项目作品图";
            }
            galleryCounter && (galleryCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(galleryButtons.length).padStart(2, "0")}`);
            galleryTitle && (galleryTitle.textContent = button.dataset.title ?? "CASE STUDY");
            galleryCopy && (galleryCopy.textContent = button.dataset.copy ?? "");
            gallery?.classList.remove("is-switching");
          }, 180);
        };
        button.addEventListener("click", onClick);
        return () => button.removeEventListener("click", onClick);
      });

      const showCase = () => {
        if (!openCase) return;
        activeCase = { dialog: caseDialog, opener: openCase };
        caseDialog.classList.add("is-open");
        caseDialog.setAttribute("aria-hidden", "false");
        document.body.classList.add("case-open");
        caseDialog.querySelectorAll<HTMLElement>(".rust-case-head, .rust-gallery, .rust-case-foot").forEach((item) => item.classList.add("is-visible"));
        gallery?.classList.add("system-active");
        window.setTimeout(() => caseDialog.querySelector<HTMLButtonElement>(".close-case")?.focus(), 120);
      };
      const hideCase = () => {
        caseDialog.classList.remove("is-open");
        caseDialog.setAttribute("aria-hidden", "true");
        document.body.classList.remove("case-open");
        openCase?.focus();
        if (activeCase?.dialog === caseDialog) activeCase = null;
      };

      openCase?.addEventListener("click", showCase);
      closeCaseButtons.forEach((button) => button.addEventListener("click", hideCase));
      return [
        ...buttonCleanups,
        () => openCase?.removeEventListener("click", showCase),
        ...closeCaseButtons.map((button) => () => button.removeEventListener("click", hideCase)),
      ];
    });
    const onCaseKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !activeCase) return;
      activeCase.dialog.querySelector<HTMLButtonElement>(".close-case")?.click();
    };
    document.addEventListener("keydown", onCaseKeyDown);

    return () => {
      revealObserver.disconnect();
      systemObserver.disconnect();
      cleanups.forEach((cleanup) => cleanup());
      warningCleanups.forEach((cleanup) => cleanup());
      supportCleanups.forEach((cleanup) => cleanup());
      collabCleanups.forEach((cleanup) => cleanup());
      feedbackCleanups.forEach((cleanup) => cleanup());
      teamCleanups.forEach((cleanup) => cleanup());
      caseCleanups.forEach((cleanup) => cleanup());
      document.removeEventListener("keydown", onCaseKeyDown);
      document.body.classList.remove("case-open");
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
