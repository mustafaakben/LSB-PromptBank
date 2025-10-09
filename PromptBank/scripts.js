/* scripts.js */

/* =========================
   1) Utilities
========================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/**
 * Shuffle array using Fisher-Yates algorithm
 * Creates a new shuffled copy without modifying the original
 */
function shuffleArray(array) {
  if (!Array.isArray(array)) {
    console.warn('shuffleArray: Input is not an array');
    return array;
  }

  // Create a copy to avoid mutating the original
  const shuffled = [...array];

  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

/* =========================
   1b) Search helpers
========================= */
function normalizeSearchText(text) {
  if (text === null || text === undefined) {
    return "";
  }

  try {
    return String(text)
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");
  } catch (error) {
    console.warn("normalizeSearchText: Failed to normalize input", error);
    return "";
  }
}

function tokenizeSearchQuery(query) {
  const normalized = normalizeSearchText(query);
  if (!normalized) {
    return [];
  }

  return normalized
    .split(" ")
    .map(term => term.trim())
    .filter(Boolean);
}

function normalizeCategoryValue(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().toLowerCase();
}

function capitalize(text) {
  if (!text || typeof text !== "string") {
    return "";
  }

  return text.charAt(0).toUpperCase() + text.slice(1);
}

function debounce(callback, delay = 150) {
  if (typeof callback !== "function") {
    throw new TypeError("debounce: callback must be a function");
  }

  let timerId;
  const scope = typeof window !== "undefined"
    ? window
    : (typeof globalThis !== "undefined" ? globalThis : { setTimeout, clearTimeout });

  function debounced(...args) {
    if (timerId) {
      scope.clearTimeout(timerId);
    }

    timerId = scope.setTimeout(() => {
      timerId = undefined;
      callback.apply(this, args);
    }, delay);
  }

  debounced.cancel = () => {
    if (timerId) {
      scope.clearTimeout(timerId);
      timerId = undefined;
    }
  };

  return debounced;
}
/* =========================
   1a) Modal controller
========================= */
class PromptModal {
  constructor() {
    this.overlay = document.getElementById("promptModal");
    this.container = this.overlay ? this.overlay.querySelector(".modal-container") : null;
    this.titleEl = this.overlay ? this.overlay.querySelector(".modal-title") : null;
    this.descEl = this.overlay ? this.overlay.querySelector(".modal-description") : null;
    this.placeholderForm = this.overlay ? this.overlay.querySelector("#placeholderForm") : null;
    this.previewEl = this.overlay ? this.overlay.querySelector("#promptText") : null;
    this.closeBtn = this.overlay ? this.overlay.querySelector(".modal-close") : null;
    this.cancelBtn = document.getElementById("modalCancel");
    this.sendBtn = document.getElementById("sendToChatGPT");
    this.liveRegion = this.overlay ? this.overlay.querySelector("#modalAnnouncement") : null;

    this.isOpen = false;
    this.state = {
      currentPrompt: null,
      previousFocus: null,
      originalPrompt: "",
      customizedPrompt: ""
    };

    this.placeholders = [];

    this.focusableSelectors = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "textarea:not([disabled])",
      "select:not([disabled])",
      "[tabindex]:not([tabindex='-1'])"
    ].join(",");

    this._handleKeydown = this._handleKeydown.bind(this);
    this._handleOverlayClick = this._handleOverlayClick.bind(this);
    this._handlePreviewInput = this._handlePreviewInput.bind(this);

    if (!this.overlay || !this.container) {
      console.warn("PromptModal: Modal elements not found in DOM");
      return;
    }

    this.previewEl?.addEventListener("input", this._handlePreviewInput);
    this.closeBtn?.addEventListener("click", () => this.close());
    this.cancelBtn?.addEventListener("click", () => this.close());
    this.overlay.addEventListener("mousedown", this._handleOverlayClick);
    this.sendBtn?.addEventListener("click", () => this._handleSubmit());
  }

  open(promptData = {}) {
    if (!this.overlay) {
      return false;
    }

    if (this.isOpen) {
      console.warn("PromptModal: Attempted to open modal while already open");
      return false;
    }

    try {
      this.isOpen = true;
      this.state.currentPrompt = promptData;
      this.state.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

      this.overlay.classList.add("is-open");
      this.overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      document.addEventListener("keydown", this._handleKeydown, true);

      this._setInitialContent(promptData);
      this._focusFirstElement();
      const titleSuffix = promptData?.title ? ` for ${promptData.title}` : "";
      this._announce(`Prompt preview opened${titleSuffix}`);
      return true;
    } catch (error) {
      console.error("PromptModal: Failed to open modal", error);
      this.isOpen = false;
      this.overlay.classList.remove("is-open");
      this.overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", this._handleKeydown, true);
      return false;
    }
  }

  close() {
    if (!this.overlay || !this.isOpen) {
      return;
    }

    this.isOpen = false;
    this.overlay.classList.remove("is-open");
    this.overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", this._handleKeydown, true);

    const previousFocus = this.state.previousFocus;
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }

    this.state.currentPrompt = null;
    this.state.previousFocus = null;
    this.state.originalPrompt = "";
    this.state.customizedPrompt = "";
    this._resetContent();
    this._announce("Prompt preview closed");
  }

  setDescription(text) {
    if (this.descEl) {
      this.descEl.textContent = text || "";
    }
  }

  setTitle(text) {
    if (this.titleEl) {
      this.titleEl.textContent = text || "";
    }
  }

  _setInitialContent(promptData) {
    const originalPrompt = promptData?.prompt || "";
    this.state.originalPrompt = originalPrompt;
    this.state.customizedPrompt = originalPrompt;

    this.setTitle(promptData?.title || "");
    this.setDescription(promptData?.desc || "");

    try {
      this.placeholders = this._extractPlaceholders(originalPrompt);
      this._renderPlaceholderInputs();
    } catch (error) {
      console.error("PromptModal: Failed to process placeholders", error);
      this.placeholders = [];
      if (this.placeholderForm) {
        this.placeholderForm.innerHTML = "";
        this.placeholderForm.setAttribute("hidden", "hidden");
      }
    }

    this._writePreview(this.state.customizedPrompt, false);
    this._refreshPlaceholderRenderValues(this.state.customizedPrompt);
  }

  _resetContent() {
    if (this.placeholderForm) {
      this.placeholderForm.innerHTML = "";
    }

    if (this.previewEl) {
      this.previewEl.value = "";
    }

    this.setTitle("");
    this.setDescription("");
    if (this.container) {
      this.container.removeAttribute("tabindex");
    }
    this.placeholders = [];
    if (this.liveRegion) {
      this.liveRegion.textContent = "";
    }
  }

  _extractPlaceholders(text) {
    if (!text || typeof text !== "string") {
      return [];
    }

    const pattern = /(\{\{[^{}]+\}\}|\[[^\]]+\]|\{[^{}]+\}|<[^<>]+>)/g;
    const placeholders = [];
    const seen = new Set();
    let match;

    while ((match = pattern.exec(text)) !== null) {
      const token = match[0];
      if (!this._isMatchingPlaceholderPair(token)) {
        console.warn("PromptModal: Placeholder delimiters appear mismatched", token);
      }

      const trimmed = token.replace(/^[\[{<]+/, "").replace(/[\]}>]+$/, "").trim();
      if (!trimmed) {
        console.warn("PromptModal: Ignoring empty placeholder token", token);
        continue;
      }

      const normalized = trimmed.toLowerCase();
      if (seen.has(normalized)) {
        continue;
      }
      seen.add(normalized);

      const id = this._buildPlaceholderId(normalized, placeholders.length);
      const label = this._formatPlaceholderLabel(trimmed);

      const type = trimmed.includes("\n") || trimmed.length > 80 ? "textarea" : "text";

      placeholders.push({
        id,
        key: normalized,
        original: token,
        label,
        value: "",
        required: false,
        type,
        placeholder: "",
        renderedValue: token,
        matchIndex: match.index,
        lastIndexHint: match.index
      });
    }

    if (!placeholders.length) {
      console.info("PromptModal: No placeholders detected in prompt");
    }

    return placeholders;
  }

  _buildPlaceholderId(normalizedKey, index) {
    const slug = normalizedKey.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const base = slug || `field-${index + 1}`;
    return `placeholder-${base}-${index + 1}`;
  }

  _formatPlaceholderLabel(raw) {
    const cleaned = raw
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleaned) {
      return "Details";
    }

    const lower = cleaned.toLowerCase();
    if (lower === cleaned) {
      return cleaned.replace(/\b\w/g, ch => ch.toUpperCase());
    }

    if (/^[A-Z0-9_ ]+$/.test(raw)) {
      return cleaned.toLowerCase().replace(/\b\w/g, ch => ch.toUpperCase());
    }

    return cleaned;
  }

  _isMatchingPlaceholderPair(token) {
    if (!token || typeof token !== "string") {
      return false;
    }

    const opening = token[0];
    const closing = token[token.length - 1];
    const pairs = {
      "[": "]",
      "{": "}",
      "<": ">"
    };

    if (token.startsWith("{{") && token.endsWith("}}")) {
      return true;
    }

    return pairs[opening] === closing;
  }

  _renderPlaceholderInputs() {
    if (!this.placeholderForm) {
      return;
    }

    this.placeholderForm.innerHTML = "";

    if (!this.placeholders.length) {
      this.placeholderForm.setAttribute("hidden", "hidden");
      return;
    }

    this.placeholderForm.removeAttribute("hidden");

    const fragment = document.createDocumentFragment();

    this.placeholders.forEach((placeholder, index) => {
      const field = document.createElement("div");
      field.className = "placeholder-field";
      field.dataset.placeholderIndex = String(index);

      const label = document.createElement("label");
      label.className = "placeholder-label";
      label.setAttribute("for", placeholder.id);
      label.textContent = placeholder.label;
      if (placeholder.required) {
        const requiredMark = document.createElement("span");
        requiredMark.className = "placeholder-required";
        requiredMark.setAttribute("aria-hidden", "true");
        requiredMark.textContent = "*";
        label.append(" ");
        label.append(requiredMark);
      }

      const input = placeholder.type === "textarea"
        ? document.createElement("textarea")
        : document.createElement("input");

      input.id = placeholder.id;
      input.name = placeholder.id;
      input.className = placeholder.type === "textarea"
        ? "placeholder-textarea"
        : "placeholder-input";
      input.setAttribute("data-placeholder-token", placeholder.original);
      if (placeholder.type !== "textarea") {
        input.type = "text";
      } else {
        input.rows = 3;
      }

      if (placeholder.placeholder) {
        input.placeholder = placeholder.placeholder;
      }

      if (placeholder.required) {
        input.required = true;
      }

      if (placeholder.value) {
        input.value = placeholder.value;
      }

      input.addEventListener("input", (event) => {
        const targetEl = event.target;
        if (targetEl instanceof HTMLInputElement || targetEl instanceof HTMLTextAreaElement) {
          this._handlePlaceholderInput(placeholder.id, targetEl.value);
        }
      });

      field.append(label, input);

      if (placeholder.placeholder) {
        const hint = document.createElement("p");
        hint.className = "placeholder-hint";
        hint.id = `${placeholder.id}-hint`;
        hint.textContent = placeholder.placeholder;
        input.setAttribute("aria-describedby", hint.id);
        field.append(hint);
      }

      placeholder.element = input;
      fragment.append(field);
    });

    this.placeholderForm.append(fragment);
  }

  _handlePlaceholderInput(placeholderId, value) {
    const target = this.placeholders.find(item => item.id === placeholderId);
    if (!target) {
      return;
    }

    const sanitized = this._sanitizeInputValue(value);
    target.value = sanitized;

    const replacement = sanitized.trim().length ? sanitized : target.original;
    const sourceText = typeof this.state.customizedPrompt === "string"
      ? this.state.customizedPrompt
      : this.state.originalPrompt;

    const nextText = this._replacePlaceholderInText(sourceText, target, replacement);
    this.state.customizedPrompt = nextText;
    target.renderedValue = replacement;

    this._writePreview(nextText);
    this._refreshPlaceholderRenderValues(nextText);
  }

  _replacePlaceholderInText(text, placeholder, replacement) {
    if (typeof text !== "string") {
      return typeof replacement === "string" ? replacement : "";
    }

    const candidates = [];
    if (placeholder.renderedValue) {
      candidates.push(placeholder.renderedValue);
    }
    if (placeholder.original && !candidates.includes(placeholder.original)) {
      candidates.push(placeholder.original);
    }

    for (const candidate of candidates) {
      if (!candidate) {
        continue;
      }

      const index = this._findPlaceholderIndex(text, candidate, placeholder);
      if (index !== -1) {
        const before = text.slice(0, index);
        const after = text.slice(index + candidate.length);
        placeholder.lastIndexHint = index;
        return `${before}${replacement}${after}`;
      }
    }

    console.warn("PromptModal: Unable to locate placeholder token for replacement", placeholder);
    return text;
  }

  _findPlaceholderIndex(text, token, placeholder) {
    if (!token || typeof text !== "string") {
      return -1;
    }

    const hints = [
      typeof placeholder.lastIndexHint === "number" ? placeholder.lastIndexHint : undefined,
      typeof placeholder.matchIndex === "number" ? placeholder.matchIndex : undefined,
      0
    ];

    for (const hint of hints) {
      if (typeof hint !== "number" || Number.isNaN(hint)) {
        continue;
      }

      const clampedHint = Math.min(Math.max(hint, 0), Math.max(text.length - token.length, 0));
      const idx = text.indexOf(token, clampedHint);
      if (idx !== -1) {
        return idx;
      }
    }

    return text.indexOf(token);
  }

  _writePreview(value, preserveScroll = true) {
    if (!this.previewEl) {
      return;
    }

    const nextValue = typeof value === "string" ? value : "";
    const currentScroll = this.previewEl.scrollTop;
    this.previewEl.value = nextValue;
    this.previewEl.scrollTop = preserveScroll ? currentScroll : 0;
  }

  _refreshPlaceholderRenderValues(text) {
    if (!Array.isArray(this.placeholders) || !this.placeholders.length) {
      return;
    }

    const source = typeof text === "string" ? text : "";

    this.placeholders.forEach(placeholder => {
      const candidateFromInput = placeholder.value && placeholder.value.trim().length
        ? placeholder.value
        : placeholder.original;

      const searchOrder = [candidateFromInput, placeholder.renderedValue, placeholder.original].filter(Boolean);

      let matchedToken = placeholder.original;
      let matchedIndex = -1;

      for (const candidate of searchOrder) {
        if (!candidate) {
          continue;
        }
        const idx = this._findPlaceholderIndex(source, candidate, placeholder);
        if (idx !== -1) {
          matchedToken = candidate;
          matchedIndex = idx;
          break;
        }
      }

      if (matchedIndex !== -1) {
        placeholder.renderedValue = matchedToken;
        placeholder.lastIndexHint = matchedIndex;
      } else {
        placeholder.renderedValue = matchedToken;
        placeholder.lastIndexHint = undefined;
      }
    });
  }

  _handlePreviewInput(event) {
    const target = event?.target;
    const isTextArea = typeof HTMLTextAreaElement === "undefined"
      ? target?.tagName === "TEXTAREA"
      : target instanceof HTMLTextAreaElement;

    if (!isTextArea) {
      return;
    }

    const value = typeof target.value === "string" ? target.value : "";
    this.state.customizedPrompt = value;
    this._refreshPlaceholderRenderValues(value);
  }

  _sanitizeInputValue(value) {
    if (typeof value !== "string") {
      return "";
    }

    return value.replace(/\r\n?/g, "\n");
  }

  _escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  getCustomizedPrompt() {
    return this.state.customizedPrompt || this.state.originalPrompt || "";
  }

  _announce(message) {
    if (!this.liveRegion) {
      return;
    }

    this.liveRegion.textContent = "";

    if (!message) {
      return;
    }

    window.requestAnimationFrame(() => {
      this.liveRegion.textContent = message;
    });
  }

  _handleOverlayClick(event) {
    if (!this.isOpen || !this.overlay) {
      return;
    }

    if (event.target === this.overlay) {
      this.close();
    }
  }

  _handleSubmit() {
    if (!this.isOpen) {
      return;
    }

    const promptText = this.getCustomizedPrompt();

    try {
      const url = buildChatUrl(promptText);
      const opened = openChatWindow(url);

      if (!opened) {
        console.warn("PromptModal: Browser blocked the ChatGPT popup");
        window.location.href = url;
        return;
      }

      this.close();
    } catch (error) {
      console.error("PromptModal: Failed to open ChatGPT", error);
    }
  }

  _handleKeydown(event) {
    if (!this.isOpen) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      this.close();
      return;
    }

    if (event.key === "Tab") {
      this._trapFocus(event);
    }
  }

  _trapFocus(event) {
    if (!this.container) {
      return;
    }

    const focusable = this._getFocusableElements();
    if (!focusable.length) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    }
  }

  _focusFirstElement() {
    const focusable = this._getFocusableElements();
    if (focusable.length) {
      focusable[0].focus();
    } else if (this.container) {
      this.container.setAttribute("tabindex", "-1");
      this.container.focus();
    }
  }

  _getFocusableElements() {
    if (!this.container) {
      return [];
    }

    return Array.from(this.container.querySelectorAll(this.focusableSelectors)).filter(el => {
      const isHidden = el.offsetParent === null && el !== document.activeElement;
      return !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden") && !isHidden;
    });
  }
}

