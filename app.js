/* ==========================================================================
   PaperLens – Beige & Cream White Scroll-Down Multi-Section Application
   ========================================================================== */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Sample Research Paper Packs
  // --------------------------------------------------------------------------
  const SAMPLE_PACKS = {
    nlp: {
      label: "NLP & Transformers",
      papers: [
        {
          title: "Attention Is All You Need",
          meta: "Vaswani et al., 2017 · NeurIPS",
          text: "Recurrent neural networks have long dominated sequence modeling and machine translation. However, their sequential computation limits parallelization across training examples and slows training on long sequences. We propose the Transformer, a novel network architecture based entirely on attention mechanisms, dispensing with recurrence and convolutions. The model uses multi-head self-attention to relate every position in a sequence to every other position in constant path length. Experiments on WMT 2014 translation tasks show the Transformer achieves 28.4 BLEU on English-to-German, improving over previous best ensemble results by over 2.0 BLEU. On English-to-French, it reaches 41.8 BLEU after training for 3.5 days on eight GPUs, a small fraction of the training cost of earlier models. One limitation is quadratic memory growth with sequence length due to full self-attention. We conclude that attention-based architectures are significantly more parallelizable and generalize well to tasks such as constituency parsing."
        },
        {
          title: "BERT: Pre-training of Deep Bidirectional Transformers",
          meta: "Devlin et al., 2019 · NAACL",
          text: "Language representation models are often trained in a unidirectional manner or for a single downstream task, which restricts their ability to capture full sentence context. We introduce BERT, a framework that pre-trains deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context across all layers. The pre-trained Transformer encoder can be fine-tuned with just one additional output layer to create state-of-the-art models for question answering and natural language inference. BERT uses a masked language model objective and a next sentence prediction task during pre-training on large corpora. Results show BERT improves the GLUE benchmark score to 80.5%, achieving an absolute improvement of 7.7% over prior work. It also reaches 93.2 F1 on SQuAD v1.1, outperforming human performance, while requiring substantial pre-training compute. We demonstrate that deep bidirectional pre-training is essential for broad language understanding."
        },
        {
          title: "Get To The Point: Summarization with Pointer-Generator Networks",
          meta: "See et al., 2017 · ACL",
          text: "Automatic text summarization condenses long documents while preserving key factual information. Extractive methods select salient sentences verbatim, whereas abstractive sequence-to-sequence models often suffer from factual inaccuracies and phrase repetition. We present a hybrid pointer-generator architecture with attention that can both copy rare words directly from the source text via pointing and generate novel words from a fixed vocabulary. To eliminate repetitive phrases, we introduce a coverage mechanism that tracks previously attended source tokens. Evaluation on the CNN/Daily Mail dataset shows our model achieves 39.5 ROUGE-1 and 17.3 ROUGE-2 while reducing repeated n-grams by 90%. We found that copying out-of-vocabulary terms directly from the source greatly improves factual consistency and summary readability. However, the model still relies on strong surface cues rather than deep discourse reasoning. In conclusion, combining attention with pointer and coverage mechanisms yields markedly more reliable abstractive summaries."
        }
      ]
    },
    vision: {
      label: "Vision & Multimodal",
      papers: [
        {
          title: "Deep Residual Learning for Image Recognition (ResNet)",
          meta: "He et al., 2016 · CVPR",
          text: "Deeper convolutional neural networks are notoriously difficult to train due to vanishing gradients and the degradation problem where accuracy saturates and degrades rapidly. We propose a residual learning framework using shortcut identity connections that allow layers to fit a residual mapping instead of unreferenced functions. These skip connections add neither extra parameters nor computational complexity while easing gradient flow during backpropagation. Experiments on ImageNet show that 152-layer residual nets achieve 3.57% top-5 error, winning first place on the ILSVRC 2015 classification task. On CIFAR-10, residual networks successfully train with over 100 layers and improve object detection on COCO by 28% relative mAP. A practical trade-off is increased inference latency when scaling to extremely deep ensembles. We conclude that residual shortcut connections fundamentally unlock ultra-deep visual representation learning."
        },
        {
          title: "An Image is Worth 16x16 Words: Vision Transformers (ViT)",
          meta: "Dosovitskiy et al., 2021 · ICLR",
          text: "Convolutional architectures have remained dominant in computer vision, whereas self-attention Transformers became standard in natural language processing. We present the Vision Transformer (ViT), which splits an image into fixed-size 16x16 patches, projects them linearly with positional embeddings, and feeds the sequence directly into a standard Transformer encoder. When pre-trained on large-scale datasets such as JFT-300M, ViT attains 88.55% top-1 accuracy on ImageNet while requiring fewer computational resources to train than comparable convolutional networks. Results show that pure self-attention outperforms ResNet baselines when sufficient pre-training data is available. However, ViT lacks strong inductive biases like translation equivariance, so it underperforms convolutional networks when trained only on mid-sized datasets without heavy augmentation. In conclusion, scaling pure Transformers directly to image patches is an effective and unified paradigm for visual recognition."
        },
        {
          title: "Learning Transferable Visual Models From Natural Language Supervision (CLIP)",
          meta: "Radford et al., 2021 · ICML",
          text: "Standard vision systems are trained to predict a fixed set of predetermined object categories, which severely limits their zero-shot generalization to unseen concepts. We introduce CLIP, a contrastive pre-training approach that learns aligned image and text representations from 400 million image-text pairs collected from the internet. Instead of predicting static class labels, CLIP optimizes a symmetric cross-entropy loss over cosine similarities between image and text embeddings inside each batch. Evaluation across 30 diverse computer vision benchmarks demonstrates strong zero-shot transfer, matching a fully supervised ResNet-50 on ImageNet at 76.2% top-1 accuracy without using any ImageNet training labels. We found that natural language supervision improves robustness to natural distribution shifts by up to 75% relative error reduction. Limitations include weaker performance on fine-grained counting tasks and inherited web dataset biases. We conclude that contrastive language-image pre-training enables flexible open-vocabulary visual recognition."
        }
      ]
    },
    biomed: {
      label: "Biomedical AI",
      papers: [
        {
          title: "ClinicalBERT: Modeling Clinical Notes and Predicting Readmission",
          meta: "Huang et al., 2019 · arXiv",
          text: "Unstructured clinical notes in electronic health records contain rich patient context that structured billing codes fail to capture. We propose ClinicalBERT, a domain-adapted bidirectional Transformer pre-trained on over 2 million clinical notes from the MIMIC-III intensive care database. By fine-tuning ClinicalBERT on hospital readmission prediction at discharge and early admission stages, our method captures complex symptom-medication relationships across long notes. Experiments show ClinicalBERT achieves 0.768 AUROC for 30-day hospital readmission prediction, outperforming bag-of-words and bidirectional LSTM baselines by 4.2% AUROC. Attention visualizations confirm that the model attends to clinically meaningful terms such as chronic heart failure and discharge medications. A key limitation is potential bias from single-hospital ICU cohorts and a 512-token input window. We conclude that domain-specific language pre-training substantially improves clinical risk modeling."
        },
        {
          title: "CheXNet: Radiologist-Level Pneumonia Detection on Chest X-Rays",
          meta: "Rajpurkar et al., 2017 · arXiv",
          text: "Pneumonia accounts for millions of hospitalizations annually, yet diagnosing subtle infiltrates on chest radiographs remains challenging and time-intensive. We introduce CheXNet, a 121-layer DenseNet convolutional architecture trained on the ChestX-ray14 dataset containing over 100,000 frontal-view X-ray images across 14 thoracic pathologies. We replace the final classification layer and apply class-activation mapping to localize suspicious lung regions transparently for clinicians. Results demonstrate CheXNet achieves an F1 score of 0.435 on the test set, exceeding the average F1 score of four practicing academic radiologists on pneumonia detection and reaching 0.768 AUROC across pathologies. We found that dense feature reuse and visual heatmaps improve both diagnostic sensitivity and clinical interpretability. However, label noise mined from radiology reports and demographic generalization across scanners remain open challenges. In conclusion, deep convolutional models can assist radiologists in rapid chest X-ray triage."
        },
        {
          title: "Med-PaLM: Large Language Models Encode Clinical Knowledge",
          meta: "Singhal et al., 2023 · Nature",
          text: "Large language models hold promise for medical question answering, yet uncalibrated outputs risk hallucinated advice and clinical harm. We present Med-PaLM, an instruction-tuned 540-billion parameter language model aligned to medical reasoning using clinician-curated demonstrations and MultiMedQA benchmarks. Instruction prompt tuning adapts general medical knowledge to produce step-by-step clinical explanations tailored to both physicians and patients. On the USMLE-style MedQA benchmark, Med-PaLM achieves 67.6% accuracy, surpassing prior models by over 17% absolute gain, while human clinician evaluations rate 92.6% of its long-form answers on par with physicians for scientific consensus. Nevertheless, 18.7% of model answers still contained minor omission or safety gaps compared to 1.4% for clinicians. We conclude that instruction prompt tuning markedly improves clinical accuracy, though rigorous safety verification remains essential before autonomous deployment."
        }
      ]
    }
  };

  // --------------------------------------------------------------------------
  // 2. Stopwords & Focus Modes
  // --------------------------------------------------------------------------
  const STOPWORDS = new Set(
    ("a an the and or but if then of to in on at by for with from as is are was were be been being " +
      "this that these those it its we our us they their i you he she not no nor can could may might " +
      "will would should do does did have has had than also such which who whom what when where while " +
      "into over under between both each other more most some any all only very however thus therefore " +
      "using used use based per via et al fig table paper study work approach method model results").split(" ")
  );

  const FOCUS_MODES = {
    balanced: {
      label: "Balanced",
      desc: "Weighted mix of core claims, methods & results",
      icon: `<svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M10 3v14M4 7l6-2 6 2M4 7l-1.5 4h3L4 7zm12 0l-1.5 4h3L16 7z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    methods: {
      label: "Methods",
      desc: "Prioritizes architecture, algorithms & methodology",
      icon: `<svg viewBox="0 0 20 20" width="18" height="18" fill="none"><rect x="3.5" y="3.5" width="5.5" height="5.5" rx="1.4" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="11" width="5.5" height="5.5" rx="1.4" stroke="currentColor" stroke-width="1.5"/><path d="M9 6.25h4.5v4.75M11 13.75H6.25V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
    },
    findings: {
      label: "Findings",
      desc: "Prioritizes outcomes, discoveries & conclusions",
      icon: `<svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="10" cy="8.5" r="4.5" stroke="currentColor" stroke-width="1.5"/><path d="M8 15.5h4M8.5 13v2.5M11.5 13v2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
    },
    metrics: {
      label: "Metrics",
      desc: "Prioritizes quantitative benchmarks & numbers",
      icon: `<svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4 15.5V10m4 5.5V6.5m4 9V9m4 6.5V4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`
    }
  };

  // --------------------------------------------------------------------------
  // 3. Application State
  // --------------------------------------------------------------------------
  const state = {
    nextId: 4,
    activePack: "nlp",
    papers: SAMPLE_PACKS.nlp.papers.map((p, idx) => ({
      id: idx + 1,
      title: p.title,
      meta: p.meta,
      text: p.text,
      collapsed: false
    })),
    summaryLen: 3,
    focusMode: "balanced",
    searchQuery: "",
    activeKeyword: "",
    pinnedSentences: {},
    selectedNodeIdx: 0,
    selectedPair: [0, 1],
    highlightShared: true,
    cmpRows: {
      problem: true,
      method: true,
      findings: true,
      metrics: true,
      limitations: true,
      keywords: true
    },
    reportConfig: {
      title: "Multi-Paper Literature Review & Comparative Report",
      subtitle: "Automated Synthesis via PaperLens",
      style: "academic",
      sections: {
        overview: true,
        summaries: true,
        comparison: true,
        similarity: true,
        conclusion: true
      }
    },
    analysis: null
  };

  // --------------------------------------------------------------------------
  // 4. DOM Helpers & Smooth Scrolling
  // --------------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toast(message) {
    const stack = $("#toastStack");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "opacity 0.25s, transform 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 2300);
  }

  // --------------------------------------------------------------------------
  // 5. NLP Summarization, Extraction & Similarity Engine
  // --------------------------------------------------------------------------
  function splitSentences(rawText) {
    let cleaned = rawText.replace(/\s+/g, " ").trim();
    if (!cleaned) return [];
    const ABBREV = /\b(et al|e\.g|i\.e|Fig|Figs|Eq|Sec|Dr|Prof|vs|etc|No|Vol|pp|v\d+)\./gi;
    cleaned = cleaned.replace(ABBREV, (m) => m.slice(0, -1) + "\u0001");
    cleaned = cleaned.replace(/(\d)\.(\d)/g, "$1\u0001$2");

    const rawParts = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleaned];
    return rawParts
      .map((s) => s.replace(/\u0001/g, ".").trim())
      .filter((s) => s.length > 22);
  }

  function tokenize(text) {
    return (text.toLowerCase().match(/[a-z][a-z0-9-]{2,}/g) || []).filter(
      (w) => !STOPWORDS.has(w) && !/^\d+$/.test(w)
    );
  }

  function extractMetrics(text) {
    const matches =
      text.match(
        /\b\d+(?:\.\d+)?\s?(?:%|BLEU|F1|ROUGE-?\d?|AUROC|mAP|accuracy|GPUs?|days?|hours?|million|billion|x\b|layers?|parameters?)\b|\b\d+(?:\.\d+)?%|\b\d{1,3}(?:,\d{3})+\s?(?:images?|notes|pairs|examples|tokens)\b/gi
      ) || [];
    return [...new Set(matches.map((m) => m.trim()))].slice(0, 8);
  }

  function analyzeCorpus(focusMode = state.focusMode) {
    const docs = state.papers
      .filter((p) => p.text.trim().length > 40)
      .map((p) => {
        const sentences = splitSentences(p.text);
        const tokens = tokenize(p.text);
        const tf = {};
        tokens.forEach((w) => {
          tf[w] = (tf[w] || 0) + 1;
        });
        return {
          ...p,
          sentences,
          tokens,
          wordCount: p.text.trim().split(/\s+/).length,
          tf
        };
      });

    const df = {};
    docs.forEach((d) => {
      Object.keys(d.tf).forEach((w) => {
        df[w] = (df[w] || 0) + 1;
      });
    });

    const N = docs.length;
    docs.forEach((d) => {
      d.vec = {};
      const len = d.tokens.length || 1;
      for (const w in d.tf) {
        const idf = Math.log(1 + N / df[w]) + 0.5;
        d.vec[w] = (d.tf[w] / len) * idf;
      }

      d.keywords = Object.entries(d.vec)
        .filter(([w]) => d.tf[w] > 1 || N === 1 || d.tokens.length < 70)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([w, score]) => ({ word: w, score }));

      d.sentenceScores = d.sentences.map((s, idx) => {
        const sToks = tokenize(s);
        const tfidfScore = sToks.reduce((acc, w) => acc + (d.vec[w] || 0), 0) / Math.sqrt(sToks.length || 1);

        const hasMethodCue = /we (propose|introduce|present|develop|design)|architecture|framework|mechanism|algorithm|pre-train/i.test(s);
        const hasFindingCue = /results? (show|demonstrate)|we (found|conclude|demonstrate)|in conclusion|outperform|surpass|achieve|attain|improv|reduc/i.test(s);
        const hasMetricCue = /\b\d+(\.\d+)?\s?(%|BLEU|F1|ROUGE|AUROC|mAP|accuracy|GPUs?|days?)\b/i.test(s);
        const isPosBoost = idx === 0 || idx === d.sentences.length - 1;

        let multiplier = 1;
        if (focusMode === "balanced") {
          if (hasMethodCue) multiplier *= 1.25;
          if (hasFindingCue) multiplier *= 1.32;
          if (hasMetricCue) multiplier *= 1.15;
          if (isPosBoost) multiplier *= 1.12;
        } else if (focusMode === "methods") {
          if (hasMethodCue) multiplier *= 1.85;
          if (isPosBoost) multiplier *= 1.05;
        } else if (focusMode === "findings") {
          if (hasFindingCue) multiplier *= 1.85;
          if (idx === d.sentences.length - 1) multiplier *= 1.2;
        } else if (focusMode === "metrics") {
          if (hasMetricCue) multiplier *= 2.05;
          if (hasFindingCue) multiplier *= 1.25;
        }

        return {
          idx,
          text: s,
          total: tfidfScore * multiplier,
          tfidfScore,
          cues: [
            hasMethodCue ? "Method" : null,
            hasFindingCue ? "Finding" : null,
            hasMetricCue ? "Metric" : null,
            isPosBoost ? "Lead/Conclusion" : null
          ].filter(Boolean)
        };
      });

      const pickTop = (regex, fallback) => {
        const matched = d.sentenceScores
          .filter((item) => regex.test(item.text))
          .sort((a, b) => b.total - a.total)
          .map((item) => item.text);
        return matched.length ? matched : fallback;
      };

      d.problem = d.sentences[0] || "—";
      d.method = pickTop(
        /we (propose|introduce|present|develop)|architecture|framework|mechanism|approach|pre-train/i,
        [d.sentences[1] || "—"]
      )[0];
      d.findings = pickTop(
        /results? (show|demonstrate)|achiev|outperform|surpass|improv|reduc|demonstrat|found|conclude|attain|exceed/i,
        []
      ).slice(0, 2);
      d.limitations = pickTop(
        /limitation|however|trade-off|nevertheless|challenge|bias|remain|underperform|quadratic|rely|relies/i,
        []
      )[0] || "Not explicitly stated in excerpt.";
      d.metrics = extractMetrics(d.text);
    });

    const cosine = (a, b) => {
      let dot = 0;
      let na = 0;
      let nb = 0;
      for (const w in a.vec) {
        na += a.vec[w] * a.vec[w];
        if (b.vec[w]) dot += a.vec[w] * b.vec[w];
      }
      for (const w in b.vec) {
        nb += b.vec[w] * b.vec[w];
      }
      return dot / Math.sqrt(na * nb || 1);
    };

    const sim = docs.map((a) => docs.map((b) => cosine(a, b)));
    const pairShared = docs.map((a, i) =>
      docs.map((b, j) => {
        if (i === j) return a.keywords.slice(0, 5).map((k) => k.word);
        return Object.keys(a.vec)
          .filter((w) => b.vec[w])
          .sort((x, y) => a.vec[y] + b.vec[y] - (a.vec[x] + b.vec[x]))
          .slice(0, 6);
      })
    );

    const commonThemes =
      N > 1
        ? Object.keys(df)
            .filter((w) => df[w] >= Math.max(2, Math.ceil(N * 0.66)))
            .sort(
              (a, b) =>
                df[b] - df[a] ||
                docs.reduce((s, d) => s + (d.vec[b] || 0), 0) -
                  docs.reduce((s, d) => s + (d.vec[a] || 0), 0)
            )
            .slice(0, 12)
        : [];

    return { docs, sim, pairShared, commonThemes };
  }

  function getPaperSummaryIndices(doc, k) {
    const pinned = state.pinnedSentences[doc.id] ? [...state.pinnedSentences[doc.id]] : [];
    const validPinned = pinned.filter((idx) => idx >= 0 && idx < doc.sentences.length);
    const ranked = [...doc.sentenceScores].sort((a, b) => b.total - a.total);

    const chosen = new Set(validPinned);
    for (const item of ranked) {
      if (chosen.size >= Math.max(k, validPinned.length)) break;
      chosen.add(item.idx);
    }
    return [...chosen].sort((a, b) => a - b);
  }

  function highlightText(text, keywords, spotlightTerm = "") {
    let html = esc(text);
    const cleanTerms = [...new Set(keywords.map((k) => k.trim()).filter((k) => k.length > 1))];
    cleanTerms.forEach((term) => {
      const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`\\b(${escapedTerm})\\b`, "gi");
      const isSpot = spotlightTerm && term.toLowerCase() === spotlightTerm.toLowerCase();
      html = html.replace(re, `<mark class="${isSpot ? "spotlight" : ""}">$1</mark>`);
    });
    return html;
  }

  // --------------------------------------------------------------------------
  // 6. Scroll Reveal, Pipeline Animation & Count-Ups
  // --------------------------------------------------------------------------
  function observeReveals() {
    const els = $$(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
  }

  function runPipelineAndScroll() {
    const overlay = $("#pipelineOverlay");
    const steps = $$("#pipelineSteps li");
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    refreshAnalyticsSections();
    if (reducedMotion) {
      scrollToSection("sec-summaries");
      return;
    }

    steps.forEach((li) => li.classList.remove("active", "done"));
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");

    let step = 0;
    steps[0].classList.add("active");
    const timer = setInterval(() => {
      steps[step].classList.remove("active");
      steps[step].classList.add("done");
      step++;
      if (step < steps.length) {
        steps[step].classList.add("active");
      } else {
        clearInterval(timer);
        setTimeout(() => {
          overlay.classList.remove("open");
          overlay.setAttribute("aria-hidden", "true");
          scrollToSection("sec-summaries");
          toast("Summaries & report updated!");
        }, 180);
      }
    }, 180);
  }

  function animateCounters() {
    $$("[data-count-to]").forEach((el) => {
      const target = Number(el.dataset.countTo) || 0;
      const start = performance.now();
      const dur = 480;
      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // --------------------------------------------------------------------------
  // 7. Render All 4 Sections Independently
  // --------------------------------------------------------------------------
  function renderAllSections() {
    state.analysis = analyzeCorpus(state.focusMode);
    renderPapersSection();
    renderSummariesSection();
    renderCompareSection();
    renderReportSection();
    $("#paperCountBadge").textContent = state.papers.length;
    observeReveals();
  }

  function refreshAnalyticsSections() {
    state.analysis = analyzeCorpus(state.focusMode);
    renderSummariesSection();
    renderCompareSection();
    renderReportSection();
    $("#paperCountBadge").textContent = state.papers.length;
  }

  // ---- Section 1: Papers Workspace ----
  function renderPapersSection() {
    const mount = $("#papersMount");
    const q = state.searchQuery.trim().toLowerCase();
    const visiblePapers = q
      ? state.papers.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            (p.meta || "").toLowerCase().includes(q) ||
            p.text.toLowerCase().includes(q)
        )
      : state.papers;

    mount.innerHTML = `
      <div class="toolbar">
        <div class="tile-strip">
          ${[
            ["nlp", "NLP Papers", `<svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M4 6h12M4 10h9M4 14h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="15" cy="14" r="2" stroke="currentColor" stroke-width="1.4"/></svg>`],
            ["vision", "Vision AI", `<svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M2.5 10s3-5 7.5-5 7.5 5 7.5 5-3 5-7.5 5-7.5-5-7.5-5z" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.2" stroke="currentColor" stroke-width="1.5"/></svg>`],
            ["biomed", "Biomedical", `<svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" stroke-width="1.4"/></svg>`]
          ]
            .map(
              ([key, label, icon]) =>
                `<button type="button" class="tile-btn sample-pack-btn ${state.activePack === key ? "active" : ""}" data-pack="${key}" style="min-width:102px">${icon}<span>${label}</span></button>`
            )
            .join("")}
        </div>

        <div class="row">
          <button type="button" class="btn soft" id="addPaperBtn">＋ Add Paper</button>
          <button type="button" class="btn ghost" id="clearPapersBtn">Clear All</button>
        </div>
      </div>

      <div class="dropzone" id="dropzone" tabindex="0" role="button" aria-label="Upload research papers (PDF, DOCX, DOC, RTF, TXT, MD, TEX)">
        <div class="dropzone-icon" aria-hidden="true">📄</div>
        <div><strong>Drag &amp; drop research papers here</strong>, or click to browse files</div>
        <div class="format-badges">
          <span class="fmt-badge">PDF</span>
          <span class="fmt-badge">DOCX</span>
          <span class="fmt-badge">DOC</span>
          <span class="fmt-badge">RTF</span>
          <span class="fmt-badge">TXT · MD · TEX</span>
        </div>
        <div class="mu" id="uploadStatusMsg">Supports PDF, Word (.docx / .doc), RTF, and plain text — or paste directly below.</div>
        <input type="file" id="fileInput" multiple accept=".pdf,.docx,.doc,.rtf,.txt,.md,.tex,.csv,.json,.text,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword" hidden>
      </div>

      <div>
        ${
          visiblePapers.length
            ? visiblePapers
                .map((p, idx) => {
                  const words = p.text.trim() ? p.text.trim().split(/\s+/).length : 0;
                  const sents = p.text.trim() ? splitSentences(p.text).length : 0;
                  const readSec = Math.max(1, Math.round((words / 220) * 60));
                  const isReady = p.text.trim().length > 40;
                  return `
                    <div class="card card-hover" data-paper-id="${p.id}">
                      <div class="paper-card-top">
                        <span class="paper-index">P${idx + 1}</span>
                        <div class="paper-meta-grid">
                          <input type="text" class="p-title-input" value="${esc(p.title)}" placeholder="Paper title">
                          <input type="text" class="p-meta-input" value="${esc(p.meta || "")}" placeholder="Authors / Year (optional)">
                        </div>
                        <div class="row" style="gap:6px">
                          <button type="button" class="btn ghost sm p-move-up" title="Move up" ${idx === 0 ? "disabled" : ""}>↑</button>
                          <button type="button" class="btn ghost sm p-move-down" title="Move down" ${idx === visiblePapers.length - 1 ? "disabled" : ""}>↓</button>
                          <button type="button" class="btn ghost sm p-toggle">${p.collapsed ? "Expand" : "Collapse"}</button>
                          <button type="button" class="btn ghost sm p-remove" title="Remove paper">✕</button>
                        </div>
                      </div>
                      ${
                        p.collapsed
                          ? `<div class="mu">${words} words · ${sents} sentences · ${esc(p.text.slice(0, 140))}…</div>`
                          : `
                            <textarea class="p-text-input" placeholder="Paste abstract, introduction, methods, results, or full paper text here…">${esc(p.text)}</textarea>
                            <div class="paper-stats-row">
                              <span class="mu p-word-stat">${words} words · ${sents} sentences · ~${readSec}s read</span>
                              <span class="status-pill ${isReady ? "ready" : "short"}">
                                ${isReady ? "✓ Ready for synthesis" : "Add 40+ chars"}
                              </span>
                            </div>
                          `
                      }
                    </div>
                  `;
                })
                .join("")
            : `<div class="card" style="text-align:center;padding:30px 20px">
                <h3 class="serif" style="margin-top:0">No matching papers</h3>
                <p class="mu">Add a paper, clear your search filter, or click one of the sample packs above.</p>
              </div>`
        }
      </div>
    `;

    $("#addPaperBtn").addEventListener("click", () => {
      state.activePack = "";
      state.papers.push({
        id: state.nextId++,
        title: `Research Paper ${state.papers.length + 1}`,
        meta: "",
        text: "",
        collapsed: false
      });
      renderAllSections();
      toast("Added new paper slot");
    });

    $$(".sample-pack-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.pack;
        const pack = SAMPLE_PACKS[key];
        if (!pack) return;
        state.activePack = key;
        state.papers = pack.papers.map((p) => ({
          id: state.nextId++,
          title: p.title,
          meta: p.meta,
          text: p.text,
          collapsed: false
        }));
        state.pinnedSentences = {};
        renderAllSections();
        toast(`Loaded ${pack.label}`);
      });
    });

    $("#clearPapersBtn").addEventListener("click", () => {
      state.activePack = "";
      state.papers = [];
      state.pinnedSentences = {};
      renderAllSections();
      toast("Cleared all papers");
    });

    const dz = $("#dropzone");
    const fi = $("#fileInput");
    dz.addEventListener("click", () => fi.click());
    dz.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fi.click();
      }
    });
    dz.addEventListener("dragover", (e) => {
      e.preventDefault();
      dz.classList.add("dragover");
    });
    dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("dragover");
      handleFiles(e.dataTransfer.files);
    });
    fi.addEventListener("change", (e) => handleFiles(e.target.files));

    $$("[data-paper-id]", mount).forEach((card) => {
      const id = Number(card.dataset.paperId);
      const paper = state.papers.find((p) => p.id === id);
      if (!paper) return;

      $(".p-title-input", card).addEventListener("input", (e) => {
        paper.title = e.target.value;
        refreshAnalyticsSections();
      });
      $(".p-meta-input", card).addEventListener("input", (e) => {
        paper.meta = e.target.value;
        refreshAnalyticsSections();
      });
      const ta = $(".p-text-input", card);
      if (ta) {
        ta.addEventListener("input", (e) => {
          paper.text = e.target.value;
          const words = paper.text.trim() ? paper.text.trim().split(/\s+/).length : 0;
          const sents = paper.text.trim() ? splitSentences(paper.text).length : 0;
          const readSec = Math.max(1, Math.round((words / 220) * 60));
          $(".p-word-stat", card).textContent = `${words} words · ${sents} sentences · ~${readSec}s read`;
          const pill = $(".status-pill", card);
          const ready = paper.text.trim().length > 40;
          pill.className = `status-pill ${ready ? "ready" : "short"}`;
          pill.textContent = ready ? "✓ Ready for synthesis" : "Add 40+ chars";
          refreshAnalyticsSections();
        });
      }

      $(".p-toggle", card).addEventListener("click", () => {
        paper.collapsed = !paper.collapsed;
        renderPapersSection();
      });

      $(".p-remove", card).addEventListener("click", () => {
        state.papers = state.papers.filter((p) => p.id !== id);
        delete state.pinnedSentences[id];
        renderAllSections();
      });

      $(".p-move-up", card).addEventListener("click", () => {
        const idx = state.papers.findIndex((p) => p.id === id);
        if (idx > 0) {
          [state.papers[idx - 1], state.papers[idx]] = [state.papers[idx], state.papers[idx - 1]];
          renderAllSections();
        }
      });

      $(".p-move-down", card).addEventListener("click", () => {
        const idx = state.papers.findIndex((p) => p.id === id);
        if (idx < state.papers.length - 1) {
          [state.papers[idx + 1], state.papers[idx]] = [state.papers[idx], state.papers[idx + 1]];
          renderAllSections();
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // Multi-Format File Parsers (PDF, DOCX, DOC, RTF, TXT/MD/TEX)
  // --------------------------------------------------------------------------
  let pdfJsLoader = null;
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfJsLoader) return pdfJsLoader;
    pdfJsLoader = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      s.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          resolve(window.pdfjsLib);
        } else {
          reject(new Error("PDF.js failed to initialize"));
        }
      };
      s.onerror = () => reject(new Error("Offline or CDN blocked"));
      document.head.appendChild(s);
    });
    return pdfJsLoader;
  }

  async function decompressBytes(bytes, format) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("DecompressionStream is not supported in this browser.");
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function extractDocxText(buffer) {
    const u8 = new Uint8Array(buffer);
    const view = new DataView(buffer);

    // Locate End of Central Directory (0x06054b50)
    let eocdOffset = -1;
    const minPos = Math.max(0, u8.length - 65557);
    for (let i = u8.length - 22; i >= minPos; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset < 0) throw new Error("Invalid .docx archive (ZIP header missing).");

    const cdCount = view.getUint16(eocdOffset + 10, true);
    let cdOffset = view.getUint32(eocdOffset + 16, true);

    let targetEntry = null;
    for (let idx = 0; idx < cdCount && cdOffset + 46 <= u8.length; idx++) {
      if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localOffset = view.getUint32(cdOffset + 42, true);
      const fileName = new TextDecoder().decode(u8.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
      if (fileName === "word/document.xml") {
        targetEntry = { method, compSize, localOffset };
        break;
      }
      cdOffset += 46 + nameLen + extraLen + commentLen;
    }
    if (!targetEntry) throw new Error("word/document.xml not found inside .docx.");

    const lh = targetEntry.localOffset;
    if (view.getUint32(lh, true) !== 0x04034b50) throw new Error("Corrupt local ZIP header in .docx.");
    const lhNameLen = view.getUint16(lh + 26, true);
    const lhExtraLen = view.getUint16(lh + 28, true);
    const dataStart = lh + 30 + lhNameLen + lhExtraLen;
    const rawSlice = u8.subarray(dataStart, dataStart + targetEntry.compSize);

    let xmlBytes;
    if (targetEntry.method === 0) {
      xmlBytes = rawSlice;
    } else if (targetEntry.method === 8) {
      xmlBytes = await decompressBytes(rawSlice, "deflate-raw");
    } else {
      throw new Error(`Unsupported ZIP compression method (${targetEntry.method}) in .docx.`);
    }

    const xmlStr = new TextDecoder("utf-8").decode(xmlBytes);
    const doc = new DOMParser().parseFromString(xmlStr, "application/xml");
    const paragraphs = Array.from(doc.getElementsByTagNameNS("*", "p"));
    const lines = paragraphs
      .map((p) =>
        Array.from(p.getElementsByTagNameNS("*", "t"))
          .map((t) => t.textContent || "")
          .join("")
          .trim()
      )
      .filter(Boolean);
    return lines.join("\n\n");
  }

  function extractLegacyDocText(buffer) {
    const u8 = new Uint8Array(buffer);
    // Extract readable ASCII runs & UTF-16LE runs from legacy binary .doc
    const latin = new TextDecoder("latin1").decode(u8);
    const asciiMatches = latin.match(/[A-Za-z0-9][A-Za-z0-9 ,.;:()'"%/?-]{25,}/g) || [];
    const cleaned = asciiMatches
      .filter((s) => !/(Microsoft|Word\.Document|Root Entry|Normal\.dotm|Times New Roman|Calibri|Cambria)/i.test(s))
      .map((s) => s.trim());
    const combined = cleaned.join(" ").replace(/\s+/g, " ").trim();
    if (combined.length < 40) {
      throw new Error("Could not extract readable text from legacy .doc binary. Try saving as .docx or .pdf.");
    }
    return combined;
  }

  function extractRtfText(raw) {
    return raw
      .replace(/\{\\(?:fonttbl|colortbl|stylesheet|info|pict|object)[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/gi, "")
      .replace(/\\par[d]?|\\line\b/g, "\n")
      .replace(/\\tab\b/g, " ")
      .replace(/\\'([0-9a-fA-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
      .replace(/\\u(-?\d+)\??/g, (_, code) => String.fromCharCode(parseInt(code, 10)))
      .replace(/\\[a-z]+-?\d* ?/gi, "")
      .replace(/[{}]/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function decodePdfLiteralStrings(content) {
    const chunks = [];
    const btBlocks = content.match(/BT[\s\S]*?ET/g) || [content];
    for (const block of btBlocks) {
      // Match (...) Tj or [(...) ...] TJ
      const strMatches = block.match(/\((?:\\.|[^\\()])*\)/g) || [];
      for (const lit of strMatches) {
        const inner = lit
          .slice(1, -1)
          .replace(/\\n/g, "\n")
          .replace(/\\r/g, " ")
          .replace(/\\t/g, " ")
          .replace(/\\([()\\])/g, "$1")
          .replace(/\\([0-7]{1,3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)));
        if (/[A-Za-z0-9]/.test(inner)) chunks.push(inner);
      }
    }
    return chunks.join(" ").replace(/\s+/g, " ").trim();
  }

  async function extractPdfFallback(buffer) {
    const u8 = new Uint8Array(buffer);
    // Decode as latin1 ONLY to locate ASCII markers; slice raw bytes directly from u8
    // so windows-1252 remapping of 0x80-0x9F never corrupts compressed stream bytes.
    let raw = "";
    for (let i = 0; i < u8.length; i++) raw += String.fromCharCode(u8[i]);

    const out = [];
    const markerRe = /<<([\s\S]*?)>>\s*stream\r?\n/g;
    let match;
    while ((match = markerRe.exec(raw)) !== null) {
      const dict = match[1];
      const dataStart = match.index + match[0].length;
      const endPos = raw.indexOf("endstream", dataStart);
      if (endPos < 0) break;

      let dataEnd = endPos;
      if (dataEnd > dataStart && u8[dataEnd - 1] === 10) dataEnd--;
      if (dataEnd > dataStart && u8[dataEnd - 1] === 13) dataEnd--;

      const streamBytes = u8.subarray(dataStart, dataEnd);
      try {
        let decodedBytes = streamBytes;
        if (/\/FlateDecode/i.test(dict)) {
          try {
            decodedBytes = await decompressBytes(streamBytes, "deflate");
          } catch (_) {
            decodedBytes = await decompressBytes(streamBytes, "deflate-raw");
          }
        }
        let decoded = "";
        for (let i = 0; i < decodedBytes.length; i++) decoded += String.fromCharCode(decodedBytes[i]);
        const txt = decodePdfLiteralStrings(decoded);
        if (txt.length > 15) out.push(txt);
      } catch (_) {
        // Skip non-text or unsupported stream filters
      }
      markerRe.lastIndex = endPos + 9;
    }
    return out.join("\n\n").trim();
  }

  async function extractPdfText(buffer) {
    try {
      const pdfjs = await loadPdfJs();
      const doc = await pdfjs.getDocument({ data: new Uint8Array(buffer) }).promise;
      const pages = [];
      for (let p = 1; p <= doc.numPages; p++) {
        const page = await doc.getPage(p);
        const content = await page.getTextContent();
        const text = content.items.map((it) => it.str).join(" ").replace(/\s+/g, " ").trim();
        if (text) pages.push(text);
      }
      const full = pages.join("\n\n").trim();
      if (full.length > 20) return full;
    } catch (_) {
      // Fall back to built-in offline PDF stream parser
    }
    const fallback = await extractPdfFallback(buffer);
    if (fallback.length < 20) {
      throw new Error("No extractable text found in PDF (it may be a scanned image PDF).");
    }
    return fallback;
  }

  async function parseUploadedFile(file) {
    const name = file.name || "paper";
    const ext = (name.split(".").pop() || "").toLowerCase();

    if (ext === "pdf") {
      const buf = await file.arrayBuffer();
      return { text: await extractPdfText(buf), tag: "PDF" };
    }
    if (ext === "docx") {
      const buf = await file.arrayBuffer();
      return { text: await extractDocxText(buf), tag: "DOCX" };
    }
    if (ext === "doc") {
      const buf = await file.arrayBuffer();
      return { text: extractLegacyDocText(buf), tag: "DOC" };
    }
    if (ext === "rtf") {
      const raw = await file.text();
      return { text: extractRtfText(raw), tag: "RTF" };
    }
    const text = await file.text();
    return { text, tag: ext.toUpperCase() || "TEXT" };
  }

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const statusEl = $("#uploadStatusMsg");
    let loaded = 0;

    for (const f of files) {
      if (statusEl) statusEl.textContent = `Parsing ${f.name}…`;
      try {
        const { text, tag } = await parseUploadedFile(f);
        state.activePack = "";
        state.papers.push({
          id: state.nextId++,
          title: f.name.replace(/\.[^.]+$/, ""),
          meta: `${tag} upload (${Math.max(1, Math.round(f.size / 1024))} KB)`,
          text: String(text || "").trim(),
          collapsed: false
        });
        loaded++;
      } catch (err) {
        toast(`${f.name}: ${err.message || "Could not parse file"}`);
      }
    }

    if (loaded > 0) {
      renderAllSections();
      toast(`Loaded ${loaded} file(s) successfully`);
    } else if (statusEl) {
      statusEl.textContent = "Supports PDF, Word (.docx / .doc), RTF, and plain text — or paste directly below.";
    }
  }

  // ---- Section 2: Summaries & Key Findings ----
  function renderSummariesSection() {
    const mount = $("#summariesMount");
    const A = state.analysis;
    if (!A || !A.docs.length) {
      mount.innerHTML = `<div class="card"><p class="mu">Add at least one paper with 40+ characters in Step 01 to generate summaries.</p></div>`;
      return;
    }

    const r = 20;
    const circ = 2 * Math.PI * r;

    mount.innerHTML = `
      <div class="card">
        <div class="toolbar" style="margin-bottom:10px">
          <div class="tile-strip" role="group" aria-label="Extraction Focus Mode">
            ${Object.entries(FOCUS_MODES)
              .map(
                ([k, m]) => `
              <button type="button" class="tile-btn ${state.focusMode === k ? "active" : ""}" data-focus="${k}" title="${esc(m.desc)}">
                ${m.icon}
                <span>${esc(m.label)}</span>
              </button>`
              )
              .join("")}
          </div>

          <div class="row">
            <span class="mu">Summary length:</span>
            <input type="range" id="lenSlider" min="1" max="7" value="${state.summaryLen}" style="width:140px">
            <span class="chip" style="margin:0">${state.summaryLen} sent.</span>
          </div>
        </div>
        <div class="mu">${esc(FOCUS_MODES[state.focusMode].desc)} · Click any keyword chip below to spotlight it.</div>
      </div>

      ${A.docs
        .map((d, idx) => {
          const sumIndices = getPaperSummaryIndices(d, state.summaryLen);
          const sumSents = sumIndices.map((i) => d.sentences[i]);
          const sumWords = sumSents.join(" ").split(/\s+/).filter(Boolean).length;
          const compression = Math.max(0, Math.min(99, Math.round(100 - (sumWords / Math.max(1, d.wordCount)) * 100)));
          const dashOffset = circ * (1 - compression / 100);

          const kwList = d.keywords.map((k) => k.word);
          const hlTerms = [
            ...kwList,
            ...(state.searchQuery.trim() ? [state.searchQuery.trim()] : []),
            ...(state.activeKeyword ? [state.activeKeyword] : [])
          ];
          const spotlight = state.searchQuery.trim() || state.activeKeyword;
          const maxScore = Math.max(...d.sentenceScores.map((s) => s.total), 0.001);
          const pinnedSet = state.pinnedSentences[d.id] || new Set();

          return `
            <article class="card card-hover" data-doc-id="${d.id}">
              <div class="card-header">
                <div>
                  <div class="row" style="gap:10px">
                    <span class="paper-index">P${idx + 1}</span>
                    <h3 class="card-title">${esc(d.title)}</h3>
                  </div>
                  <div class="mu" style="margin-top:4px">
                    ${d.meta ? `${esc(d.meta)} · ` : ""}${d.wordCount} words · ${d.sentences.length} sentences
                  </div>
                </div>
                <div class="ring-wrap" title="${compression}% text reduction">
                  <svg class="ring-svg" viewBox="0 0 50 50">
                    <circle class="ring-bg" cx="25" cy="25" r="${r}" />
                    <circle class="ring-fg" cx="25" cy="25" r="${r}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" />
                  </svg>
                  <div class="ring-label">
                    <strong>${compression}%</strong>
                    <span class="mu">condensed</span>
                  </div>
                </div>
              </div>

              <div class="summary-text">
                ${sumSents.map((s) => highlightText(s, hlTerms, spotlight)).join(" ")}
              </div>

              <div class="insight-grid">
                <div class="insight-box">
                  <h4>Proposed Method</h4>
                  <p>${highlightText(d.method, hlTerms, spotlight)}</p>
                </div>
                <div class="insight-box">
                  <h4>Key Findings</h4>
                  ${
                    d.findings.length
                      ? `<ul>${d.findings.map((f) => `<li>${highlightText(f, hlTerms, spotlight)}</li>`).join("")}</ul>`
                      : `<p class="mu">No explicit result sentence matched.</p>`
                  }
                </div>
                <div class="insight-box">
                  <h4>Limitations &amp; Outlook</h4>
                  <p>${highlightText(d.limitations, hlTerms, spotlight)}</p>
                </div>
              </div>

              <div class="row" style="justify-content:space-between;margin-top:10px">
                <div>
                  <span class="mu" style="margin-right:6px">Keywords:</span>
                  ${d.keywords
                    .slice(0, 7)
                    .map(
                      (k) =>
                        `<button type="button" class="chip clickable kw-chip ${state.activeKeyword === k.word ? "selected" : ""}" data-kw="${esc(k.word)}">${esc(k.word)}</button>`
                    )
                    .join("")}
                </div>
                <div>
                  ${
                    d.metrics.length
                      ? `<span class="mu" style="margin-right:4px">Metrics:</span>` +
                        d.metrics.map((m) => `<span class="chip metric">${esc(m)}</span>`).join("")
                      : ""
                  }
                </div>
              </div>

              <details style="margin-top:12px">
                <summary class="mu" style="cursor:pointer;font-weight:600">
                  Sentence Importance Inspector (${d.sentences.length} sentences · Pin to customize summary)
                </summary>
                ${d.sentenceScores
                  .map((item) => {
                    const inSum = sumIndices.includes(item.idx);
                    const isPinned = pinnedSet.has(item.idx);
                    const pct = Math.max(4, Math.round((item.total / maxScore) * 100));
                    return `
                      <div class="sent-row ${inSum ? "in-summary" : ""}">
                        <div>
                          <div style="font-size:13px">
                            <strong>S${item.idx + 1}:</strong> ${highlightText(item.text, hlTerms, spotlight)}
                          </div>
                          <div class="row" style="gap:8px;margin-top:4px">
                            <div class="bar-track" style="max-width:260px">
                              <div class="bar-fill" style="width:${pct}%"></div>
                            </div>
                            <span class="mu">score ${item.total.toFixed(2)} ${item.cues.length ? "· " + item.cues.join(", ") : ""}</span>
                          </div>
                        </div>
                        <button type="button" class="btn ${isPinned ? "" : "ghost"} sm pin-sent-btn" data-doc="${d.id}" data-sidx="${item.idx}">
                          ${isPinned ? "★ Pinned" : "☆ Pin"}
                        </button>
                      </div>
                    `;
                  })
                  .join("")}
              </details>
            </article>
          `;
        })
        .join("")}
    `;

    $("#lenSlider", mount).addEventListener("input", (e) => {
      state.summaryLen = Number(e.target.value);
      renderSummariesSection();
      renderReportSection();
    });

    $$("[data-focus]", mount).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.focusMode = btn.dataset.focus;
        refreshAnalyticsSections();
      });
    });

    $$(".kw-chip", mount).forEach((chip) => {
      chip.addEventListener("click", () => {
        const kw = chip.dataset.kw;
        state.activeKeyword = state.activeKeyword === kw ? "" : kw;
        renderSummariesSection();
      });
    });

    $$(".pin-sent-btn", mount).forEach((btn) => {
      btn.addEventListener("click", () => {
        const docId = Number(btn.dataset.doc);
        const sidx = Number(btn.dataset.sidx);
        if (!state.pinnedSentences[docId]) state.pinnedSentences[docId] = new Set();
        const set = state.pinnedSentences[docId];
        if (set.has(sidx)) {
          set.delete(sidx);
          toast("Sentence unpinned");
        } else {
          set.add(sidx);
          toast("Sentence pinned into summary");
        }
        renderSummariesSection();
        renderReportSection();
      });
    });
  }

  // ---- Section 3: Cross-Paper Comparison & Network ----
  function renderCompareSection() {
    const mount = $("#compareMount");
    const A = state.analysis;
    if (!A || !A.docs.length) {
      mount.innerHTML = `<div class="card"><p class="mu">Add at least one paper in Step 01 to compare.</p></div>`;
      return;
    }

    const D = A.docs;
    const totalWords = D.reduce((sum, d) => sum + d.wordCount, 0);
    const totalMetrics = D.reduce((sum, d) => sum + d.metrics.length, 0);

    const rowsSpec = [
      { key: "problem", label: "Problem / Context", get: (d) => d.problem },
      { key: "method", label: "Proposed Method", get: (d) => d.method },
      { key: "findings", label: "Key Findings", get: (d) => d.findings.join(" ") || "—" },
      { key: "metrics", label: "Quantitative Metrics", get: (d) => d.metrics.join(", ") || "—" },
      { key: "limitations", label: "Limitations / Trade-offs", get: (d) => d.limitations },
      { key: "keywords", label: "Top Keywords", get: (d) => d.keywords.slice(0, 5).map((k) => k.word).join(", ") }
    ];

    const sharedSet = A.commonThemes;

    mount.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="mu">Papers Analyzed</div>
          <div class="kpi-val" data-count-to="${D.length}">0</div>
        </div>
        <div class="kpi-card">
          <div class="mu">Total Corpus Words</div>
          <div class="kpi-val" data-count-to="${totalWords}">0</div>
        </div>
        <div class="kpi-card">
          <div class="mu">Shared Themes</div>
          <div class="kpi-val" data-count-to="${sharedSet.length}">0</div>
        </div>
        <div class="kpi-card">
          <div class="mu">Extracted Metrics</div>
          <div class="kpi-val" data-count-to="${totalMetrics}">0</div>
        </div>
      </div>

      <div class="card">
        <div class="toolbar" style="margin-bottom:10px">
          <h3 class="card-title">Side-by-Side Structured Comparison</h3>
          <label class="check-item" style="font-size:13px">
            <input type="checkbox" id="hlSharedChk" ${state.highlightShared ? "checked" : ""}>
            Highlight shared themes
          </label>
        </div>
        <div class="row" style="margin-bottom:12px;gap:6px">
          ${rowsSpec
            .map(
              (r) =>
                `<button type="button" class="btn ${state.cmpRows[r.key] ? "" : "ghost"} sm" data-cmp-row="${r.key}">${esc(r.label)}</button>`
            )
            .join("")}
        </div>
        <div class="scroll">
          <table>
            <thead>
              <tr>
                <th style="width:155px">Dimension</th>
                ${D.map((d, i) => `<th>P${i + 1}: ${esc(d.title)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${rowsSpec
                .filter((r) => state.cmpRows[r.key])
                .map(
                  (r) => `
                  <tr>
                    <th>${esc(r.label)}</th>
                    ${D.map((d) => {
                      const val = r.get(d);
                      return `<td>${state.highlightShared && sharedSet.length ? highlightText(val, sharedSet) : esc(val)}</td>`;
                    }).join("")}
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      ${
        D.length > 1
          ? `
          <div class="cmp-split">
            <div class="card">
              <h3 class="card-title" style="margin-bottom:4px">Cosine Similarity Network</h3>
              <p class="mu" style="margin-top:0">Click any paper node or edge to inspect lexical overlap.</p>
              ${buildSimilarityNetworkSVG(D, A.sim)}
              <div class="pair-inspector" id="pairInspector">
                ${renderPairInspectorHTML(D, A)}
              </div>
            </div>

            <div class="card">
              <h3 class="card-title" style="margin-bottom:4px">Similarity Matrix</h3>
              <p class="mu" style="margin-top:0">Warm beige tint indicates TF-IDF cosine similarity (0.00–1.00).</p>
              <div class="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Paper</th>
                      ${D.map((_, i) => `<th style="text-align:center">P${i + 1}</th>`).join("")}
                    </tr>
                  </thead>
                  <tbody>
                    ${A.sim
                      .map(
                        (row, i) => `
                      <tr>
                        <th>P${i + 1} <span class="mu">${esc(D[i].title.slice(0, 22))}${D[i].title.length > 22 ? "…" : ""}</span></th>
                        ${row
                          .map((val, j) => {
                            const alpha = i === j ? 0.22 : Math.max(0.05, Math.min(0.45, val * 0.65));
                            return `<td class="sim-cell" data-pair-i="${i}" data-pair-j="${j}" style="background:rgba(var(--ac-rgb), ${alpha.toFixed(2)})">${val.toFixed(2)}</td>`;
                          })
                          .join("")}
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>

              <div style="margin-top:14px">
                <strong style="font-size:13px">Shared Corpus Themes</strong>
                <div style="margin-top:6px">
                  ${
                    sharedSet.length
                      ? sharedSet.map((w) => `<span class="chip">${esc(w)}</span>`).join("")
                      : `<span class="mu">No terms shared across majority of papers yet.</span>`
                  }
                </div>
              </div>
            </div>
          </div>
        `
          : `<div class="card"><p class="mu">Add 2 or more papers to unlock the similarity network graph and matrix.</p></div>`
      }

      <div class="card">
        <h3 class="card-title" style="margin-bottom:10px">Top TF-IDF Keyword Weights</h3>
        <div class="insight-grid">
          ${D.map((d, i) => {
            const maxW = d.keywords[0]?.score || 1;
            return `
              <div class="insight-box">
                <h4>P${i + 1}: ${esc(d.title.slice(0, 34))}${d.title.length > 34 ? "…" : ""}</h4>
                ${d.keywords
                  .slice(0, 5)
                  .map(
                    (k) => `
                  <div class="row" style="justify-content:space-between;margin:6px 0 2px;font-size:12.5px">
                    <span>${esc(k.word)}</span>
                    <span class="mu">${k.score.toFixed(3)}</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill" style="width:${Math.max(8, Math.round((k.score / maxW) * 100))}%"></div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    animateCounters();

    $("#hlSharedChk", mount).addEventListener("change", (e) => {
      state.highlightShared = e.target.checked;
      renderCompareSection();
    });

    $$("[data-cmp-row]", mount).forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.cmpRow;
        state.cmpRows[key] = !state.cmpRows[key];
        renderCompareSection();
      });
    });

    $$("[data-node-idx]", mount).forEach((node) => {
      node.addEventListener("click", () => {
        const idx = Number(node.dataset.nodeIdx);
        state.selectedNodeIdx = idx;
        state.selectedPair = [idx, idx === 0 ? 1 : 0];
        renderCompareSection();
      });
    });

    $$("[data-edge-pair]", mount).forEach((edge) => {
      edge.addEventListener("click", () => {
        const [a, b] = edge.dataset.edgePair.split("-").map(Number);
        state.selectedPair = [a, b];
        state.selectedNodeIdx = a;
        $("#pairInspector", mount).innerHTML = renderPairInspectorHTML(D, A);
      });
    });

    $$(".sim-cell", mount).forEach((cell) => {
      cell.addEventListener("click", () => {
        const i = Number(cell.dataset.pairI);
        const j = Number(cell.dataset.pairJ);
        state.selectedPair = [i, j];
        state.selectedNodeIdx = i;
        $("#pairInspector", mount).innerHTML = renderPairInspectorHTML(D, A);
      });
    });
  }

  function buildSimilarityNetworkSVG(docs, sim) {
    const w = 480;
    const h = 300;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.34;
    const n = docs.length;

    const coords = docs.map((_, i) => {
      const angle = (2 * Math.PI * i) / n - Math.PI / 2;
      return {
        x: cx + radius * Math.cos(angle),
        y: cy + radius * Math.sin(angle)
      };
    });

    let edgesSvg = "";
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const score = sim[i][j];
        const sw = Math.max(1.4, score * 9);
        const op = Math.max(0.2, Math.min(0.85, score * 1.4));
        const mx = (coords[i].x + coords[j].x) / 2;
        const my = (coords[i].y + coords[j].y) / 2;
        edgesSvg += `
          <line class="net-edge" data-edge-pair="${i}-${j}"
            x1="${coords[i].x.toFixed(1)}" y1="${coords[i].y.toFixed(1)}"
            x2="${coords[j].x.toFixed(1)}" y2="${coords[j].y.toFixed(1)}"
            stroke-width="${sw.toFixed(1)}" stroke-opacity="${op.toFixed(2)}" />
          <text x="${mx.toFixed(1)}" y="${(my - 4).toFixed(1)}" text-anchor="middle"
            fill="var(--mu)" font-size="11" font-weight="700" style="pointer-events:none">${score.toFixed(2)}</text>
        `;
      }
    }

    const nodesSvg = docs
      .map((d, i) => {
        const isActive = i === state.selectedNodeIdx;
        const label = d.title.length > 18 ? d.title.slice(0, 17) + "…" : d.title;
        const dyLabel = coords[i].y > cy ? 38 : -30;
        return `
          <g class="net-node ${isActive ? "active" : ""}" data-node-idx="${i}">
            <circle cx="${coords[i].x.toFixed(1)}" cy="${coords[i].y.toFixed(1)}" r="22" />
            <text class="node-code" x="${coords[i].x.toFixed(1)}" y="${(coords[i].y + 4).toFixed(1)}" text-anchor="middle">P${i + 1}</text>
            <text x="${coords[i].x.toFixed(1)}" y="${(coords[i].y + dyLabel).toFixed(1)}" text-anchor="middle">${esc(label)}</text>
          </g>
        `;
      })
      .join("");

    return `<svg class="network-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Paper cosine similarity network">${edgesSvg}${nodesSvg}</svg>`;
  }

  function renderPairInspectorHTML(docs, A) {
    const [rawI, rawJ] = state.selectedPair;
    const i = Math.min(rawI, docs.length - 1);
    const j = Math.min(rawJ, docs.length - 1);
    const score = A.sim[i][j];
    const shared = A.pairShared[i][j] || [];
    if (i === j) {
      return `<strong>P${i + 1}: ${esc(docs[i].title)}</strong> — Top keywords: ${shared.map((w) => `<span class="chip">${esc(w)}</span>`).join("")}`;
    }
    return `
      <div><strong>Pair P${i + 1} ↔ P${j + 1}</strong> · Cosine similarity: <strong style="color:var(--ac)">${score.toFixed(3)}</strong></div>
      <div class="mu" style="margin-top:4px">${esc(docs[i].title)} &amp; ${esc(docs[j].title)}</div>
      <div style="margin-top:6px">Shared concepts: ${
        shared.length
          ? shared.map((w) => `<span class="chip">${esc(w)}</span>`).join("")
          : `<span class="mu">Low lexical overlap</span>`
      }</div>
    `;
  }

  // ---- Section 4: Structured Report Studio ----
  function generateMarkdownReport() {
    const A = state.analysis;
    const D = A.docs;
    const cfg = state.reportConfig;
    const sec = cfg.sections;
    const dateStr = new Date().toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

    let md = `# ${cfg.title || "Literature Review Report"}\n`;
    md += `_${cfg.subtitle ? cfg.subtitle + " · " : ""}Generated ${dateStr} · ${D.length} paper(s) analyzed_\n\n`;

    if (sec.overview) {
      md += `## 1. Executive Overview\n`;
      if (cfg.style === "executive") {
        md += `This executive brief synthesizes **${D.length}** research paper(s) totaling **${D.reduce((s, d) => s + d.wordCount, 0).toLocaleString()}** words using TF-IDF extractive NLP (${FOCUS_MODES[state.focusMode].label} focus).`;
      } else if (cfg.style === "notes") {
        md += `Concise study notes compiled across **${D.length}** paper(s) (${state.summaryLen} sentences per paper, ${FOCUS_MODES[state.focusMode].label} weighting).`;
      } else {
        md += `This literature review synthesizes **${D.length}** research paper(s) through corpus-wide TF-IDF weighting, cue-phrase scoring, and cosine vector comparison.`;
      }
      if (A.commonThemes.length) {
        md += ` Recurring themes across the corpus include **${A.commonThemes.slice(0, 7).join(", ")}**.`;
      }
      md += `\n\n`;
    }

    let sectionNum = sec.overview ? 2 : 1;

    if (sec.summaries) {
      md += `## ${sectionNum++}. Paper Summaries & Key Findings\n\n`;
      D.forEach((d, idx) => {
        const sumSents = getPaperSummaryIndices(d, state.summaryLen).map((i) => d.sentences[i]);
        md += `### ${idx + 1}. ${d.title}${d.meta ? ` (${d.meta})` : ""}\n`;
        md += `> ${sumSents.join(" ")}\n\n`;
        md += `- **Proposed Method:** ${d.method}\n`;
        md += `- **Key Findings:** ${d.findings.join(" ") || "—"}\n`;
        md += `- **Metrics Reported:** ${d.metrics.join(", ") || "—"}\n`;
        md += `- **Limitations / Outlook:** ${d.limitations}\n`;
        md += `- **Top Keywords:** ${d.keywords.slice(0, 6).map((k) => k.word).join(", ")}\n\n`;
      });
    }

    if (sec.comparison) {
      md += `## ${sectionNum++}. Comparative Matrix\n\n`;
      md += `| Paper | Words | Proposed Method | Key Metrics | Top Keywords |\n`;
      md += `|---|---|---|---|---|\n`;
      D.forEach((d, i) => {
        const safe = (t) => String(t).replace(/\|/g, "/").replace(/\n/g, " ");
        md += `| P${i + 1}: ${safe(d.title)} | ${d.wordCount} | ${safe(d.method.slice(0, 95))}${d.method.length > 95 ? "…" : ""} | ${safe(d.metrics.slice(0, 4).join(", ") || "—")} | ${safe(d.keywords.slice(0, 4).map((k) => k.word).join(", "))} |\n`;
      });
      md += `\n`;
    }

    if (sec.similarity && D.length > 1) {
      let best = [0, 1, -1];
      let low = [0, 1, 2];
      for (let i = 0; i < D.length; i++) {
        for (let j = i + 1; j < D.length; j++) {
          if (A.sim[i][j] > best[2]) best = [i, j, A.sim[i][j]];
          if (A.sim[i][j] < low[2]) low = [i, j, A.sim[i][j]];
        }
      }
      md += `## ${sectionNum++}. Cross-Paper Similarity Analysis\n`;
      md += `- **Closest Pair:** **${D[best[0]].title}** & **${D[best[1]].title}** (cosine similarity **${best[2].toFixed(2)}**; shared: ${A.pairShared[best[0]][best[1]].slice(0, 4).join(", ") || "none"})\n`;
      md += `- **Most Distinct Pair:** **${D[low[0]].title}** & **${D[low[1]].title}** (cosine similarity **${low[2].toFixed(2)}**)\n`;
      if (A.commonThemes.length) {
        md += `- **Shared Corpus Themes:** ${A.commonThemes.join(", ")}\n`;
      }
      md += `\n`;
    }

    if (sec.conclusion) {
      const unionKw = [...new Set(D.flatMap((d) => d.keywords.slice(0, 2).map((k) => k.word)))].slice(0, 8);
      md += `## ${sectionNum}. Synthesis & Conclusion\n`;
      md += `Across the ${D.length} analyzed paper(s), core research emphasis centers on **${unionKw.join(", ")}**. `;
      md += `The extracted methods and quantitative benchmarks above highlight complementary strengths and trade-offs; verify critical figures against primary full-text sources before final citation.\n`;
    }

    return md;
  }

  function renderMarkdownHTML(mdText) {
    const lines = mdText.split("\n");
    let html = "";
    let tableRows = [];
    let inList = false;

    const inlineFmt = (s) =>
      esc(s)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/_(.+?)_/g, "<em>$1</em>");

    const flush = () => {
      if (tableRows.length) {
        const cleanRows = tableRows.filter((r) => !/^\|[\s-|]+\|$/.test(r.trim()));
        html += `<div class="scroll"><table>`;
        cleanRows.forEach((row, rIdx) => {
          const cells = row.split("|").slice(1, -1);
          html += `<tr>${cells
            .map((c) => `<${rIdx === 0 ? "th" : "td"}>${inlineFmt(c.trim())}</${rIdx === 0 ? "th" : "td"}>`)
            .join("")}</tr>`;
        });
        html += `</table></div>`;
        tableRows = [];
      }
      if (inList) {
        html += `</ul>`;
        inList = false;
      }
    };

    lines.forEach((line) => {
      if (line.trim().startsWith("|")) {
        tableRows.push(line);
        return;
      }
      flush();
      const heading = line.match(/^(#{1,3})\s+(.*)/);
      if (heading) {
        const lvl = heading[1].length;
        html += `<h${lvl}>${inlineFmt(heading[2])}</h${lvl}>`;
      } else if (line.startsWith("> ")) {
        html += `<blockquote>${inlineFmt(line.slice(2))}</blockquote>`;
      } else if (line.startsWith("- ")) {
        if (!inList) {
          html += `<ul>`;
          inList = true;
        }
        html += `<li>${inlineFmt(line.slice(2))}</li>`;
      } else if (line.trim()) {
        html += `<p>${inlineFmt(line)}</p>`;
      }
    });

    flush();
    return html;
  }

  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function renderReportSection() {
    const mount = $("#reportMount");
    const A = state.analysis;
    if (!A || !A.docs.length) {
      mount.innerHTML = `<div class="card"><p class="mu">Add at least one paper in Step 01 to generate a structured report.</p></div>`;
      return;
    }

    const cfg = state.reportConfig;
    const mdText = generateMarkdownReport();

    mount.innerHTML = `
      <div class="report-layout">
        <aside class="card report-sidebar noprint">
          <h3 class="card-title" style="margin-bottom:10px">Customize Report</h3>

          <label class="mu" style="display:block;margin-bottom:4px">Report Title</label>
          <input type="text" id="repTitleInput" value="${esc(cfg.title)}" style="margin-bottom:10px">

          <label class="mu" style="display:block;margin-bottom:4px">Subtitle / Author</label>
          <input type="text" id="repSubInput" value="${esc(cfg.subtitle)}" style="margin-bottom:12px">

          <label class="mu" style="display:block;margin-bottom:6px">Tone &amp; Format</label>
          <div class="tile-strip" style="margin-bottom:14px">
            ${[
              ["academic", "Academic"],
              ["executive", "Executive"],
              ["notes", "Study Notes"]
            ]
              .map(
                ([val, lbl]) => `
              <button type="button" class="tile-btn ${cfg.style === val ? "active" : ""}" data-rep-style="${val}" style="flex:1;min-width:74px;padding:9px 8px">
                <span>${lbl}</span>
              </button>`
              )
              .join("")}
          </div>

          <strong style="font-size:13px">Included Sections</strong>
          <div class="check-list">
            ${[
              ["overview", "1. Executive Overview"],
              ["summaries", "2. Paper Summaries & Findings"],
              ["comparison", "3. Comparative Matrix"],
              ["similarity", "4. Similarity Analysis"],
              ["conclusion", "5. Synthesis & Conclusion"]
            ]
              .map(
                ([key, label]) => `
              <label class="check-item">
                <input type="checkbox" data-rep-sec="${key}" ${cfg.sections[key] ? "checked" : ""}>
                <span>${label}</span>
              </label>
            `
              )
              .join("")}
          </div>

          <hr style="border:0;border-top:1px solid var(--bd);margin:14px 0">

          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn" id="copyMdBtn">Copy Markdown →</button>
            <button type="button" class="btn soft" id="dlMdBtn">Download .md</button>
            <button type="button" class="btn soft" id="dlHtmlBtn">Download .html</button>
            <button type="button" class="btn ghost" id="printPdfBtn">Print / Save PDF</button>
          </div>
        </aside>

        <section class="card report-paper" id="reportPreview">
          ${renderMarkdownHTML(mdText)}
        </section>
      </div>
    `;

    const refreshPreview = () => {
      $("#reportPreview", mount).innerHTML = renderMarkdownHTML(generateMarkdownReport());
    };

    $("#repTitleInput", mount).addEventListener("input", (e) => {
      cfg.title = e.target.value;
      refreshPreview();
    });
    $("#repSubInput", mount).addEventListener("input", (e) => {
      cfg.subtitle = e.target.value;
      refreshPreview();
    });

    $$("[data-rep-style]", mount).forEach((btn) => {
      btn.addEventListener("click", () => {
        cfg.style = btn.dataset.repStyle;
        $$("[data-rep-style]", mount).forEach((b) => b.classList.toggle("active", b === btn));
        refreshPreview();
      });
    });

    $$("[data-rep-sec]", mount).forEach((chk) => {
      chk.addEventListener("change", () => {
        cfg.sections[chk.dataset.repSec] = chk.checked;
        refreshPreview();
      });
    });

    $("#copyMdBtn", mount).addEventListener("click", () => {
      const md = generateMarkdownReport();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(() => toast("Markdown copied to clipboard!"));
      } else {
        toast("Clipboard unavailable; use Download .md instead.");
      }
    });

    $("#dlMdBtn", mount).addEventListener("click", () => {
      downloadBlob("paperlens-report.md", generateMarkdownReport(), "text/markdown;charset=utf-8");
      toast("Downloaded paperlens-report.md");
    });

    $("#dlHtmlBtn", mount).addEventListener("click", () => {
      const bodyHtml = renderMarkdownHTML(generateMarkdownReport());
      const doc = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(cfg.title)}</title><style>body{font:15px/1.7 system-ui,-apple-system,sans-serif;max-width:860px;margin:48px auto;padding:0 24px;color:#261f18;background:#fffdf9}h1,h2{font-family:Georgia,serif;color:#8b5e3c}h2{border-bottom:1.5px solid #efe4d4;padding-bottom:6px;margin-top:28px}blockquote{border-left:3px solid #8b5e3c;margin:14px 0;padding:8px 16px;background:#f9f4eb}table{border-collapse:collapse;width:100%;margin:16px 0}th,td{border:1px solid #e5dac9;padding:9px 12px;text-align:left}th{background:#f9f4eb}</style></head><body>${bodyHtml}</body></html>`;
      downloadBlob("paperlens-report.html", doc, "text/html;charset=utf-8");
      toast("Downloaded standalone HTML report");
    });

    $("#printPdfBtn", mount).addEventListener("click", () => window.print());
  }

  // --------------------------------------------------------------------------
  // 8. Initialization, Scroll-Spy & Global Controls
  // --------------------------------------------------------------------------
  function setupScrollSpy() {
    const sections = $$("[data-section]");
    const links = $$(".nav-link");
    const fab = $("#fabTopBtn");

    const setActive = (id) => {
      links.forEach((l) => l.classList.toggle("active", l.dataset.target === id));
    };

    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }

    window.addEventListener(
      "scroll",
      () => {
        if (fab) fab.classList.toggle("show", window.scrollY > 360);
      },
      { passive: true }
    );
  }

  function init() {
    renderAllSections();
    setupScrollSpy();

    // Smooth scroll navigation for navbar links, feature cards, and section CTAs
    $$("[data-target], [data-scroll-to]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const targetId = el.dataset.target || el.dataset.scrollTo;
        if (!targetId) return;
        e.preventDefault();
        scrollToSection(targetId);
      });
    });

    $("#heroStartBtn").addEventListener("click", () => scrollToSection("sec-papers"));
    $("#heroJumpReportBtn").addEventListener("click", () => scrollToSection("sec-report"));
    $("#analyzeScrollBtn").addEventListener("click", () => runPipelineAndScroll());
    $("#fabTopBtn").addEventListener("click", () => scrollToSection("sec-hero"));

    // Real-time search across papers and summaries
    $("#globalSearchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderPapersSection();
      renderSummariesSection();
    });
  }

  init();
})();