const promptModal = new PromptModal();

/** Build a deep link that opens ChatGPT with a prefilled prompt. */
function buildChatUrl(prompt) {
  const base = "https://chatgpt.com/";

  const normalized = String(prompt ?? "")
    .replace(/\r\n?/g, "\n");

  const runs = normalized.match(/`+/g) || [];
  const maxRun = runs.reduce((max, run) => Math.max(max, run.length), 0);
  const fence = "`".repeat(Math.max(3, maxRun + 1));
  const fencedPrompt = `${fence}\n${normalized}\n${fence}`;

  return `${base}?prompt=${encodeURIComponent(fencedPrompt)}`;
}

function openChatWindow(url) {
  try {
    const newWindow = window.open("", "_blank");

    if (!newWindow) {
      return false;
    }

    try {
      newWindow.opener = null;
    } catch (openerError) {
      console.warn("openChatWindow: Unable to clear window.opener", openerError);
    }

    newWindow.location.href = url;
    return true;
  } catch (error) {
    console.error("openChatWindow: Failed to open new window", error);
    return false;
  }
}

function setupScrollToTopButton() {
  const button = document.getElementById("scrollTopButton");
  if (!button || typeof window === "undefined") {
    return;
  }

  const threshold = 320;

  const getScrollBehavior = () => {
    try {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
    } catch (error) {
      console.warn('setupScrollToTopButton: Unable to read prefers-reduced-motion', error);
      return "smooth";
    }
  };

  const toggleVisibility = () => {
    const shouldShow = window.scrollY > threshold;
    button.classList.toggle("is-visible", shouldShow);
  };

  const handleClick = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  };

  let ticking = false;

  const onScroll = () => {
    if (ticking) {
      return;
    }
    window.requestAnimationFrame(() => {
      toggleVisibility();
      ticking = false;
    });
    ticking = true;
  };

  button.addEventListener("click", handleClick);
  document.addEventListener("scroll", onScroll, { passive: true });
  toggleVisibility();
}

/** Create a pill element for a faux attachment. */
function createAttachmentPill(label) {
  const li = document.createElement("li");
  li.className = "file-pill";

  const icon = document.createElement("span");
  icon.className = "file-icon";
  icon.setAttribute("aria-hidden", "true");

  // Tiny heuristic for icon glyph
  const lower = label.toLowerCase();
  icon.textContent =
    lower.endsWith(".pdf") ? "📄" :
    lower.endsWith(".ppt") || lower.endsWith(".pptx") ? "📊" :
    lower.endsWith(".doc") || lower.endsWith(".docx") ? "📝" :
    lower.endsWith(".txt") ? "📄" :
    lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg") ? "🖼️" :
    "📎";

  const text = document.createElement("span");
  text.textContent = label;

  li.append(icon, text);
  return li;
}

/** Sync aria-selected and .is-active across both chip bars. */
function setActiveFilter(chipsAll, filter) {
  chipsAll.forEach(chip => {
    const on = chip.dataset.filter === filter;
    chip.classList.toggle("is-active", on);
    chip.setAttribute("aria-selected", String(on));
  });
}

/** Update the "X results" live region. */
function updateResultsCount(el, summaryOrCount, legacyFilter) {
  if (!el) {
    return;
  }

  if (typeof summaryOrCount === "number") {
    const filter = normalizeCategoryValue(legacyFilter) || "all";
    const label = filter === "all"
      ? "All prompts"
      : `${capitalize(filter)} prompts`;
    el.textContent = `${summaryOrCount} ${summaryOrCount === 1 ? "result" : "results"} - ${label}`;
    el.setAttribute("data-search-active", "false");
    el.removeAttribute("data-search-query");
    return;
  }

  const summary = summaryOrCount && typeof summaryOrCount === "object" ? summaryOrCount : {};

  const count = typeof summary.count === "number" ? summary.count : 0;
  const filter = normalizeCategoryValue(summary.filter) || "all";
  const label = filter === "all" ? "All prompts" : `${capitalize(filter)} prompts`;
  const displayQuerySource = typeof summary.displayQuery === "string"
    ? summary.displayQuery
    : (typeof summary.searchQuery === "string" ? summary.searchQuery : "");
  const displayQuery = displayQuerySource.trim();
  const isSearchActive = Boolean(summary.isSearchActive) && displayQuery.length > 0;
  const totalAvailable = typeof summary.totalAvailable === "number" ? summary.totalAvailable : count;

  const parts = [];

  if (isSearchActive) {
    if (totalAvailable && totalAvailable !== count) {
      parts.push(`${count} of ${totalAvailable} results for "${displayQuery}"`);
    } else {
      parts.push(`${count} ${count === 1 ? "result" : "results"} for "${displayQuery}"`);
    }
  } else {
    parts.push(`${count} ${count === 1 ? "result" : "results"}`);
  }

  if (label) {
    parts.push(`- ${label}`);
  }

  el.textContent = parts.join(" ");
  el.setAttribute("data-search-active", isSearchActive ? "true" : "false");
  if (isSearchActive && displayQuery) {
    el.setAttribute("data-search-query", displayQuery);
  } else {
    el.removeAttribute("data-search-query");
  }
}

/* =========================
   2) Data (prompts)
   - category: "study" | "career" | "life"
   - attachments: optional array of filenames
   - prompt: prefilled chat prompt string
========================= */

// load from data.js and
const DATA = window.PROMPTS;

let searchControllerInstance = null;
let filterControlsRef = null;
let isInitialLoad = true; // Track if this is the first render for animations
const searchUiRefs = {
  input: null,
  clearButton: null,
  container: null,
  debounceHandler: null,
  sync: null,
  clear: null
};

/** Get unique categories from data, excluding empty/null values */
function getUniqueCategories(data) {
  try {
    // Input validation - handle null, undefined, and non-array inputs
    if (!data || !Array.isArray(data)) {
      console.warn('getUniqueCategories: Invalid data provided, expected array but got:', typeof data);
      return [];
    }

    if (data.length === 0) {
      console.warn('getUniqueCategories: Empty data array provided');
      return [];
    }

    const categories = new Set();
    let validItemCount = 0;
    let invalidCategoryCount = 0;
    
    data.forEach((item, index) => {
      // Handle null, undefined, and malformed items
      if (!item || typeof item !== 'object') {
        console.warn(`getUniqueCategories: Invalid item at index ${index}:`, item);
        return;
      }

      validItemCount++;

      // Handle null, undefined, and empty category values
      if (item.category !== null && 
          item.category !== undefined && 
          typeof item.category === 'string' && 
          item.category.trim() !== '') {
        // Normalize by trimming whitespace and converting to lowercase for deduplication
        const normalizedCategory = item.category.trim().toLowerCase();
        categories.add(normalizedCategory);
      } else {
        invalidCategoryCount++;
        console.warn(`getUniqueCategories: Invalid category at index ${index}:`, item.category);
      }
    });
    
    const result = Array.from(categories).sort();
    
    // Log summary for debugging
    console.log(`getUniqueCategories: Processed ${validItemCount} items, found ${result.length} unique categories, ${invalidCategoryCount} invalid categories`);
    
    return result;
  } catch (error) {
    console.error('getUniqueCategories: Unexpected error during category extraction:', error);
    return [];
  }
}

/** Create a filter chip element */
function createFilterChip(label, filterValue, isActive = false) {
  try {
    // Input validation
    if (!label || typeof label !== 'string' || label.trim() === '') {
      throw new Error(`Invalid label provided: ${label}`);
    }
    
    if (!filterValue || typeof filterValue !== 'string' || filterValue.trim() === '') {
      throw new Error(`Invalid filterValue provided: ${filterValue}`);
    }

    const button = document.createElement("button");
    
    // Validate button creation
    if (!button) {
      throw new Error('Failed to create button element');
    }

    button.className = `chip ${isActive ? "is-active" : ""}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(isActive));
    button.setAttribute("data-filter", filterValue.trim());
    button.setAttribute("aria-controls", "cardsGrid");
    button.textContent = label.trim();

    // Set id for accessibility - sanitize filterValue for valid ID
    const sanitizedId = filterValue.trim().replace(/[^a-zA-Z0-9-_]/g, '-');
    button.id = `tab-${sanitizedId}`;

    return button;
  } catch (error) {
    console.error('createFilterChip: Failed to create filter chip:', error);
    throw error; // Re-throw to allow calling function to handle
  }
}

/** Generate filter chips dynamically based on data categories */
function generateFilterChips(data) {
  try {
    // Validate that filter container exists (now in sticky nav)
    const chipsContainer = $(".nav-filters-section .chips");

    if (!chipsContainer) {
      console.error('generateFilterChips: Filter container (.nav-filters-section .chips) not found in DOM');
      return;
    }

    // Clear existing chips
    chipsContainer.innerHTML = "";

    // Create "All" filter - this should always exist as fallback
    try {
      const allChip = createFilterChip("All", "all", true);
      chipsContainer.appendChild(allChip);
    } catch (error) {
      console.error('generateFilterChips: Failed to create "All" filter chip:', error);
      return;
    }

    // Handle cases where PROMPTS data is missing or malformed
    if (!data) {
      console.warn('generateFilterChips: No data provided, showing only "All" filter');
      return;
    }

    // Get unique categories from data
    const categories = getUniqueCategories(data);

    // Fallback behavior when no valid categories are found
    if (categories.length === 0) {
      console.warn('generateFilterChips: No valid categories found in data, showing only "All" filter');
      return;
    }

    // Create chips for each category
    categories.forEach((category, index) => {
      try {
        const capitalizedLabel = category.charAt(0).toUpperCase() + category.slice(1);
        const chip = createFilterChip(capitalizedLabel, category, false);
        chipsContainer.appendChild(chip);
      } catch (error) {
        console.error(`generateFilterChips: Failed to create chip for category "${category}" at index ${index}:`, error);
      }
    });

    console.log(`generateFilterChips: Successfully created ${categories.length + 1} filter chips (including "All")`);
  } catch (error) {
    console.error('generateFilterChips: Unexpected error during filter chip generation:', error);

    // Attempt graceful degradation - try to at least show "All" filter
    try {
      const chipsContainer = $(".nav-filters-section .chips");

      if (chipsContainer) {
        chipsContainer.innerHTML = "";
        const allChip = createFilterChip("All", "all", true);
        chipsContainer.appendChild(allChip);
        console.log('generateFilterChips: Graceful degradation - showing only "All" filter');
      }
    } catch (fallbackError) {
      console.error('generateFilterChips: Critical error - unable to create any filter chips:', fallbackError);
    }
  }
}

/* =========================
   2a) Search controller
========================= */
class SearchController {
  constructor(options = {}) {
    const isOptionsObject = options && typeof options === "object" && !Array.isArray(options);

    const dataSource = isOptionsObject ? options.dataSource : options;
    const onUpdate = isOptionsObject ? options.onUpdate : undefined;
    const initialCategory = isOptionsObject ? options.initialCategory : undefined;

    if (!Array.isArray(dataSource)) {
      console.warn('SearchController: Invalid dataSource provided, defaulting to empty array');
      this.dataSource = [];
    } else {
      this.dataSource = dataSource;
    }

    this.onUpdate = typeof onUpdate === "function" ? onUpdate : () => {};

    const normalizedCategory = normalizeCategoryValue(initialCategory) || "all";

    this.state = {
      query: "",
      normalizedQuery: "",
      terms: [],
      category: normalizedCategory,
      totalOverall: this.dataSource.length,
      totalInCategory: this.dataSource.length,
      resultCount: this.dataSource.length,
      isActive: false
    };

    this.lastResults = Array.isArray(this.dataSource) ? [...this.dataSource] : [];
  }

  setUpdateCallback(callback) {
    if (typeof callback === "function") {
      this.onUpdate = callback;
    }
  }

  getState() {
    const snapshot = { ...this.state };
    snapshot.results = this.lastResults.slice();
    return snapshot;
  }

  refresh() {
    return this.search(this.state.query, this.state.category);
  }

  clear() {
    return this.search("", this.state.category);
  }

  updateCategory(category) {
    return this.search(this.state.query, category);
  }

  search(query = "", category = "all") {
    try {
      const rawQuery = typeof query === "string" ? query : "";
      const normalizedQuery = normalizeSearchText(rawQuery);
      const terms = tokenizeSearchQuery(rawQuery);
      const normalizedCategory = normalizeCategoryValue(category) || "all";

      const baseData = Array.isArray(this.dataSource) ? this.dataSource : [];

      const categoryFiltered = normalizedCategory === "all"
        ? baseData
        : baseData.filter(item => normalizeCategoryValue(item && item.category) === normalizedCategory);

      const results = terms.length === 0
        ? categoryFiltered.slice()
        : categoryFiltered.filter(item => this.matchesQuery(item, terms));

      this.state = {
        query: rawQuery,
        normalizedQuery,
        terms,
        category: normalizedCategory,
        totalOverall: baseData.length,
        totalInCategory: categoryFiltered.length,
        resultCount: results.length,
        isActive: terms.length > 0
      };

      this.lastResults = results.slice();
      this._notify();
      return results;
    } catch (error) {
      console.error('SearchController.search: Failed to execute search', error);

      this.state = {
        ...this.state,
        normalizedQuery: "",
        terms: [],
        resultCount: 0,
        totalInCategory: 0
      };
      this.lastResults = [];
      this._notify();
      return [];
    }
  }

  matchesQuery(prompt, terms) {
    try {
      if (!prompt || typeof prompt !== "object") {
        return false;
      }

      if (!Array.isArray(terms) || terms.length === 0) {
        return true;
      }

      const fields = [];

      if (prompt.title) fields.push(prompt.title);
      if (prompt.desc) fields.push(prompt.desc);
      if (prompt.prompt) fields.push(prompt.prompt);
      if (prompt.category) fields.push(prompt.category);

      if (Array.isArray(prompt.tags)) {
        fields.push(...prompt.tags);
      }

      if (Array.isArray(prompt.attachments)) {
        fields.push(...prompt.attachments);
      }

      const searchableText = normalizeSearchText(fields.join(" "));

      if (!searchableText) {
        return false;
      }

      return terms.every(term => searchableText.includes(term));
    } catch (error) {
      console.error('SearchController.matchesQuery: Error evaluating prompt', error);
      return false;
    }
  }

  _notify() {
    try {
      if (typeof this.onUpdate === "function") {
        this.onUpdate({
          results: this.lastResults.slice(),
          state: this.getState()
        });
      }
    } catch (error) {
      console.error('SearchController._notify: Error in update callback', error);
    }
  }
}

if (typeof window !== "undefined") {
  window.SearchController = SearchController;
  window.normalizeSearchText = normalizeSearchText;
  window.tokenizeSearchQuery = tokenizeSearchQuery;
}

/* =========================
   3) Rendering
========================= */
function renderCards(data, optionsOrFilter) {
  try {
    const grid = $("#cardsGrid");
    const template = $("#cardTemplate");
    const countEl = $(".results-count");

    if (!grid) {
      console.error('renderCards: Cards grid element (#cardsGrid) not found');
      return;
    }

    if (!template) {
      console.error('renderCards: Card template element (#cardTemplate) not found');
      return;
    }

    if (!data || !Array.isArray(data)) {
      console.error('renderCards: Invalid data provided, expected array but got:', typeof data);
      if (countEl) {
        countEl.textContent = "Error: Invalid data";
      }
      return;
    }

    const usingLegacyOptions = typeof optionsOrFilter === "string" || optionsOrFilter === undefined;
    const options = usingLegacyOptions
      ? { filter: typeof optionsOrFilter === "string" ? optionsOrFilter : "all" }
      : (optionsOrFilter && typeof optionsOrFilter === "object" ? optionsOrFilter : {});

    const filter = normalizeCategoryValue(options.filter) || "all";
    const isSearchActive = Boolean(options.isSearchActive);
    const displayQuery = typeof options.displayQuery === "string" ? options.displayQuery : "";
    const searchQuery = typeof options.searchQuery === "string" ? options.searchQuery : "";
    const totalAvailableOption = typeof options.totalAvailable === "number" ? options.totalAvailable : undefined;
    const totalOverallOption = typeof options.totalOverall === "number" ? options.totalOverall : undefined;
    const preFiltered = Boolean(options.preFiltered);

    grid.setAttribute("aria-busy", "true");
    grid.dataset.state = "loading";
    grid.innerHTML = "";

    let items = data;

    if (usingLegacyOptions || (!preFiltered && filter !== "all")) {
      items = items.filter(item => {
        return item && typeof item === "object" && normalizeCategoryValue(item.category) === filter;
      });
    }

    const attemptedCount = items.length;

    let successfulRenders = 0;
    let failedRenders = 0;

    items.forEach((item, index) => {
      try {
        if (!item || typeof item !== 'object') {
          console.warn(`renderCards: Invalid item at index ${index}:`, item);
          failedRenders++;
          return;
        }

        if (!item.title || typeof item.title !== 'string') {
          console.warn(`renderCards: Invalid title at index ${index}:`, item.title);
          failedRenders++;
          return;
        }

        const node = template.content.cloneNode(true);
        const article = node.querySelector(".card");
        const link = node.querySelector(".card-link");
        const title = node.querySelector(".card-title");
        const desc = node.querySelector(".card-desc");
        const attachList = node.querySelector(".attachments");
        const sendBtn = node.querySelector(".card-send");

        if (!article || !link || !title || !desc || !sendBtn) {
          console.error(`renderCards: Invalid template structure for item at index ${index}`);
          failedRenders++;
          return;
        }

        article.dataset.category = item.category || '';
        title.textContent = item.title;
        desc.textContent = item.desc || '';

        // Add entrance animation on initial load only
        if (isInitialLoad) {
          article.classList.add('card-enter');
          // Stagger animation with 50ms delay between cards, cap at 1000ms
          const delay = Math.min(successfulRenders * 50, 1000);
          article.style.animationDelay = `${delay}ms`;
        }

        const href = buildChatUrl(item.prompt || item.title);
        link.href = href;

        const openModalWithFallback = (event) => {
          try {
            if (event) {
              event.preventDefault();
            }
            const opened = promptModal.open(item);
            if (!opened) {
              const fallbackOpened = openChatWindow(href);
              if (!fallbackOpened) {
                window.location.href = href;
              }
            }
          } catch (error) {
            console.error('renderCards: Failed to open modal, falling back to ChatGPT redirect', error);
            const fallbackOpened = openChatWindow(href);
            if (!fallbackOpened) {
              window.location.href = href;
            }
          }
        };

        link.addEventListener("click", (event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) {
            return;
          }
          openModalWithFallback(event);
        });

        link.addEventListener("keydown", (event) => {
          if (event.key === " ") {
            event.preventDefault();
            openModalWithFallback(event);
          }
        });

        sendBtn.addEventListener("click", (event) => {
          openModalWithFallback(event);
        });

        if (attachList && Array.isArray(item.attachments) && item.attachments.length) {
          item.attachments.forEach((name, attachIndex) => {
            try {
              if (name && typeof name === 'string') {
                attachList.append(createAttachmentPill(name));
              } else {
                console.warn(`renderCards: Invalid attachment name at item ${index}, attachment ${attachIndex}:`, name);
              }
            } catch (error) {
              console.error(`renderCards: Error creating attachment pill for item ${index}:`, error);
            }
          });
        } else if (attachList) {
          attachList.remove();
        }

        grid.appendChild(node);
        successfulRenders++;
      } catch (error) {
        console.error(`renderCards: Error rendering item at index ${index}:`, error);
        failedRenders++;
      }
    });

    const hasResults = successfulRenders > 0;

    if (!hasResults) {
      grid.appendChild(buildNoResultsState({
        isSearchActive,
        filter,
        query: displayQuery
      }));
    }

    if (countEl) {
      updateResultsCount(countEl, {
        count: successfulRenders,
        filter,
        isSearchActive,
        searchQuery,
        displayQuery,
        totalAvailable: typeof totalAvailableOption === "number" ? totalAvailableOption : attemptedCount,
        totalOverall: typeof totalOverallOption === "number" ? totalOverallOption : data.length
      });
    }

    grid.removeAttribute("aria-busy");
    grid.dataset.state = hasResults ? "ready" : (isSearchActive ? "no-results" : "empty");

    // Disable animation for subsequent renders (filter/search changes)
    if (isInitialLoad && hasResults) {
      isInitialLoad = false;
    }

    console.log(`renderCards: Rendered ${successfulRenders} cards successfully, ${failedRenders} failed`);
  } catch (error) {
    console.error('renderCards: Critical error during card rendering:', error);

    const grid = $("#cardsGrid");
    const countEl = $(".results-count");

    if (grid) {
      grid.removeAttribute("aria-busy");
      grid.dataset.state = "error";
      grid.innerHTML = '<div class="error-message">Error loading prompts</div>';
    }

    if (countEl) {
      countEl.textContent = "Error loading prompts";
    }
  }
}


function buildNoResultsState({ isSearchActive, filter, query }) {
  const wrapper = document.createElement("div");
  wrapper.className = "no-results";

  const icon = document.createElement("div");
  icon.className = "no-results-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "🔍";

  const title = document.createElement("h3");
  title.className = "no-results-title";
  title.textContent = isSearchActive
    ? "No prompts match your search"
    : "No prompts found";

  const message = document.createElement("p");
  message.className = "no-results-message";

  const filterLabel = filter === "all"
    ? "all prompts"
    : `${capitalize(filter)} prompts`;
  const trimmedQuery = typeof query === "string" ? query.trim() : "";

  if (isSearchActive) {
    message.textContent = trimmedQuery
      ? `Try different keywords or clear your search to browse ${filterLabel}.`
      : `Try adjusting your search terms to explore ${filterLabel}.`;
  } else {
    message.textContent = `No prompts are available in ${filterLabel} right now. Try selecting a different category.`;
  }

  wrapper.append(icon, title, message);

  if (isSearchActive) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-secondary no-results-clear";
    button.textContent = "Clear search";
    button.addEventListener("click", () => {
      if (typeof searchUiRefs.clear === "function") {
        searchUiRefs.clear();
      } else if (searchControllerInstance) {
        searchControllerInstance.clear();
      }
    });
    wrapper.appendChild(button);
  }

  return wrapper;
}


/* =========================
   3a) Search integration
========================= */
function handleSearchResults(payload) {
  try {
    if (!payload || typeof payload !== "object") {
      console.warn('handleSearchResults: Invalid payload received');
      return;
    }

    const results = Array.isArray(payload.results) ? payload.results : [];
    const state = payload.state && typeof payload.state === "object" ? payload.state : {};

    const category = normalizeCategoryValue(state.category) || "all";
    const isSearchActive = Boolean(state.isActive);
    const displayQuery = typeof state.query === "string" ? state.query : "";
    const normalizedQuery = typeof state.normalizedQuery === "string" ? state.normalizedQuery : "";
    const totalInCategory = typeof state.totalInCategory === "number" ? state.totalInCategory : results.length;
    const totalOverall = typeof state.totalOverall === "number" ? state.totalOverall : results.length;

    if (typeof searchUiRefs.sync === "function") {
      searchUiRefs.sync(displayQuery, isSearchActive);
    }

    renderCards(results, {
      filter: category,
      isSearchActive,
      searchQuery: normalizedQuery,
      displayQuery,
      totalAvailable: totalInCategory,
      totalOverall,
      preFiltered: true
    });

    if (filterControlsRef && typeof filterControlsRef.setActive === "function") {
      filterControlsRef.setActive(category);
    }
  } catch (error) {
    console.error('handleSearchResults: Error rendering search results', error);
  }
}


/* =========================
   4) Filters & events
========================= */
function setupFilters(controller) {
  try {
    if (!window.PROMPTS) {
      console.error('setupFilters: PROMPTS data not found on window object');
      const countEl = $(".results-count");
      if (countEl) {
        countEl.textContent = "Error: Unable to load prompt data";
      }
      return null;
    }

    generateFilterChips(DATA);

    const allChips = $$(".nav-filters-section .chip");

    if (!allChips || allChips.length === 0) {
      console.error('setupFilters: No filter chips found after generation');
      return null;
    }

    let currentFilter = "all";
    const hasController = controller && typeof controller.updateCategory === "function";

    const setActiveOnly = (filter) => {
      const normalized = normalizeCategoryValue(filter) || "all";
      currentFilter = normalized;
      setActiveFilter(allChips, normalized);
    };

    const apply = (filter) => {
      try {
        const normalized = normalizeCategoryValue(filter) || "all";
        setActiveOnly(normalized);

        if (hasController) {
          controller.updateCategory(normalized);
        } else {
          renderCards(DATA, normalized);
        }
      } catch (error) {
        console.error('setupFilters.apply: Error applying filter:', error);
        if (filter !== "all") {
          console.log('setupFilters.apply: Attempting fallback to "all" filter');
          apply("all");
        }
      }
    };

    allChips.forEach((chip, index) => {
      try {
        if (!chip || !chip.dataset || !chip.dataset.filter) {
          console.warn(`setupFilters: Invalid chip at index ${index}, skipping event listener setup`);
          return;
        }

        chip.addEventListener("click", () => {
          try {
            apply(chip.dataset.filter);
          } catch (error) {
            console.error('setupFilters: Error in chip click handler:', error);
          }
        });

        chip.addEventListener("keydown", (e) => {
          try {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              apply(chip.dataset.filter);
            }
          } catch (error) {
            console.error('setupFilters: Error in chip keydown handler:', error);
          }
        });
      } catch (error) {
        console.error(`setupFilters: Failed to add event listeners to chip at index ${index}:`, error);
      }
    });

    apply(currentFilter);
    console.log('setupFilters: Filter setup completed successfully');

    return {
      getCurrentFilter: () => currentFilter,
      setActive: setActiveOnly,
      apply
    };
  } catch (error) {
    console.error('setupFilters: Critical error during filter setup:', error);

    const countEl = $(".results-count");
    if (countEl) {
      countEl.textContent = "Error: Unable to initialize filters";
    }

    return null;
  }
}


/* =========================
   4a) Search UI binding
========================= */
function setupSearchUI(controller) {
  const input = document.getElementById("promptSearch");
  const clearButton = $(".search-clear");
  const container = $(".search-container");

  searchUiRefs.input = input || null;
  searchUiRefs.clearButton = clearButton || null;
  searchUiRefs.container = container || null;

  if (!input) {
    console.warn('setupSearchUI: Search input #promptSearch not found');
    return null;
  }

  const hasController = controller && typeof controller.search === "function";

  if (!hasController) {
    console.error('setupSearchUI: SearchController unavailable, disabling search input');
    input.setAttribute("disabled", "disabled");
    if (clearButton) {
      clearButton.hidden = true;
    }
    return null;
  }

  const syncUiState = (query, isActive) => {
    const normalized = typeof query === "string" ? query : "";
    const hasValue = normalized.trim().length > 0;

    if (input.value !== normalized) {
      input.value = normalized;
    }

    if (clearButton) {
      clearButton.hidden = !hasValue;
    }

    if (container) {
      container.classList.toggle("is-active", Boolean(isActive && hasValue));
    }
  };

  const runSearch = debounce((value) => {
    controller.search(value);
  }, 150);

  const handleInput = (event) => {
    const value = event.target.value;
    syncUiState(value, true);
    runSearch(value);
  };

  const clearSearch = (focusInput = true) => {
    runSearch.cancel();
    syncUiState("", false);
    controller.clear();
    if (focusInput) {
      input.focus();
    }
  };

  input.addEventListener("input", handleInput);

  input.addEventListener("search", () => {
    syncUiState(input.value, true);
    runSearch.cancel();
    controller.search(input.value);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      clearSearch(false);
    }
  });

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      clearSearch();
    });
  }

  searchUiRefs.debounceHandler = runSearch;
  searchUiRefs.sync = syncUiState;
  searchUiRefs.clear = clearSearch;

  syncUiState(input.value, input.value.trim().length > 0);

  return {
    runSearch,
    syncUiState,
    clearSearch
  };
}


/* =========================
   5) Init
========================= */
document.addEventListener("DOMContentLoaded", () => {
  // Shuffle prompts for fresh discovery on each page load
  const dataSource = Array.isArray(DATA) ? shuffleArray(DATA) : [];

  console.log('PromptBank: Prompts shuffled for fresh discovery');

  try {
    searchControllerInstance = new SearchController({
      dataSource,
      onUpdate: handleSearchResults,
      initialCategory: "all"
    });
  } catch (error) {
    console.error('init: Failed to create SearchController', error);
    searchControllerInstance = null;
  }

  filterControlsRef = setupFilters(searchControllerInstance);
  setupSearchUI(searchControllerInstance);
  setupScrollToTopButton();
  setupStickyNavScrollEffect();

  if (searchControllerInstance && !filterControlsRef) {
    searchControllerInstance.refresh();
  } else if (!searchControllerInstance) {
    renderCards(dataSource, "all");
  }
});

/* =========================
   5a) Sticky nav scroll effect
========================= */
function setupStickyNavScrollEffect() {
  const stickyNav = document.querySelector('.sticky-nav');
  if (!stickyNav) {
    return;
  }

  let ticking = false;
  const scrollThreshold = 20;

  const handleScroll = () => {
    if (ticking) {
      return;
    }

    window.requestAnimationFrame(() => {
      const scrolled = window.scrollY > scrollThreshold;
      stickyNav.classList.toggle('scrolled', scrolled);
      ticking = false;
    });

    ticking = true;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check
}
