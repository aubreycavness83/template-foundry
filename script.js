(function () {
  "use strict";

  const STORAGE_KEY = "section-finder-picks";
  const THEME_KEY = "section-finder-theme";
  const LEGACY_KEYS = [
    ["section-catalog-picks", STORAGE_KEY],
    ["section-catalog-theme", THEME_KEY],
  ];
  const TEXT_KEY = "section-finder-text-v2";
  const LEGACY_TEXT_KEY = "section-finder-text";
  const CARDS_KEY = "section-finder-cards";
  const PROVIDERS_KEY = "section-finder-providers";
  const LINKS_KEY = "section-finder-links";
  const ICONS_KEY = "section-finder-icons";
  const ICON_PATTERN = /^[a-z0-9_]{1,60}$/;
  const HISTORY_KEY = "section-finder-history";
  const UNDO_NOTE_KEY = "section-finder-undo-note";
  const HISTORY_LIMIT = 50;
  const HISTORY_MERGE_MS = 1000;
  const HISTORY_START_DELAY = 500;
  const HISTORY_LABELS = {
    "section-finder-picks": "homepage picks",
    "section-finder-page-picks": "page picks",
    "section-finder-theme": "design settings",
    "section-finder-preset": "style preset",
    "section-finder-text-v2": "text",
    "section-finder-cards": "cards",
    "section-finder-project": "project name",
    "section-finder-images-v2": "images",
    "section-finder-style-v2": "styles",
    "section-finder-providers": "providers",
    "section-finder-links": "links",
    "section-finder-motion": "motion",
    "section-finder-arrange": "arrange order",
    "section-finder-added": "added pieces",
    "section-finder-moves": "moved pieces",
    "section-finder-align": "alignment",
    "section-finder-width": "width",
    "section-finder-icons": "icons",
  };
  const historyState = { on: false };
  const MOTION_KEY = "section-finder-motion";
  const ARRANGE_KEY = "section-finder-arrange";
  const MOVES_KEY = "section-finder-moves";
  const FREE_LIST = { selector: "", cols: 0, noun: "item", free: true };
  const ARRANGE_RESUME_KEY = "section-finder-arrange-resume";
  const ADD_KEY = "section-finder-added";
  const ADDED_BLOCK = "ADDED PIECES";
  const MOTION_REPLAY_DELAY = 250;
  const PLACEHOLDER_PATTERN =
    /^https:\/\/placeholdit\.com\/(\d{2,4})x(\d{2,4})\/dddddd\/999999$/;
  const PLACEHOLDER_URLS =
    /https:\/\/placeholdit\.com\/\d{2,4}x\d{2,4}\/dddddd\/999999/g;
  const placeholderCache = new Map();
  const ADD_TYPES = [
    ["heading", "Heading", "title"],
    ["text", "Paragraph", "notes"],
    ["button", "Button", "smart_button"],
    ["image", "Image", "image"],
    ["list", "Checklist", "checklist"],
    ["bg", "Background photo", "wallpaper"],
    ["container", "Container", "width_normal"],
    ["div", "Div block", "crop_square"],
    ["grid", "Grid", "grid_view"],
    ["split", "Split", "vertical_split"],
    ["row", "Button row", "view_column"],
    ["group", "Heading group", "view_headline"],
    ["card", "Card", "article"],
    ["link", "Text link", "link"],
    ["span", "Span", "text_fields"],
    ["plain", "List", "format_list_bulleted"],
    ["quote", "Quote", "format_quote"],
    ["icon", "Icon", "star"],
  ];
  const CHIP_ADD_TYPES = 6;
  const ADD_BOXES = ".add-container, .add-div, .add-grid__item, " +
    ".add-split__content, .add-card, .add-row, .custom-section__inner, " +
    ".custom-section:not(:has(> .custom-section__inner))";
  const ADD_MIME = "text/x-add-type";
  const PALETTE = [
    { title: "Layout", types: ["section", "container", "div", "grid", "split",
      "row", "group", "card"] },
    { title: "Text", types: ["heading", "text", "link", "span", "plain",
      "list", "quote"] },
    { title: "Media and actions", types: ["button", "image", "icon", "bg"] },
  ];
  const CUSTOM_KEY = "section-finder-custom";
  const IMAGE_RESUME_KEY = "section-finder-image-resume";
  const CUSTOM_LIMIT = 40;
  const CUSTOM_TEMPLATE = "custom-template";
  const CUSTOM_BARE = "custom-bare";
  const CUSTOM_BASES = [CUSTOM_TEMPLATE, CUSTOM_BARE];
  const BLANK_BLOCK = "custom-section";
  const BLANK_CLASS = /^custom-section(?![a-z0-9]|-[a-z0-9])/;
  const BLANK_SELECTOR = /\.custom-section(?![a-z0-9]|-[a-z0-9])/g;
  const BLANK_CSS = "CUSTOM SECTION";
  const CSS_BANNER = /\/\*\s*=+\s*\n\s*([^\n]+?)\s*\n\s*=+\s*\*\//;
  const CSS_STATE_PSEUDO = new RegExp("::?(?:hover|focus-visible|" +
    "focus-within|focus|active|visited|before|after|placeholder|marker|" +
    "first-line|first-letter)(?![\\w-])", "g");
  const CSS_SHORTHANDS = ["padding", "margin", "gap", "inset", "border",
    "border-width", "border-style", "border-color", "border-radius",
    "background", "overflow", "flex", "flex-flow", "place-items",
    "place-content", "grid-area", "grid-template", "transition", "outline",
    "font"];
  const SAVED_KEY = "section-finder-saved";
  const SAVED_LIMIT = 40;
  const SAVED_MAX_LENGTH = 400000;
  const SAVED_ID_PATTERN = /^saved-\d{1,4}$/;
  const BASE_ID_PATTERN = /^(v-[a-z0-9-]{1,60}|custom-template|custom-bare)$/;
  const GROUP_PATTERN = /^[a-z][a-z-]{0,39}$/;
  const PAGES_KEY = "section-finder-pages";
  const PAGES_LIMIT = 30;
  const GLOBAL_STYLE_KEY = "section-finder-style-global";
  const SECTION_TITLES = ".section-head__title, .text-block__title, " +
    ".fin-band__title, .fin-overlap__title, .about-overlap__title";
  const CSS_BREAKPOINTS = [
    { id: "desktop", label: "Desktop", icon: "desktop_windows", query: "" },
    { id: "tablet", label: "Tablet", icon: "tablet_mac",
      query: "(max-width: 64em)" },
    { id: "mobile", label: "Mobile", icon: "smartphone",
      query: "(max-width: 35.99em)" },
  ];
  const CSS_STATES = [
    { id: "none", label: "None", pseudo: "" },
    { id: "hover", label: "Hover", pseudo: ":hover" },
    { id: "focus", label: "Focus visible", pseudo: ":focus-visible" },
    { id: "active", label: "Active (pressed)", pseudo: ":active" },
  ];
  const CSS_PROP_PATTERN = /^-{0,2}[a-z][a-z0-9-]{0,40}$/;
  const CSS_VALUE_PATTERN = /^[^;{}<>\\"`]{1,300}$/;
  const CSS_BLOCKED =
    /javascript:|expression\(|@import|url\((?!https:|images\/)/i;
  const ARRANGE_SKIP = "[data-card-tools], [data-brand-clone], " +
    ".material-symbols-outlined";
  const ALIGN_KEY = "section-finder-align";
  const ALIGNS = [
    { value: "", label: "Align: default" },
    { value: "left", label: "Align left" },
    { value: "center", label: "Align center" },
    { value: "right", label: "Align right" },
  ];
  const WIDTH_KEY = "section-finder-width";
  const WIDTHS = [
    { value: "", label: "Width: default" },
    { value: "wide", label: "Width: wide" },
    { value: "full", label: "Width: full" },
  ];
  const WIDTH_TARGETS = ".wrap, [class*='__inner']";
  const MEASURE_KEY = "section-finder-measure";
  const MEASURES = [
    { value: "", label: "Text width: default" },
    { value: "narrow", label: "Text width: narrow" },
    { value: "wide", label: "Text width: wide" },
  ];
  const PHOTO_FILTERS = {
    grayscale: "grayscale(1)",
    warm: "sepia(0.25) saturate(1.15)",
    muted: "saturate(0.6)",
    darker: "brightness(0.8)",
  };
  const MOTIONS = [
    { value: "", label: "Motion: default" },
    { value: "slide-up", label: "Motion: slide up" },
    { value: "rise", label: "Motion: rise (slow)" },
    { value: "slide-down", label: "Motion: slide down" },
    { value: "slide-left", label: "Motion: slide from left" },
    { value: "slide-right", label: "Motion: slide from right" },
    { value: "fade", label: "Motion: fade" },
    { value: "blur", label: "Motion: blur in" },
    { value: "zoom", label: "Motion: zoom in" },
    { value: "zoom-out", label: "Motion: zoom out" },
    { value: "flip", label: "Motion: flip up" },
    { value: "tilt", label: "Motion: tilt in" },
    { value: "wipe", label: "Motion: wipe up" },
    { value: "none", label: "Motion: none" },
  ];
  const MAX_HREF_LENGTH = 500;
  const SAFE_SCHEMES = ["http", "https", "tel", "mailto"];
  const VIEW_KEY = "section-finder-view";
  const PANELS_KEY = "section-finder-panels";
  const GUIDE_KEY = "section-finder-guide-seen";
  const CARD_LISTS = [
    { selector: ".cat-overlay__grid", cols: 3, noun: "card" },
    { selector: ".cat-card__grid", cols: 4, noun: "card" },
    { selector: ".cat-bento__grid", cols: 0, noun: "card" },
    { selector: ".cat-frame__grid", cols: 5, noun: "card" },
    { selector: ".cat-tabs__panels", cols: 0, noun: "tab" },
    { selector: ".fin-tabs__panels", cols: 0, noun: "tab" },
    { selector: ".check-list", cols: 0, noun: "item" },
    { selector: ".faq__list", cols: 0, noun: "question" },
    { selector: ".story-alt__highlights", cols: 3, noun: "highlight" },
    { selector: ".mission__values", cols: 3, noun: "value" },
    { selector: ".team-grid__list", cols: 4, noun: "person" },
    { selector: ".team-bios__list", cols: 0, noun: "person" },
    { selector: ".fin-alt__list", cols: 0, noun: "provider" },
    { selector: ".fin-cards__list", cols: 3, noun: "provider" },
    { selector: ".svc-rows__list", cols: 0, noun: "service" },
    { selector: ".svc-cards__list", cols: 0, noun: "service" },
    { selector: ".svc-overlap__list", cols: 0, noun: "service" },
    { selector: ".feature-list__list", cols: 3, noun: "item" },
    { selector: ".reviews-grid__list", cols: 3, noun: "review" },
    { selector: ".reviews-split__list", cols: 0, noun: "review" },
    { selector: ".brand-slider__track", cols: 0, noun: "brand" },
  ];
  const AUTO_LAYOUT_GROUPS = ["heroes", "categories", "about", "services",
    "financing", "why", "testimonials", "faq", "cta"];
  const STARTERS = [
    {
      scope: "home",
      name: "Appliance store",
      note: "Categories up front, then services, stats, financing and FAQs",
      ids: ["v-hero-split", "v-cat-overlay", "v-services-icon", "v-stats",
        "v-financing-split", "v-reviews-slider", "v-faq", "v-cta-image"],
    },
    {
      scope: "home",
      name: "Furniture showroom",
      note: "Photo heavy: bento categories, story, gallery and financing",
      ids: ["v-hero-overlay", "v-cat-bento", "v-about-story", "v-gallery",
        "v-financing-overlap", "v-reviews-split", "v-cta-image"],
    },
    {
      scope: "page",
      name: "About page",
      note: "Story, mission and values, and team bios",
      ids: ["v-page-hero-image", "v-page-story", "v-page-mission",
        "v-page-team-bios"],
    },
    {
      scope: "page",
      name: "Financing page",
      note: "Provider rows, three benefits and an apply band",
      ids: ["v-page-hero-gradient", "v-page-fin-rows", "v-page-features",
        "v-page-fin-band"],
    },
    {
      scope: "page",
      name: "Services page",
      note: "Alternating service rows, benefits and a closing split",
      ids: ["v-page-hero-fade", "v-page-svc-rows", "v-page-features",
        "v-page-media-text"],
    },
  ];
  const CARD_PLURALS = {
    card: "Cards",
    question: "Questions",
    highlight: "Highlights",
    value: "Values",
    person: "People",
    provider: "Providers",
    service: "Services",
    item: "Items",
    review: "Reviews",
    tab: "Tabs",
    brand: "Brands",
  };
  const PROJECT_KEY = "section-finder-project";
  const PROJECTS_KEY = "section-finder-projects";
  const PROJECTS_LIMIT = 20;
  const PROJECT_ID_PATTERN = /^p[a-z0-9]{1,20}$/;
  const FOLDER_DB = "section-finder-folders";
  const FOLDER_STORE = "folders";
  const BACKUP_FILE = "website-builder.json";
  const IMAGES_KEY = "section-finder-images-v2";
  const LEGACY_IMAGES_KEY = "section-finder-images";
  const IMAGE_HOST = "ik.imagekit.io";
  const LOCAL_IMAGE_PATTERN =
    /^images\/(?:[\w%.-]+\/)*[\w%.-]+\.(?:jpe?g|png|webp|gif|avif)$/i;
  const SIZES_PATTERN = /^(\(min-width: 64em\) \d{1,3}vw, )?100vw$/;
  const POSITION_PATTERN = /^(100|\d{1,2})% (100|\d{1,2})%$/;
  const CENTER_POSITION = "50% 50%";
  const ZOOM_PATTERN = /^(1(\.\d{1,2})?|2(\.\d{1,2})?|3)$/;
  const POSITION_PROPS = ["object-position", "transform-origin", "scale",
    "clip-path", "filter"];
  const HEIGHT_PATTERN = /^([1-5]\d|60)$/;
  const HEIGHT_MIN = 10;
  const HEIGHT_MAX = 60;
  const RATIO_PATTERN = /^\d(\.\d{1,2})?$/;
  const OVERLAY_PATTERN = /^0(\.\d{1,2})?$/;
  const OVERLAY_MAX = 0.9;
  const OVERLAY_FRAMES = [
    ".hero-overlay__media-wrap",
    ".hero-gradient__media-wrap",
    ".cat-frame__bg-wrap",
    ".cta-image__media-wrap",
    ".cta-parallax__media-wrap",
    ".page-hero__media-wrap",
    ".add-bg",
  ].join(", ");
  const SIZE_HINTS = {
    split: "Keeps the photo's shape. On desktop the image column widens, " +
      "up to 65% of the row.",
    section: "Makes the whole section taller behind this photo.",
    "": "Not available for card grids, overlap layouts or logos. Use " +
      "fewer cards per row to make grid photos bigger.",
    none: "Choose an image first.",
  };

  /**
   * Lists the CSS that moves and zooms a photo inside its frame. The zoom
   * scales around the same point the photo is pinned to, so the sliders
   * pan the photo in both directions once it is zoomed. The clip keeps the
   * zoomed photo inside its frame even when the frame does not clip.
   * @param {{pos: (string|undefined), zoom: (number|undefined)}} record
   *     Saved image record.
   * @return {!Array<!Array<string>>} [property, value] pairs, empty when
   *     the photo is centered and not zoomed.
   */
  function positionDeclarations({ pos, zoom, filter }) {
    const point = pos || CENTER_POSITION;
    const [x, y] = point.split(" ").map((part) => parseInt(part, 10));
    const shrink = zoom > 1 ? 1 - 1 / zoom : 0;
    const edge = (value) => `${Number((value * shrink).toFixed(2))}%`;
    return [
      pos ? ["object-position", point] : null,
      zoom > 1 ? ["transform-origin", point] : null,
      zoom > 1 ? ["scale", String(zoom)] : null,
      zoom > 1 ? ["clip-path", `inset(${edge(y)} ${edge(100 - x)} ` +
        `${edge(100 - y)} ${edge(x)})`] : null,
      PHOTO_FILTERS[filter] ? ["filter", PHOTO_FILTERS[filter]] : null,
    ].filter(Boolean);
  }
  const STYLE_KEY = "section-finder-style-v2";
  const LEGACY_STYLE_KEY = "section-finder-style";
  const HEX_PATTERN = /^#[0-9a-f]{6}$/i;
  const STYLE_ANGLES = ["90deg", "180deg", "135deg"];
  const SPACE_PATTERN = /^\d{1,2}(\.\d{1,2})?$/;
  const COLUMN_SPLITS = ["1fr 1fr", "2fr 3fr", "3fr 2fr", "auto 1fr",
    "1fr auto"];
  const WIDE_QUERY = "(min-width: 64.01em)";
  const SWATCHES = [
    ["var(--primary)", "Primary"],
    ["var(--secondary)", "Secondary"],
    ["var(--accent)", "Accent"],
    ["#ffffff", "White"],
    ["var(--surface)", "Light"],
    ["#1d1d1f", "Dark"],
  ];
  const SLUG_PATTERN = /^[a-z0-9-]{0,60}$/;
  const HERO_GROUPS = ["heroes", "page-hero"];
  const SINGLE_PICK_GROUPS = HERO_GROUPS;
  const PAGE_PICKS_KEY = "section-finder-page-picks";
  const PICK_KEYS = { home: STORAGE_KEY, page: PAGE_PICKS_KEY };
  const RESET_DELAY = 2000;
  const MAX_TEXT_LENGTH = 1000;
  const EDITABLE_GUARD =
    /\n\s*if \(event\.target\.isContentEditable\) \{\n\s*return;\n\s*\}/;
  const SKIP_TEXT_SELECTOR =
    ".material-symbols-outlined, .visually-hidden, [data-card-tools], " +
    "[data-tabs-list]";

  /* ================================
     THEME CONFIG
     ================================ */

  const PANEL_TITLES = {
    brand: "Brand colors",
    surfaces: "Backgrounds",
    fonts: "Fonts",
    hero: "Hero title",
    headings: "Headings",
    body: "Body text",
    eyebrows: "Eyebrows",
    buttons: "Buttons",
    corners: "Borders",
    spacing: "Spacing",
    titles: "Other titles",
    pagehero: "Page hero (PH1)",
  };

  const BRAND_LINKS = [
    ["--primary", "Primary"],
    ["--secondary", "Secondary"],
    ["--accent", "Accent"],
  ];
  const SHADE_MAX = 80;
  const COLOR_COMMIT_DELAY = 300;
  const SHADE_PATTERN =
    /^(--(?:primary|secondary|accent)|#[0-9a-f]{6})\|(-?\d{1,2})$/i;

  const VARIANT_GROUPS = {
    "Light sections": "light",
    "Dark sections": "dark",
  };

  const PANEL_SAMPLES = {
    hero: `
      <div class="wf-sample wf-sample--split" aria-hidden="true">
        <span class="wf-sample__pane">
          <span class="wf-sample__hero">Every Room</span>
        </span>
        <span class="wf-sample__pane wf-sample__pane--dark">
          <span class="wf-sample__hero wf-sample__hero--dark">Every Room</span>
        </span>
      </div>`,
    headings: `
      <div class="wf-sample wf-sample--split" aria-hidden="true">
        <span class="wf-sample__pane">
          <span class="wf-sample__heading">Our Story</span>
        </span>
        <span class="wf-sample__pane wf-sample__pane--dark">
          <span class="wf-sample__heading wf-sample__heading--dark">
            Our Story</span>
        </span>
      </div>`,
    body: `
      <div class="wf-sample wf-sample--split" aria-hidden="true">
        <span class="wf-sample__pane">
          <span class="wf-sample__body">Body text in paragraphs and
            cards.</span>
        </span>
        <span class="wf-sample__pane wf-sample__pane--dark">
          <span class="wf-sample__body wf-sample__body--dark">Body text in
            paragraphs and cards.</span>
        </span>
      </div>`,
    eyebrows: `
      <div class="wf-sample wf-sample--split" aria-hidden="true">
        <span class="wf-sample__pane">
          <span class="wf-sample__eyebrow">Since 1985</span>
        </span>
        <span class="wf-sample__pane wf-sample__pane--dark">
          <span class="wf-sample__eyebrow wf-sample__eyebrow--dark">
            Since 1985</span>
        </span>
      </div>`,
    buttons: `
      <div class="wf-sample wf-sample--buttons" aria-hidden="true">
        <span class="wf-sample__pane">
          <span class="wf-sample__btn">Shop Now</span>
        </span>
        <span class="wf-sample__pane wf-sample__pane--dark">
          <span class="wf-sample__btn wf-sample__btn--light">Shop Now</span>
        </span>
      </div>`,
  };

  const CASE_GLYPHS = {
    case: { none: "Aa", uppercase: "AA", capitalize: "Ab" },
  };

  const MORE_KEYS = new Set([
    "--hero-title-leading", "--hero-title-tracking", "--heading-tracking",
    "--heading-leading", "--body-leading",
    "--eyebrow-tracking", "--btn-pad-y", "--btn-pad-x", "--btn-size",
    "--btn-weight", "--btn-case", "--btn-tracking",
  ]);

  const CASES = [
    ["none", "None"],
    ["uppercase", "Uppercase"],
    ["capitalize", "Capitalize"],
  ];

  const WEIGHTS = ["300", "400", "500", "600", "700", "800"]
    .map((weight) => [weight, weight]);

  const FONTS = [
    { name: "Fraunces", kind: "serif", weights: "300;400;500;600;700;800" },
    { name: "Playfair Display", kind: "serif",
      weights: "400;500;600;700;800" },
    { name: "Cormorant Garamond", kind: "serif",
      weights: "300;400;500;600;700" },
    { name: "DM Serif Display", kind: "serif", weights: "400" },
    { name: "Libre Baskerville", kind: "serif", weights: "400;700" },
    { name: "Lora", kind: "serif", weights: "400;500;600;700" },
    { name: "Marcellus", kind: "serif", weights: "400" },
    { name: "Cinzel", kind: "serif", weights: "400;500;600;700;800" },
    { name: "Bodoni Moda", kind: "serif", weights: "400;500;600;700;800" },
    { name: "Crimson Text", kind: "serif", weights: "400;600;700" },
    { name: "IBM Plex Serif", kind: "serif",
      weights: "300;400;500;600;700" },
    { name: "Noto Serif", kind: "serif",
      weights: "300;400;500;600;700;800" },
    { name: "PT Serif", kind: "serif", weights: "400;700" },
    { name: "Figtree", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Inter", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "DM Sans", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Montserrat", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Poppins", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Manrope", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Outfit", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Raleway", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Work Sans", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Jost", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Lato", kind: "sans", weights: "300;400;700" },
    { name: "Open Sans", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Oswald", kind: "sans", weights: "300;400;500;600;700" },
    { name: "Barlow Condensed", kind: "sans",
      weights: "300;400;500;600;700;800" },
    { name: "Bebas Neue", kind: "sans", weights: "400" },
    { name: "Noto Sans", kind: "sans", weights: "300;400;500;600;700;800" },
    { name: "Roboto", kind: "sans", weights: "300;400;500;600;700;800" },
  ];

  const PRELOADED_FONTS = ["Fraunces", "Figtree"];

  const IMAGE_CATEGORIES = [
    { group: "Heroes", name: "All heroes",
      match: /hero|aubrey_repo\/applainces$/i },
    { group: "Appliances", name: "Kitchens",
      match: /appliances\/(generic-)?kitchen/i },
    { group: "Appliances", name: "Refrigerators",
      match: /fridge|refrigerat/i },
    { group: "Appliances", name: "Ranges and cooking",
      match: /ranges|cooking/i },
    { group: "Appliances", name: "Dishwashers", match: /dishwasher/i },
    { group: "Appliances", name: "Laundry", match: /laundry/i },
    { group: "Appliances", name: "Electronics", match: /electronics/i },
    { group: "Furniture", name: "Living room", match: /living/i },
    { group: "Furniture", name: "Bedroom", match: /furniture\/.*bedroom/i },
    { group: "Furniture", name: "Dining room", match: /dining/i },
    { group: "Furniture", name: "Home office", match: /office/i },
    { group: "Furniture", name: "Patio and outdoor",
      match: /patio|outdoor/i },
    { group: "Furniture", name: "Home accents",
      match: /home-(accents|accessories)/i },
    { group: "Furniture", name: "Youth", match: /youth/i },
    { group: "Mattresses", name: "Mattresses",
      match: /mattresses(\/mattresses)?$/i },
    { group: "Mattresses", name: "Bedding", match: /bedding/i },
    { group: "Services", name: "Delivery", match: /delivery/i },
    { group: "Services", name: "Install and repair",
      match: /install|repair|appliances\/service/i },
    { group: "Services", name: "Consultation", match: /consultation/i },
    { group: "Services", name: "Financing", match: /financing/i },
    { group: "Services", name: "Promotions", match: /promo/i },
    { group: "CI", name: "CI sites", match: /\/ci(-sites)?$/i },
    { group: "CI", name: "CI logos", match: /\/ci\/logos$/i },
  ];

  const THEME_CONTROLS = [
    { panel: "brand", group: "", key: "--primary",
      label: "Primary", type: "color", value: "#1f3a5f" },
    { panel: "brand", group: "", key: "--secondary",
      label: "Secondary", type: "color", value: "#8a6431" },
    { panel: "brand", group: "", key: "--accent",
      label: "Accent", type: "color", value: "#c19a5b",
      noneFollows: "--secondary",
      hint: "Lines, stars, icons and numbers" },

    { panel: "hero", group: "", key: "--hero-title-weight",
      label: "Weight", type: "select", options: WEIGHTS,
      follows: "--heading-weight", weightOf: "--font-display",
      optional: true },
    { panel: "hero", group: "", key: "--hero-title-size",
      label: "Size", type: "size",
      value: "clamp(2.25rem, 1.5rem + 3.5vw, 4.5rem)" },
    { panel: "hero", group: "", key: "--hero-title-leading",
      label: "Line height", type: "range", follows: "--heading-leading",
      min: 0.9, max: 1.5, step: 0.01, unit: "", optional: true },
    { panel: "hero", group: "", key: "--hero-title-tracking",
      label: "Letter spacing", type: "range",
      follows: "--heading-tracking", min: -0.05, max: 0.15,
      step: 0.005, unit: "em", optional: true },

    { panel: "fonts", group: "", key: "--font-display",
      label: "Headings", type: "font", value: "Fraunces" },
    { panel: "headings", group: "", key: "--heading-weight",
      label: "Weight", type: "select", value: "500", options: WEIGHTS,
      weightOf: "--font-display" },
    { panel: "headings", group: "", key: "--title-size",
      label: "Section size", type: "size",
      value: "clamp(2rem, 1.6rem + 1.6vw, 3rem)" },
    { panel: "headings", group: "", key: "--heading-leading",
      label: "Line height", type: "range", value: 1.15,
      min: 0.9, max: 1.5, step: 0.01, unit: "" },
    { panel: "headings", group: "", key: "--heading-tracking",
      label: "Letter spacing", type: "range", value: 0,
      min: -0.05, max: 0.15, step: 0.005, unit: "em" },

    { panel: "fonts", group: "", key: "--font-body",
      label: "Body", type: "font", value: "Figtree" },
    { panel: "body", group: "", key: "--body-weight",
      label: "Weight", type: "select", value: "400", options: WEIGHTS,
      weightOf: "--font-body" },
    { panel: "body", group: "", key: "--body-size",
      label: "Size", type: "size",
      value: "clamp(1rem, 0.96rem + 0.2vw, 1.0625rem)" },
    { panel: "body", group: "", key: "--lede-size",
      label: "Subtitle size", type: "size",
      value: "clamp(1rem, 0.96rem + 0.3vw, 1.125rem)",
      hint: "Intro text under section, hero and banner titles" },
    { panel: "body", group: "", key: "--body-leading",
      label: "Line height", type: "range", value: 1.65,
      min: 1.3, max: 2, step: 0.05, unit: "" },

    { panel: "eyebrows", group: "", key: "--eyebrow-weight",
      label: "Weight", type: "select", value: "700", options: WEIGHTS,
      weightOf: "--font-body" },
    { panel: "eyebrows", group: "", key: "--eyebrow-size",
      label: "Size", type: "size",
      value: "clamp(0.75rem, 0.72rem + 0.15vw, 0.8125rem)" },
    { panel: "eyebrows", group: "", key: "--eyebrow-case",
      label: "Case", type: "select", value: "uppercase", options: CASES },
    { panel: "eyebrows", group: "", key: "--eyebrow-tracking",
      label: "Letter spacing", type: "range", value: 0.16,
      min: 0, max: 0.3, step: 0.01, unit: "em" },

    { panel: "buttons", group: "Light sections", key: "--btn-bg",
      label: "Background", type: "color", follows: "--primary" },
    { panel: "buttons", group: "Light sections", key: "--btn-text",
      label: "Text", type: "color", value: "#ffffff" },
    { panel: "buttons", group: "Light sections", key: "--btn-hover-bg",
      label: "Hover bg", type: "color",
      cssDefault: "var(--primary-dark)", linkText: "Primary, darker",
      defaultLink: { base: "--primary", shade: -30 },
      hint: "Darker shade of Primary until changed" },
    { panel: "buttons", group: "Light sections", key: "--btn-hover-text",
      label: "Hover text", type: "color", follows: "--btn-text" },
    { panel: "buttons", group: "Dark sections", key: "--btn-light-bg",
      label: "Background", type: "color", value: "#ffffff" },
    { panel: "buttons", group: "Dark sections", key: "--btn-light-text",
      label: "Text", type: "color", follows: "--primary" },
    { panel: "buttons", group: "Dark sections",
      key: "--btn-light-hover-bg", label: "Hover bg", type: "color",
      value: "#f6f3ee" },
    { panel: "buttons", group: "Dark sections",
      key: "--btn-light-hover-text", label: "Hover text", type: "color",
      follows: "--btn-light-text" },
    { panel: "buttons", group: "Shape", key: "--btn-radius",
      label: "Corner radius", type: "range", value: 0,
      min: 0, max: 3, step: 0.125, unit: "rem" },
    { panel: "buttons", group: "Shape", key: "--btn-border-width",
      label: "Border width", type: "range", value: 2,
      min: 0, max: 4, step: 1, unit: "px" },
    { panel: "buttons", group: "Shape", key: "--btn-pad-y",
      label: "Padding top, bottom", type: "range", value: 0.875,
      min: 0.5, max: 1.5, step: 0.0625, unit: "rem" },
    { panel: "buttons", group: "Shape", key: "--btn-pad-x",
      label: "Padding sides", type: "range", value: 1.75,
      min: 1, max: 3, step: 0.125, unit: "rem" },
    { panel: "buttons", group: "Text", key: "--btn-size",
      label: "Size", type: "range", value: 0.875,
      min: 0.75, max: 1.125, step: 0.03125, unit: "rem" },
    { panel: "buttons", group: "Text", key: "--btn-weight",
      label: "Weight", type: "select", value: "700", options: WEIGHTS,
      weightOf: "--font-body" },
    { panel: "buttons", group: "Text", key: "--btn-case",
      label: "Case", type: "select", value: "uppercase", options: CASES },
    { panel: "buttons", group: "Text", key: "--btn-tracking",
      label: "Letter spacing", type: "range", value: 0.08,
      min: 0, max: 0.2, step: 0.01, unit: "em" },

    { panel: "corners", group: "Corners", key: "--radius-card",
      label: "Cards", type: "range", value: 0,
      min: 0, max: 2, step: 0.125, unit: "rem" },
    { panel: "corners", group: "Corners", key: "--radius-image",
      label: "Images", type: "range", value: 0,
      min: 0, max: 2, step: 0.125, unit: "rem" },
    { panel: "corners", group: "Border color", key: "--line",
      label: "Color", type: "color", value: "#e2ddd4",
      hint: "Borders and dividers" },
    { panel: "spacing", group: "", key: "--space-scale",
      label: "Section padding", type: "range", value: 1,
      min: 0.6, max: 1.5, step: 0.05, unit: "", suffix: "x" },
    { panel: "spacing", group: "", key: "--container-max",
      label: "Content width", type: "range", value: 82.5,
      min: 60, max: 100, step: 2.5, unit: "rem" },

    { panel: "titles", group: "Categories", key: "--ts-c1",
      label: "C1 card titles", type: "size",
      value: "1.625rem",
      items: ["v-cat-overlay"] },
    { panel: "titles", group: "Categories", key: "--ts-c2",
      label: "C2 card titles", type: "size",
      value: "1.6rem",
      items: ["v-cat-card"] },
    { panel: "titles", group: "Categories", key: "--ts-c3",
      label: "C3 tile titles", type: "size",
      value: "1.5rem",
      items: ["v-cat-bento"] },
    { panel: "titles", group: "Categories", key: "--ts-c3-feature",
      label: "C3 feature tile title", type: "size",
      value: "clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem)",
      items: ["v-cat-bento"] },
    { panel: "titles", group: "Categories", key: "--ts-c5",
      label: "C5 tile labels", type: "size",
      value: "1.25rem",
      items: ["v-cat-frame"] },
    { panel: "titles", group: "About", key: "--ts-a1-number",
      label: "A1 stat numbers", type: "size",
      value: "clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem)",
      items: ["v-about-split"] },
    { panel: "titles", group: "About", key: "--ts-a1-label",
      label: "A1 stat labels", type: "size",
      value: "calc(var(--body-size) * 0.82)",
      items: ["v-about-split"] },
    { panel: "titles", group: "About", key: "--ts-a2",
      label: "A2 pillar titles", type: "size",
      value: "1.375rem",
      items: ["v-about-story"] },
    { panel: "titles", group: "About", key: "--ts-a4-number",
      label: "A4 badge number", type: "size",
      value: "clamp(2rem, 1.6rem + 1.6vw, 2.75rem)",
      items: ["v-about-values"] },
    { panel: "titles", group: "About", key: "--ts-a4-label",
      label: "A4 badge label", type: "size",
      value: "calc(var(--body-size) * 0.82)",
      items: ["v-about-values"] },
    { panel: "titles", group: "About", key: "--ts-a5",
      label: "A5 card title", type: "size",
      value: "clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)",
      items: ["v-about-overlap"] },
    { panel: "titles", group: "Services", key: "--ts-s1",
      label: "S1 card titles", type: "size",
      value: "1.5rem",
      items: ["v-services-icon"] },
    { panel: "titles", group: "Services", key: "--ts-s2",
      label: "S2 card titles", type: "size",
      value: "1.375rem",
      items: ["v-services-image"] },
    { panel: "titles", group: "Services", key: "--ts-s3",
      label: "S3 service titles", type: "size",
      value: "1.375rem",
      items: ["v-services-list"] },
    { panel: "titles", group: "Services", key: "--ts-s4-number",
      label: "S4 step numbers", type: "size",
      value: "1.5rem",
      items: ["v-process"] },
    { panel: "titles", group: "Services", key: "--ts-s4",
      label: "S4 step titles", type: "size",
      value: "1.375rem",
      items: ["v-process"] },
    { panel: "titles", group: "Financing", key: "--ts-f5",
      label: "F5 card title", type: "size",
      value: "clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)",
      items: ["v-financing-overlap"] },
    { panel: "titles", group: "Why choose us", key: "--ts-w1",
      label: "W1 feature titles", type: "size",
      value: "1.0625rem",
      items: ["v-features"] },
    { panel: "titles", group: "Why choose us", key: "--ts-w2",
      label: "W2 stat numbers", type: "size",
      value: "clamp(2.5rem, 2rem + 2vw, 3.5rem)",
      items: ["v-stats"] },
    { panel: "titles", group: "Why choose us", key: "--ts-w3-number",
      label: "W3 reason numbers", type: "size",
      value: "1.75rem",
      items: ["v-why-split"] },
    { panel: "titles", group: "Why choose us", key: "--ts-w3",
      label: "W3 reason titles", type: "size",
      value: "1.25rem",
      items: ["v-why-split"] },
    { panel: "titles", group: "Why choose us", key: "--ts-w4",
      label: "W4 card titles", type: "size",
      value: "1.375rem",
      items: ["v-why-cards"] },
    { panel: "titles", group: "Testimonials", key: "--ts-t5",
      label: "T5 quote text", type: "size",
      value: "clamp(1.375rem, 1.1rem + 1vw, 1.875rem)",
      items: ["v-reviews-slider"] },
    { panel: "titles", group: "Testimonials", key: "--ts-t8",
      label: "T8 reviewer names", type: "size",
      value: "1.125rem",
      items: ["v-reviews-cover"] },
    { panel: "titles", group: "FAQs", key: "--ts-faq",
      label: "FAQ questions", type: "size",
      value: "1.125rem",
      items: ["v-faq", "v-faq-split", "v-faq-columns", "v-faq-image"] },
    { panel: "titles", group: "Interior pages", key: "--ts-ia2",
      label: "IA2 highlight titles", type: "size",
      value: "1.25rem",
      items: ["v-page-story-alt"] },
    { panel: "titles", group: "Interior pages", key: "--ts-ia3",
      label: "IA3 value titles", type: "size",
      value: "1.375rem",
      items: ["v-page-mission"] },
    { panel: "titles", group: "Interior pages", key: "--ts-it1",
      label: "IT1 names", type: "size",
      value: "1.25rem",
      items: ["v-page-team-grid"] },
    { panel: "titles", group: "Interior pages", key: "--ts-it2",
      label: "IT2 names", type: "size",
      value: "1.375rem",
      items: ["v-page-team-bios"] },
    { panel: "titles", group: "Interior pages", key: "--ts-if1",
      label: "IF1 provider names", type: "size",
      value: "clamp(1.75rem, 1.6rem + 1vw, 2.5rem)",
      items: ["v-page-fin-rows"] },
    { panel: "titles", group: "Interior pages", key: "--ts-if2",
      label: "IF2 provider names", type: "size",
      value: "1.5rem",
      items: ["v-page-fin-alt"] },
    { panel: "titles", group: "Interior pages", key: "--ts-if3",
      label: "IF3 provider names", type: "size",
      value: "1.375rem",
      items: ["v-page-fin-cards"] },
    { panel: "titles", group: "Interior pages", key: "--ts-if4",
      label: "IF4 band title", type: "size",
      value: "clamp(1.5rem, 1rem + 2.4vw, 2.25rem)",
      items: ["v-page-fin-band"] },
    { panel: "titles", group: "Interior pages", key: "--ts-is1",
      label: "IS1 row titles", type: "size",
      value: "clamp(1.75rem, 1.4rem + 1.2vw, 2.375rem)",
      items: ["v-page-svc-rows"] },
    { panel: "titles", group: "Interior pages", key: "--ts-is2",
      label: "IS2 card titles", type: "size",
      value: "clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem)",
      items: ["v-page-svc-cards"] },
    { panel: "titles", group: "Interior pages", key: "--ts-is3",
      label: "IS3 card titles", type: "size",
      value: "clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem)",
      items: ["v-page-svc-overlap"] },
    { panel: "titles", group: "Interior pages", key: "--ts-ig1",
      label: "IG1 subtitle", type: "size",
      value: "1.5rem",
      items: ["v-page-text"] },
    { panel: "titles", group: "Interior pages", key: "--ts-ig3",
      label: "IG3 column titles", type: "size",
      value: "1.5rem",
      items: ["v-page-two-col"] },
    { panel: "titles", group: "Interior pages", key: "--ts-ig4",
      label: "IG4 feature titles", type: "size",
      value: "1.375rem",
      items: ["v-page-features"] },
    { panel: "titles", group: "Interior pages", key: "--ts-ig5",
      label: "IG5 band title", type: "size",
      value: "clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)",
      items: ["v-page-cta"] },

    { panel: "pagehero", group: "", key: "--page-hero-start",
      label: "Start color", type: "color", follows: "--primary" },
    { panel: "pagehero", group: "", key: "--page-hero-end",
      label: "End color", type: "color",
      cssDefault: "var(--primary-dark)", linkText: "Primary, darker",
      defaultLink: { base: "--primary", shade: -30 },
      hint: "Darker shade of Primary until changed" },
    { panel: "pagehero", group: "", key: "--page-hero-angle",
      label: "Direction", type: "select", value: "135deg", options: [
        ["90deg", "Left to right"],
        ["180deg", "Top to bottom"],
        ["135deg", "Diagonal"],
        ["45deg", "Diagonal, bottom up"],
      ] },
  ];

  const DARK_TEXT = "#1d1d1f";
  const CONTRAST_CHECKS = [
    { panel: "brand", label: "Headings (Primary) on white",
      fg: "var(--heading-color)", bg: "var(--bg)", min: 3 },
    { panel: "brand", label: "Eyebrows (Secondary) on white",
      fg: "var(--eyebrow-color)", bg: "var(--bg)", min: 4.5 },
    { panel: "brand", label: "White text on dark sections (Primary)",
      fg: "var(--ink-on-dark)", bg: "var(--dark-bg)", min: 4.5 },
    { panel: "brand", label: "Numbers and icons on dark sections",
      fg: "var(--accent-on-dark)", bg: "var(--dark-bg)", min: 3 },
    { panel: "pagehero", label: "White text on PH1 start color",
      fg: "var(--heading-on-dark)", bg: "var(--page-hero-start)", min: 4.5 },
    { panel: "pagehero", label: "White text on PH1 end color",
      fg: "var(--heading-on-dark)", bg: "var(--page-hero-end)", min: 4.5 },
    { panel: "buttons", label: "Button text",
      fg: "var(--btn-text)", bg: "var(--btn-bg)", min: 4.5 },
    { panel: "buttons", label: "Button text on hover",
      fg: "var(--btn-hover-text)", bg: "var(--btn-hover-bg)", min: 4.5 },
    { panel: "buttons", label: "Dark-background button text",
      fg: "var(--btn-light-text)", bg: "var(--btn-light-bg)", min: 4.5 },
    { panel: "buttons", label: "Dark-background button on hover",
      fg: "var(--btn-light-hover-text)", bg: "var(--btn-light-hover-bg)",
      min: 4.5 },
    { panel: "buttons", label: "Outline button on dark sections",
      fg: "var(--btn-light-bg)", bg: "var(--dark-bg)", min: 4.5 },
  ];

  const CONTRAST_ALIASES = {
    "--heading-color": "--primary",
    "--eyebrow-color": "--secondary",
    "--dark-bg": "--primary",
    "--accent-on-dark": "--accent",
  };

  const BUTTON_PIECES = ".btn, .text-link";

  const CAT_TAB = "[data-tabs-list] [role='tab']";

  const STYLE_PIECES = "[data-edit], [class*='__card'], [class*='__item'], " +
    `[class*='__tile'], [class*='__panel'], ${BUTTON_PIECES}`;

  const PRESET_KEY = "section-finder-preset";
  const THEME_PRESETS = {
    upscale: {
      label: "Upscale",
      values: {
        "--line": "#e8e2da",
        "--font-display": "Playfair Display",
        "--font-body": "Work Sans",
        "--heading-weight": "400",
        "--heading-tracking": 0.01,
        "--heading-leading": 1.1,
        "--hero-title-size": "clamp(2.25rem, 1.5rem + 3.5vw, 5.5rem)",
        "--title-size": "clamp(2rem, 1.6rem + 1.6vw, 3.25rem)",
        "--body-leading": 1.75,
        "--body-weight": "400",
        "--eyebrow-size": "clamp(0.6875rem, 0.66rem + 0.15vw, 0.75rem)",
        "--eyebrow-weight": "600",
        "--eyebrow-case": "uppercase",
        "--eyebrow-tracking": 0.24,
        "--btn-radius": 0,
        "--btn-border-width": 1,
        "--btn-pad-y": 1,
        "--btn-pad-x": 2.25,
        "--btn-size": 0.8125,
        "--btn-weight": "600",
        "--btn-case": "uppercase",
        "--btn-tracking": 0.16,
        "--radius-card": 0,
        "--radius-image": 0,
        "--space-scale": 1.25,
        "--container-max": 80,
      },
    },
    professional: {
      label: "Professional",
      values: {
        "--line": "#e6e8ee",
        "--font-display": "Lora",
        "--font-body": "DM Sans",
        "--heading-weight": "600",
        "--heading-tracking": 0,
        "--heading-leading": 1.2,
        "--hero-title-size": "clamp(2.25rem, 1.5rem + 3.5vw, 4.5rem)",
        "--title-size": "clamp(2rem, 1.6rem + 1.6vw, 2.75rem)",
        "--body-leading": 1.7,
        "--body-weight": "400",
        "--eyebrow-size": "clamp(0.75rem, 0.72rem + 0.15vw, 0.8125rem)",
        "--eyebrow-weight": "700",
        "--eyebrow-case": "uppercase",
        "--eyebrow-tracking": 0.12,
        "--btn-radius": 0.5,
        "--btn-border-width": 2,
        "--btn-pad-y": 0.875,
        "--btn-pad-x": 1.75,
        "--btn-size": 0.9375,
        "--btn-weight": "600",
        "--btn-case": "none",
        "--btn-tracking": 0.02,
        "--radius-card": 1,
        "--radius-image": 1,
        "--space-scale": 1,
        "--container-max": 90,
      },
    },
    modern: {
      label: "Modern",
      values: {
        "--line": "#e5e7eb",
        "--font-display": "Manrope",
        "--font-body": "Inter",
        "--heading-weight": "700",
        "--heading-tracking": -0.02,
        "--heading-leading": 1.05,
        "--hero-title-size": "clamp(2.25rem, 1.5rem + 3.5vw, 5rem)",
        "--title-size": "clamp(2rem, 1.6rem + 1.6vw, 3rem)",
        "--body-leading": 1.6,
        "--body-weight": "400",
        "--eyebrow-size": "clamp(0.75rem, 0.72rem + 0.15vw, 0.8125rem)",
        "--eyebrow-weight": "600",
        "--eyebrow-case": "none",
        "--eyebrow-tracking": 0.02,
        "--btn-radius": 3,
        "--btn-border-width": 2,
        "--btn-pad-y": 0.875,
        "--btn-pad-x": 1.75,
        "--btn-size": 0.9375,
        "--btn-weight": "600",
        "--btn-case": "none",
        "--btn-tracking": 0,
        "--radius-card": 1.5,
        "--radius-image": 1.5,
        "--space-scale": 1.1,
        "--container-max": 85,
      },
    },
  };

  /* ================================
     FAQ ACCORDION
     ================================ */

  /**
   * Initializes an accessible accordion from components-lib faq-accordion.js.
   * @param {!HTMLElement} root Container holding the FAQ items.
   * @param {{triggerSelector: (string|undefined),
   *     closeOthers: (boolean|undefined)}=} config Options.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initFaqAccordion(root, config = {}) {
    const cfg = {
      triggerSelector: ".faq__trigger",
      closeOthers: true,
      ...config,
    };
    const triggers = [...root.querySelectorAll(cfg.triggerSelector)];

    if (!triggers.length) {
      return { destroy() {} };
    }

    /**
     * Opens or closes one item.
     * @param {!HTMLElement} trigger The item's button.
     * @param {boolean} open Target state.
     * @return {void}
     */
    const setState = (trigger, open) => {
      const panel = document.getElementById(
        trigger.getAttribute("aria-controls")
      );
      trigger.setAttribute("aria-expanded", String(open));
      if (panel) {
        panel.hidden = !open;
      }
    };

    /**
     * Toggles the clicked item.
     * @param {!Event} event Click event.
     * @return {void}
     */
    const handleClick = (event) => {
      const trigger = event.currentTarget;
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      if (cfg.closeOthers) {
        triggers
          .filter((item) => item !== trigger)
          .forEach((item) => setState(item, false));
      }
      setState(trigger, !isOpen);
    };

    /**
     * Moves focus between triggers with arrow, Home and End keys.
     * @param {!KeyboardEvent} event Keydown event.
     * @return {void}
     */
    const handleKeydown = (event) => {
      if (event.target.isContentEditable) {
        return;
      }
      const index = triggers.indexOf(event.currentTarget);
      const last = triggers.length - 1;
      let next = null;

      switch (event.key) {
        case "ArrowDown":
          next = index === last ? 0 : index + 1;
          break;
        case "ArrowUp":
          next = index === 0 ? last : index - 1;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = last;
          break;
        default:
          return;
      }
      event.preventDefault();
      triggers[next].focus();
    };

    for (const trigger of triggers) {
      trigger.addEventListener("click", handleClick);
      trigger.addEventListener("keydown", handleKeydown);
    }

    return {
      destroy() {
        for (const trigger of triggers) {
          trigger.removeEventListener("click", handleClick);
          trigger.removeEventListener("keydown", handleKeydown);
        }
      },
    };
  }

  /* ================================
     PROCESS LINE
     ================================ */

  /**
   * Fills the process line and number circles as the steps scroll by.
   * @param {!HTMLElement} root The step list with data-process.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initProcessLine(root) {
    const steps = [...root.querySelectorAll("[data-process-step]")];
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    if (steps.length < 2) {
      return { destroy() {} };
    }

    /**
     * Measures the circles and updates the line and active steps.
     * @return {void}
     */
    const update = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      if (!box.height) {
        return;
      }
      const centers = steps.map((step) => {
        const mark = step.firstElementChild.getBoundingClientRect();
        return mark.top + mark.height / 2;
      });
      const first = centers[0];
      const last = centers[centers.length - 1];
      const anchor = window.innerHeight * 0.6;
      const progress = motion.matches ? 1 :
        Math.min(1, Math.max(0, (anchor - first) / (last - first)));

      root.style.setProperty("--line-top", `${first - box.top}px`);
      root.style.setProperty("--line-bottom", `${box.bottom - last}px`);
      root.style.setProperty("--progress", progress.toFixed(3));
      steps.forEach((step, index) => {
        step.classList.toggle("is-active",
          motion.matches || centers[index] <= anchor);
      });
    };

    /**
     * Runs one update on the next frame.
     * @return {void}
     */
    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return {
      destroy() {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        window.cancelAnimationFrame(frame);
      },
    };
  }

  /* ================================
     REVIEWS SLIDER
     ================================ */

  /**
   * One-review-per-slide carousel adapted from components-lib
   * review-carousel.js: autoplay, dots, arrow keys, swipe and a pause
   * toggle. Autoplay holds while the pointer or focus is on it.
   * @param {!HTMLElement} root Carousel with data-reviews-slider.
   * @param {{interval: (number|undefined),
   *     swipe: (number|undefined)}=} config Options.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initReviewsSlider(root, config = {}) {
    const cfg = { interval: 6000, swipe: 50, ...config };
    const track = root.querySelector(".reviews-slider__track");
    const viewport = root.querySelector(".reviews-slider__viewport");
    const slides = [...root.querySelectorAll(".reviews-slider__slide")];
    const prevBtn = root.querySelector(".reviews-slider__btn--prev");
    const nextBtn = root.querySelector(".reviews-slider__btn--next");
    const pauseBtn = root.querySelector(".reviews-slider__btn--pause");
    const dotsWrap = root.querySelector(".reviews-slider__dots");

    if (!track || !viewport || !slides.length) {
      return { destroy() {} };
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const interval = motion.matches ? 0 : cfg.interval;
    let current = 0;
    let timer = 0;
    let paused = interval === 0;
    let startX = null;
    let dots = [];

    /**
     * Moves the track, hides off-screen slides and syncs the dots.
     * @return {void}
     */
    const render = () => {
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, index) => {
        const isCurrent = index === current;
        slide.inert = !isCurrent;
        slide.setAttribute("aria-hidden", String(!isCurrent));
      });
      dots.forEach((dot, index) => {
        const isCurrent = index === current;
        dot.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    };

    /**
     * Shows one slide, wrapping past either end.
     * @param {number} index Target slide.
     * @return {void}
     */
    const goTo = (index) => {
      const total = slides.length;
      current = ((index % total) + total) % total;
      render();
    };

    /**
     * Stops autoplay and lets screen readers announce manual changes.
     * @return {void}
     */
    const hold = () => {
      window.clearInterval(timer);
      timer = 0;
      viewport.setAttribute("aria-live", "polite");
    };

    /**
     * Starts autoplay unless paused, hovered or focused.
     * @return {void}
     */
    const play = () => {
      hold();
      const held = root.matches(":hover") ||
        root.contains(document.activeElement);
      if (paused || held) {
        return;
      }
      viewport.setAttribute("aria-live", "off");
      timer = window.setInterval(() => goTo(current + 1), interval);
    };

    /**
     * Reflects the autoplay state on the pause toggle.
     * @return {void}
     */
    const syncPause = () => {
      if (!pauseBtn) {
        return;
      }
      const icon = pauseBtn.querySelector("[data-pause-icon]");
      pauseBtn.hidden = interval === 0;
      pauseBtn.setAttribute("aria-label",
        paused ? "Play reviews" : "Pause reviews");
      if (icon) {
        icon.textContent = paused ? "play_arrow" : "pause";
      }
    };

    /**
     * Changes slides with the arrow keys.
     * @param {!KeyboardEvent} event Keydown event.
     * @return {void}
     */
    const handleKeydown = (event) => {
      if (event.target.isContentEditable) {
        return;
      }
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          goTo(current - 1);
          break;
        case "ArrowRight":
          event.preventDefault();
          goTo(current + 1);
          break;
        default:
          break;
      }
    };

    /**
     * Records where a touch or pen swipe starts.
     * @param {!PointerEvent} event Pointer event.
     * @return {void}
     */
    const handleDown = (event) => {
      startX = event.pointerType === "mouse" ? null : event.clientX;
    };

    /**
     * Changes slides when a swipe travels far enough.
     * @param {!PointerEvent} event Pointer event.
     * @return {void}
     */
    const handleUp = (event) => {
      if (startX === null) {
        return;
      }
      const delta = event.clientX - startX;
      startX = null;
      if (Math.abs(delta) >= cfg.swipe) {
        goTo(delta < 0 ? current + 1 : current - 1);
      }
    };

    /**
     * Restarts autoplay once focus leaves the carousel.
     * @param {!FocusEvent} event Focusout event.
     * @return {void}
     */
    const handleFocusOut = (event) => {
      if (!root.contains(event.relatedTarget)) {
        play();
      }
    };

    const handlePrev = () => goTo(current - 1);
    const handleNext = () => goTo(current + 1);
    const handlePause = () => {
      paused = !paused;
      syncPause();
      if (paused) {
        hold();
      }
    };
    const handleCancel = () => {
      startX = null;
    };

    slides.forEach((slide, index) => {
      slide.setAttribute("aria-label", `${index + 1} of ${slides.length}`);
    });

    if (dotsWrap) {
      dotsWrap.textContent = "";
      dots = slides.map((_slide, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "reviews-slider__dot";
        dot.setAttribute("aria-label", `Go to review ${index + 1}`);
        dot.addEventListener("click", () => goTo(index));
        dotsWrap.appendChild(dot);
        return dot;
      });
    }

    prevBtn?.addEventListener("click", handlePrev);
    nextBtn?.addEventListener("click", handleNext);
    pauseBtn?.addEventListener("click", handlePause);
    root.addEventListener("keydown", handleKeydown);
    root.addEventListener("mouseenter", hold);
    root.addEventListener("mouseleave", play);
    root.addEventListener("focusin", hold);
    root.addEventListener("focusout", handleFocusOut);
    viewport.addEventListener("pointerdown", handleDown);
    viewport.addEventListener("pointerup", handleUp);
    viewport.addEventListener("pointercancel", handleCancel);

    render();
    syncPause();
    play();

    return {
      destroy() {
        hold();
        prevBtn?.removeEventListener("click", handlePrev);
        nextBtn?.removeEventListener("click", handleNext);
        pauseBtn?.removeEventListener("click", handlePause);
        root.removeEventListener("keydown", handleKeydown);
        root.removeEventListener("mouseenter", hold);
        root.removeEventListener("mouseleave", play);
        root.removeEventListener("focusin", hold);
        root.removeEventListener("focusout", handleFocusOut);
        viewport.removeEventListener("pointerdown", handleDown);
        viewport.removeEventListener("pointerup", handleUp);
        viewport.removeEventListener("pointercancel", handleCancel);
      },
    };
  }

  /* ================================
     REVIEWS COVERFLOW
     ================================ */

  /**
   * Coverflow review carousel: the current card sits in front, its
   * neighbors show dimmed behind it. Prev and next buttons, arrow keys,
   * swipe and a click on a side card change slides. No autoplay.
   * @param {!HTMLElement} root Carousel with data-reviews-cover.
   * @param {{swipe: (number|undefined)}=} config Options.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initReviewsCover(root, config = {}) {
    const cfg = { swipe: 50, ...config };
    const stage = root.querySelector(".reviews-cover__stage");
    const cards = [...root.querySelectorAll(".reviews-cover__card")];
    const prevBtn = root.querySelector(".reviews-cover__btn--prev");
    const nextBtn = root.querySelector(".reviews-cover__btn--next");

    if (!stage || !cards.length) {
      return { destroy() {} };
    }

    const total = cards.length;
    let current = 0;
    let startX = null;

    /**
     * Places every card by its distance from the current one.
     * @return {void}
     */
    const render = () => {
      cards.forEach((card, index) => {
        let offset = (((index - current) % total) + total) % total;
        if (offset > total / 2) {
          offset -= total;
        }
        const pos = Math.abs(offset) <= 1 ?
          String(offset) :
          (offset < 0 ? "before" : "after");
        card.dataset.pos = pos;
        card.setAttribute("aria-hidden", String(offset !== 0));
      });
    };

    /**
     * Shows one card, wrapping past either end, and announces it.
     * @param {number} index Target card.
     * @return {void}
     */
    const goTo = (index) => {
      current = ((index % total) + total) % total;
      stage.setAttribute("aria-live", "polite");
      render();
    };

    /**
     * Changes cards with the arrow keys.
     * @param {!KeyboardEvent} event Keydown event.
     * @return {void}
     */
    const handleKeydown = (event) => {
      if (event.target.isContentEditable) {
        return;
      }
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          goTo(current - 1);
          break;
        case "ArrowRight":
          event.preventDefault();
          goTo(current + 1);
          break;
        default:
          break;
      }
    };

    /**
     * Brings a clicked side card to the front.
     * @param {!MouseEvent} event Click event.
     * @return {void}
     */
    const handleCardClick = (event) => {
      const card = event.target.closest(".reviews-cover__card");
      if (card && (card.dataset.pos === "-1" || card.dataset.pos === "1")) {
        goTo(current + Number(card.dataset.pos));
      }
    };

    /**
     * Records where a touch or pen swipe starts.
     * @param {!PointerEvent} event Pointer event.
     * @return {void}
     */
    const handleDown = (event) => {
      startX = event.pointerType === "mouse" ? null : event.clientX;
    };

    /**
     * Changes cards when a swipe travels far enough.
     * @param {!PointerEvent} event Pointer event.
     * @return {void}
     */
    const handleUp = (event) => {
      if (startX === null) {
        return;
      }
      const delta = event.clientX - startX;
      startX = null;
      if (Math.abs(delta) >= cfg.swipe) {
        goTo(delta < 0 ? current + 1 : current - 1);
      }
    };

    const handlePrev = () => goTo(current - 1);
    const handleNext = () => goTo(current + 1);
    const handleCancel = () => {
      startX = null;
    };

    cards.forEach((card, index) => {
      card.setAttribute("aria-label", `${index + 1} of ${total}`);
    });
    if (prevBtn) {
      prevBtn.hidden = total < 2;
    }
    if (nextBtn) {
      nextBtn.hidden = total < 2;
    }

    prevBtn?.addEventListener("click", handlePrev);
    nextBtn?.addEventListener("click", handleNext);
    root.addEventListener("keydown", handleKeydown);
    stage.addEventListener("click", handleCardClick);
    stage.addEventListener("pointerdown", handleDown);
    stage.addEventListener("pointerup", handleUp);
    stage.addEventListener("pointercancel", handleCancel);

    render();

    return {
      destroy() {
        prevBtn?.removeEventListener("click", handlePrev);
        nextBtn?.removeEventListener("click", handleNext);
        root.removeEventListener("keydown", handleKeydown);
        stage.removeEventListener("click", handleCardClick);
        stage.removeEventListener("pointerdown", handleDown);
        stage.removeEventListener("pointerup", handleUp);
        stage.removeEventListener("pointercancel", handleCancel);
      },
    };
  }

  /* ================================
     CATEGORY TABS
     ================================ */

  /**
   * Builds one tab per data-tabs-panel from its data-tabs-name title, then
   * wires click, arrow key, Home and End navigation. Without JS every panel
   * shows, stacked.
   * @param {!HTMLElement} root Section with data-cat-tabs.
   * @return {{refresh: function(): void, destroy: function(): void}}
   *     Label refresh and cleanup handles.
   */
  function initCatTabs(root) {
    const list = root.querySelector("[data-tabs-list]");
    const panels = [...root.querySelectorAll("[data-tabs-panel]")];

    if (!list || !panels.length) {
      return { refresh() {}, destroy() {} };
    }

    const base = (root.getAttribute("aria-labelledby") || "tabs")
      .replace(/-title$/, "");
    const tabClass = list.classList[0].replace(/__list$/, "__tab");
    const tabs = panels.map((panel, index) => {
      const tab = document.createElement("button");
      const number = index + 1;
      tab.type = "button";
      tab.className = tabClass;
      tab.id = `${base}-tab-${number}`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", `${base}-panel-${number}`);
      panel.id = `${base}-panel-${number}`;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;
      return tab;
    });

    /**
     * Copies each panel title into its tab.
     * @return {void}
     */
    const refresh = () => {
      tabs.forEach((tab, index) => {
        const name = panels[index].querySelector("[data-tabs-name]");
        tab.textContent = (name && name.textContent.trim()) ||
          `Tab ${index + 1}`;
      });
    };

    /**
     * Shows one panel and hides the rest.
     * @param {number} index Tab to select.
     * @return {void}
     */
    const select = (index) => {
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[i].hidden = !active;
      });
    };

    /**
     * Selects the clicked tab.
     * @param {!Event} event Click event.
     * @return {void}
     */
    const handleClick = (event) => {
      const index = tabs.indexOf(event.target.closest("[role='tab']"));
      if (index > -1) {
        select(index);
      }
    };

    /**
     * Arrow, Home and End navigation between tabs.
     * @param {!KeyboardEvent} event Keydown event.
     * @return {void}
     */
    const handleKeydown = (event) => {
      const index = tabs.indexOf(event.target.closest("[role='tab']"));
      const last = tabs.length - 1;
      let next = -1;

      if (index < 0) {
        return;
      }
      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
          next = index === last ? 0 : index + 1;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          next = index === 0 ? last : index - 1;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = last;
          break;
        default:
          return;
      }
      event.preventDefault();
      select(next);
      tabs[next].focus();
    };

    list.replaceChildren(...tabs);
    refresh();
    select(0);
    list.addEventListener("click", handleClick);
    list.addEventListener("keydown", handleKeydown);

    return {
      refresh,
      destroy() {
        list.removeEventListener("click", handleClick);
        list.removeEventListener("keydown", handleKeydown);
        list.replaceChildren();
        for (const panel of panels) {
          for (const name of ["id", "role", "aria-labelledby", "tabindex",
            "hidden"]) {
            panel.removeAttribute(name);
          }
        }
      },
    };
  }

  /* ================================
     STAGGERED REVEALS
     ================================ */

  /**
   * Gives each revealing child a rising delay so cards fade in one
   * after another instead of all at once.
   * @param {!HTMLElement} root Group with data-stagger.
   * @param {{step: (number|undefined)}=} config Seconds between cards.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initStagger(root, config = {}) {
    const cfg = { step: 0.12, ...config };
    const items = [...root.children]
      .filter((child) => child.hasAttribute("data-scroll"));

    items.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${index * cfg.step}s`);
    });

    return {
      destroy() {
        items.forEach((item) => item.style.removeProperty("--reveal-delay"));
      },
    };
  }

  /* ================================
     HERO ZOOM
     ================================ */

  /**
   * Eases the hero photo from a slight zoom to rest once it loads.
   * Skipped when the visitor prefers reduced motion.
   * @param {!HTMLElement} root Hero with data-hero-zoom.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initHeroZoom(root) {
    const image = root.querySelector("img");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!image || motion.matches) {
      return { destroy() {} };
    }

    /**
     * Adds the rest state two frames later so the zoom transitions.
     * @return {void}
     */
    const settle = () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => root.classList.add("is-zoomed"));
      });
    };

    root.classList.add("hero-split--zoom");
    if (image.complete) {
      settle();
    } else {
      image.addEventListener("load", settle, { once: true });
      image.addEventListener("error", settle, { once: true });
    }

    return {
      destroy() {
        root.classList.remove("hero-split--zoom", "is-zoomed");
      },
    };
  }

  /* ================================
     SERVICES HOVER
     ================================ */

  /**
   * Highlights the hovered or focused service and shows its photo.
   * @param {!HTMLElement} root Section with data-services-hover.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initServicesHover(root) {
    const items = [...root.querySelectorAll("[data-services-item]")];
    const images = [...root.querySelectorAll("[data-services-image]")];

    /**
     * Marks one row and its photo active.
     * @param {number} index Row index.
     * @return {void}
     */
    const activate = (index) => {
      items.forEach((item, i) => {
        item.classList.toggle("is-active", i === index);
      });
      images.forEach((image, i) => {
        image.classList.toggle("is-active", i === index);
      });
    };

    const handlers = items.map((item, index) => {
      const handle = () => activate(index);
      item.addEventListener("mouseenter", handle);
      item.addEventListener("focusin", handle);
      return { item, handle };
    });

    return {
      destroy() {
        handlers.forEach(({ item, handle }) => {
          item.removeEventListener("mouseenter", handle);
          item.removeEventListener("focusin", handle);
        });
      },
    };
  }

  /* ================================
     BRAND SLIDER
     ================================ */

  /**
   * Duplicates the logos so the track loops without a gap, and wires the
   * pause toggle. Skipped when the visitor prefers reduced motion.
   * @param {!HTMLElement} root Section with data-brand-slider.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initBrandSlider(root) {
    const track = root.querySelector(".brand-slider__track");
    const toggle = root.querySelector(".brand-slider__toggle");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!track || motion.matches) {
      return { destroy() {} };
    }

    const MAX_ON_SCREEN = 6;
    const items = [...track.children];
    const sets = Math.ceil(MAX_ON_SCREEN / items.length);
    const clones = Array.from({ length: sets }, () => items).flat()
      .map((item) => {
        const clone = item.cloneNode(true);
        [clone, ...clone.querySelectorAll("[data-uid]")]
          .forEach((el) => el.removeAttribute("data-uid"));
        clone.querySelector("[data-card-tools]")?.remove();
        clone.dataset.brandClone = "";
        clone.setAttribute("aria-hidden", "true");
        clone.inert = true;
        return clone;
      });
    track.style.setProperty("--total-items", String(items.length));
    track.append(...clones);

    /**
     * Pauses or resumes the scrolling logos.
     * @return {void}
     */
    const handleToggle = () => {
      const paused = root.classList.toggle("is-paused");
      const icon = toggle.querySelector("[data-pause-icon]");
      toggle.setAttribute("aria-label",
        paused ? "Play brand logos" : "Pause brand logos");
      if (icon) {
        icon.textContent = paused ? "play_arrow" : "pause";
      }
    };

    toggle?.addEventListener("click", handleToggle);

    return {
      destroy() {
        toggle?.removeEventListener("click", handleToggle);
        clones.forEach((clone) => clone.remove());
        track.style.removeProperty("--total-items");
        root.classList.remove("is-paused");
      },
    };
  }

  /* ================================
     PARALLAX
     ================================ */

  /**
   * Moves the background photo slower than the page while the section
   * scrolls past. Skipped when the visitor prefers reduced motion.
   * @param {!HTMLElement} root Section with data-parallax.
   * @return {{destroy: function(): void}} Cleanup handle.
   */
  function initParallax(root) {
    const layer = root.querySelector("[data-parallax-layer]");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const speed = Number(root.dataset.parallaxSpeed) || 0.4;

    if (!layer || motion.matches) {
      return { destroy() {} };
    }

    let frame = 0;
    let bleed = 0;

    /**
     * Shifts the photo layer by how far the section center sits from the
     * viewport center.
     * @return {void}
     */
    const update = () => {
      frame = 0;
      const { top, height } = root.getBoundingClientRect();
      const offset = top + height / 2 - window.innerHeight / 2;
      const shift = Math.max(-bleed, Math.min(bleed, -offset * speed));
      layer.style.setProperty("--parallax-y", `${Math.round(shift)}px`);
    };

    /**
     * Grows the photo layer so it covers the section at the full shift.
     * @return {void}
     */
    const measure = () => {
      bleed = Math.ceil((window.innerHeight + root.offsetHeight) / 2 * speed);
      layer.style.setProperty("--parallax-bleed", `${bleed}px`);
      update();
    };

    /**
     * Batches scroll updates into one frame.
     * @return {void}
     */
    const request = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    measure();

    return {
      destroy() {
        observer.disconnect();
        window.removeEventListener("scroll", request);
        window.removeEventListener("resize", measure);
        window.cancelAnimationFrame(frame);
        layer.style.removeProperty("--parallax-y");
        layer.style.removeProperty("--parallax-bleed");
      },
    };
  }

  /* ================================
     TABS
     ================================ */

  /**
   * Vertical tab list from components-lib tabs.js with roving tabindex.
   * @param {!HTMLElement} root Element with role tablist.
   * @param {{onChange: (function(string): void|undefined)}=} config Options.
   * @return {{destroy: function(): void, activate: function(!Element)}}
   *     Cleanup and activate handles.
   */
  function initTabs(root, { onChange = () => {} } = {}) {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((tab) =>
      document.getElementById(tab.getAttribute("aria-controls"))
    );

    /**
     * Shows one tab's panel and hides the rest.
     * @param {!Element} tab The tab to activate.
     * @return {void}
     */
    const activate = (tab) => {
      tabs.forEach((item, index) => {
        const active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        panels[index].hidden = !active;
      });
      onChange(tab.getAttribute("aria-controls"));
    };

    /**
     * Activates the clicked tab.
     * @param {!Event} event Click event.
     * @return {void}
     */
    const handleClick = (event) => {
      activate(event.currentTarget);
    };

    /**
     * Arrow, Home and End navigation between tabs.
     * @param {!KeyboardEvent} event Keydown event.
     * @return {void}
     */
    const handleKeydown = (event) => {
      const index = tabs.indexOf(event.currentTarget);
      const last = tabs.length - 1;
      let next = null;

      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
          next = index === last ? 0 : index + 1;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          next = index === 0 ? last : index - 1;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = last;
          break;
        default:
          return;
      }
      event.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    };

    for (const tab of tabs) {
      tab.addEventListener("click", handleClick);
      tab.addEventListener("keydown", handleKeydown);
    }

    return {
      activate,
      current() {
        return tabs.find((tab) =>
          tab.getAttribute("aria-selected") === "true") || tabs[0];
      },
      hideAll() {
        for (const panel of panels) {
          panel.hidden = true;
        }
      },
      destroy() {
        for (const tab of tabs) {
          tab.removeEventListener("click", handleClick);
          tab.removeEventListener("keydown", handleKeydown);
        }
      },
    };
  }

  /* ================================
     COPY HELPERS
     ================================ */

  /**
   * Returns clean HTML for a catalog item's section, with its label comment.
   * @param {!HTMLElement} item The catalog item wrapper.
   * @return {string} Section markup ready to paste.
   */
  function getSectionMarkup(item) {
    const { label, clone } = cleanSection(item);
    const comment = label ? `<!--${label}-->\n` : "";
    return `${comment}${clone.outerHTML}\n`;
  }

  /**
   * Clones a catalog item's section without tool state.
   * @param {!HTMLElement} item The catalog item wrapper.
   * @param {?Map<string, string>=} styleClasses Class to add to each element
   *     styled in the Style tab, by element key. Omit to drop styling.
   * @return {{label: string, clone: !HTMLElement}} The comment label text
   *     and the cleaned section clone.
   */
  function cleanSection(item, styleClasses = null) {
    const section = item.lastElementChild;
    const clone = section.cloneNode(true);
    let label = "";
    let node = section.previousSibling;

    while (node && node.nodeType === Node.TEXT_NODE) {
      node = node.previousSibling;
    }
    if (node && node.nodeType === Node.COMMENT_NODE) {
      label = node.data;
    }

    for (const el of clone.querySelectorAll("[data-scroll]")) {
      el.setAttribute("data-scroll", "");
      el.removeAttribute("style");
    }
    if (clone.hasAttribute("data-scroll")) {
      clone.setAttribute("data-scroll", "");
      clone.style.removeProperty("transition");
      if (!clone.getAttribute("style")) {
        clone.removeAttribute("style");
      }
    }
    for (const trigger of clone.querySelectorAll("[aria-expanded]")) {
      trigger.setAttribute("aria-expanded", "false");
    }
    for (const panel of clone.querySelectorAll(".faq__answer")) {
      panel.hidden = true;
    }
    for (const list of clone.querySelectorAll("[data-process]")) {
      list.removeAttribute("style");
    }
    for (const step of clone.querySelectorAll("[data-process-step]")) {
      step.classList.remove("is-active");
    }
    for (const hero of [clone, ...clone.querySelectorAll("[data-hero-zoom]")]
      .filter((node) => node.hasAttribute("data-hero-zoom"))) {
      hero.classList.remove("hero-split--zoom", "is-zoomed");
    }
    for (const group of [clone,
      ...clone.querySelectorAll("[data-services-hover]")]
      .filter((node) => node.hasAttribute("data-services-hover"))) {
      for (const selector of ["[data-services-item]",
        "[data-services-image]"]) {
        group.querySelectorAll(selector).forEach((el, i) => {
          el.classList.toggle("is-active", i === 0);
        });
      }
    }
    for (const tabs of [clone, ...clone.querySelectorAll("[data-cat-tabs]")]
      .filter((node) => node.hasAttribute("data-cat-tabs"))) {
      tabs.querySelector("[data-tabs-list]")?.replaceChildren();
      for (const panel of tabs.querySelectorAll("[data-tabs-panel]")) {
        for (const name of ["id", "role", "aria-labelledby", "tabindex",
          "hidden"]) {
          panel.removeAttribute(name);
        }
      }
    }
    for (const copy of clone.querySelectorAll("[data-brand-clone]")) {
      copy.remove();
    }
    for (const row of clone.querySelectorAll("[data-provider]")) {
      if (row.hidden) {
        row.remove();
      } else {
        row.removeAttribute("data-provider");
      }
    }
    for (const brands of [clone,
      ...clone.querySelectorAll("[data-brand-slider]")]
      .filter((node) => node.hasAttribute("data-brand-slider"))) {
      brands.classList.remove("is-paused");
      brands.querySelector(".brand-slider__track")?.removeAttribute("style");
      const toggle = brands.querySelector(".brand-slider__toggle");
      if (toggle) {
        toggle.setAttribute("aria-label", "Pause brand logos");
        const icon = toggle.querySelector("[data-pause-icon]");
        if (icon) {
          icon.textContent = "pause";
        }
      }
    }
    for (const layer of clone.querySelectorAll("[data-parallax-layer]")) {
      layer.style.removeProperty("--parallax-y");
      layer.style.removeProperty("--parallax-bleed");
      if (!layer.getAttribute("style")) {
        layer.removeAttribute("style");
      }
    }
    for (const slider of clone.querySelectorAll("[data-reviews-slider]")) {
      slider.querySelector(".reviews-slider__track")?.removeAttribute("style");
      slider.querySelector(".reviews-slider__viewport")
        ?.removeAttribute("aria-live");
      for (const slide of slider.querySelectorAll(".reviews-slider__slide")) {
        slide.removeAttribute("inert");
        slide.removeAttribute("aria-hidden");
      }
      const dotsWrap = slider.querySelector(".reviews-slider__dots");
      if (dotsWrap) {
        dotsWrap.textContent = "";
      }
      const pauseBtn = slider.querySelector(".reviews-slider__btn--pause");
      if (pauseBtn) {
        pauseBtn.hidden = false;
        pauseBtn.setAttribute("aria-label", "Pause reviews");
        const icon = pauseBtn.querySelector("[data-pause-icon]");
        if (icon) {
          icon.textContent = "pause";
        }
      }
    }
    for (const cover of clone.querySelectorAll("[data-reviews-cover]")) {
      cover.querySelector(".reviews-cover__stage")
        ?.removeAttribute("aria-live");
      for (const card of cover.querySelectorAll(".reviews-cover__card")) {
        card.removeAttribute("data-pos");
        card.removeAttribute("aria-hidden");
      }
      for (const btn of cover.querySelectorAll(".reviews-cover__btn")) {
        btn.hidden = false;
      }
    }
    for (const el of clone.querySelectorAll("[data-style-hidden]")) {
      el.remove();
    }
    for (const el of [clone, ...clone.querySelectorAll("[data-style-key]")]
      .filter((node) => node.hasAttribute("data-style-key"))) {
      const name = styleClasses && styleClasses.get(el.dataset.styleKey);
      if (name) {
        el.classList.add(name);
        el.removeAttribute("data-edit-wrap");
      }
      el.removeAttribute("data-style-key");
    }
    for (const el of [clone, ...clone.querySelectorAll("[class]")]) {
      el.classList.remove("is-style-selected", "is-style-box",
        "is-image-selected", "is-arrange-selected", "is-nav-selected",
        "is-nav-hover");
      if (!el.classList.length) {
        el.removeAttribute("class");
      }
    }
    for (const el of clone.querySelectorAll("[data-edit]")) {
      el.removeAttribute("data-edit");
      el.removeAttribute("contenteditable");
      el.removeAttribute("spellcheck");
    }
    for (const wrap of clone.querySelectorAll("[data-edit-wrap]")) {
      wrap.replaceWith(...wrap.childNodes);
    }
    for (const icon of clone.querySelectorAll("[data-icon-edit]")) {
      for (const name of ["data-icon-edit", "tabindex", "role",
        "aria-label"]) {
        icon.removeAttribute(name);
      }
      icon.setAttribute("aria-hidden", "true");
    }
    for (const img of clone.querySelectorAll("img[data-ph]")) {
      if (img.getAttribute("src").startsWith("data:")) {
        img.setAttribute("src", img.dataset.ph);
      }
      img.removeAttribute("data-ph");
    }
    for (const img of clone.querySelectorAll("img[data-slot]")) {
      img.removeAttribute("data-slot");
    }
    for (const img of clone.querySelectorAll("img[data-image-pos]")) {
      img.classList.add(img.dataset.imagePos);
      img.removeAttribute("data-image-pos");
      for (const prop of POSITION_PROPS) {
        img.style.removeProperty(prop);
      }
      if (!img.getAttribute("style")) {
        img.removeAttribute("style");
      }
    }
    for (const tools of clone.querySelectorAll("[data-card-tools]")) {
      tools.remove();
    }
    for (const list of clone.querySelectorAll("[data-card-list]")) {
      list.removeAttribute("data-card-list");
      list.style.removeProperty("--cols");
      if (!list.getAttribute("style")) {
        list.removeAttribute("style");
      }
    }
    for (const el of [clone, ...clone.querySelectorAll("[data-uid]")]) {
      el.removeAttribute("data-uid");
      el.removeAttribute("data-card");
    }
    [...clone.querySelectorAll("[class*='head']")]
      .reverse()
      .filter((el) => !el.children.length && !el.textContent.trim())
      .forEach((el) => el.remove());
    if (!HERO_GROUPS.includes(item.dataset.group) &&
        !clone.querySelector("h2")) {
      clone.querySelectorAll("h3").forEach((el) => renameTag(el, "h2"));
    }
    for (const el of [clone, ...clone.querySelectorAll("[aria-labelledby]")]
      .filter((node) => node.hasAttribute("aria-labelledby"))) {
      const ids = el.getAttribute("aria-labelledby").split(/\s+/);
      if (ids.some((id) => clone.querySelector(`[id="${id}"]`))) {
        continue;
      }
      el.removeAttribute("aria-labelledby");
      el.setAttribute("aria-label", label.replace(/^\s*\d+\.\s*/, "")
        .replace(/^[^:]*:\s*/, "").trim().toLowerCase()
        .replace(/^./, (first) => first.toUpperCase()) || item.dataset.name);
    }

    return { label, clone };
  }

  /**
   * Writes text to the clipboard with a fallback for file:// pages.
   * @param {string} text Text to copy.
   * @return {!Promise<boolean>} True when the text reached the clipboard.
   */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      const { activeElement } = document;
      const host = document.querySelector("dialog[open]") || document.body;
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      host.append(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (fallbackError) {
        copied = false;
      }
      field.remove();
      if (activeElement instanceof HTMLElement) {
        activeElement.focus();
      }
      return copied;
    }
  }

  /**
   * Writes one value to localStorage and shows the result in the toolbar.
   * @param {string} key Storage key.
   * @param {string} value Stored text.
   * @return {void}
   */
  function storeItem(key, value) {
    const before = readRaw(key);
    try {
      window.localStorage.setItem(key, value);
      showSaveState(true);
      recordChange(key, before, value);
    } catch (error) {
      showSaveState(false);
    }
  }

  /* ================================
     UNDO HISTORY
     ================================ */

  /**
   * Lists every localStorage key that makes up a build. Save all backups,
   * Restore and Undo all use this list.
   * @return {!Array<string>} Storage keys.
   */
  function buildKeys() {
    return [STORAGE_KEY, PAGE_PICKS_KEY, THEME_KEY, PRESET_KEY,
      TEXT_KEY, CARDS_KEY, PROJECT_KEY, IMAGES_KEY, STYLE_KEY,
      PROVIDERS_KEY, LINKS_KEY, MOTION_KEY, ARRANGE_KEY, ADD_KEY, MOVES_KEY,
      ALIGN_KEY, WIDTH_KEY, ICONS_KEY, MEASURE_KEY, CUSTOM_KEY, PAGES_KEY,
      GLOBAL_STYLE_KEY];
  }

  /**
   * Reads one raw localStorage value.
   * @param {string} key Storage key.
   * @return {?string} Stored text, or null when missing or blocked.
   */
  function readRaw(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  /**
   * Reads the undo history for this tab.
   * @return {{past: !Array<!Object>, future: !Array<!Object>}} Steps.
   */
  function readHistory() {
    const isStep = (step) => isPlainObject(step) &&
      typeof step.t === "number" && isPlainObject(step.changes) &&
      Object.entries(step.changes).every(([key, change]) =>
        buildKeys().includes(key) && isPlainObject(change) &&
        [change.before, change.after].every((value) =>
          value === null || typeof value === "string"));
    try {
      const saved = JSON.parse(window.sessionStorage.getItem(HISTORY_KEY));
      const list = (name) => isPlainObject(saved) &&
        Array.isArray(saved[name]) ? saved[name].filter(isStep) : [];
      return { past: list("past"), future: list("future") };
    } catch (error) {
      return { past: [], future: [] };
    }
  }

  /**
   * Saves the undo history, dropping the oldest steps if storage is full.
   * @param {{past: !Array<!Object>, future: !Array<!Object>}} history Steps.
   * @return {void}
   */
  function writeHistory({ past, future }) {
    const keep = [...past];
    for (;;) {
      try {
        window.sessionStorage.setItem(HISTORY_KEY,
          JSON.stringify({ past: keep, future }));
        return;
      } catch (error) {
        if (!keep.length) {
          clearHistory();
          return;
        }
        keep.splice(0, Math.ceil(keep.length / 2));
      }
    }
  }

  /**
   * Forgets every undo step.
   * @return {void}
   */
  function clearHistory() {
    try {
      window.sessionStorage.removeItem(HISTORY_KEY);
    } catch (error) {
      return;
    }
  }

  /**
   * Adds one saved change to the undo history. Changes made within
   * HISTORY_MERGE_MS of each other (typing, dragging a slider) join one
   * step. Ignored until the tool has finished starting up.
   * @param {string} key Storage key.
   * @param {?string} before Value before the write.
   * @param {string} after Value written.
   * @return {void}
   */
  function recordChange(key, before, after) {
    if (!historyState.on || before === after ||
        !buildKeys().includes(key)) {
      return;
    }
    const { past } = readHistory();
    const now = Date.now();
    const last = past[past.length - 1];

    if (last && now - last.t < HISTORY_MERGE_MS) {
      const first = key in last.changes ? last.changes[key].before : before;
      past[past.length - 1] = {
        t: now,
        changes: { ...last.changes, [key]: { before: first, after } },
      };
    } else {
      past.push({ t: now, changes: { [key]: { before, after } } });
    }
    writeHistory({ past: past.slice(-HISTORY_LIMIT), future: [] });
  }

  /**
   * Updates the toolbar note that says whether changes are saved.
   * @param {boolean} saved Whether the last write worked.
   * @return {void}
   */
  function showSaveState(saved) {
    const note = document.querySelector("[data-save-status]");
    if (!note) {
      return;
    }
    const time = new Date().toLocaleTimeString([],
      { hour: "numeric", minute: "2-digit" });
    note.textContent = saved ?
      `Saved ${time}` :
      "Not saved: this browser is blocking storage. Export with Save all.";
    note.classList.toggle("is-error", !saved);
  }

  const flashTimers = new WeakMap();

  /**
   * Swaps a button's text briefly to confirm an action.
   * @param {!HTMLElement} button The button to update.
   * @param {string} message Temporary label.
   * @return {void}
   */
  function flashButton(button, message) {
    if (!button.dataset.label) {
      button.dataset.label = button.textContent;
    }
    button.textContent = message;
    window.clearTimeout(flashTimers.get(button));
    flashTimers.set(button, window.setTimeout(() => {
      button.textContent = button.dataset.label;
    }, RESET_DELAY));
  }

  /**
   * Copies text and reports the result on the button and to screen
   * readers.
   * @param {!HTMLElement} button Button to flash.
   * @param {string} text Text to copy.
   * @param {string} label Button label on success.
   * @param {string} message Screen reader message on success.
   * @return {!Promise<boolean>} True when the copy worked.
   */
  async function copyWithFeedback(button, text, label, message) {
    const copied = await copyText(text);
    flashButton(button, copied ? label : "Copy failed");
    announceStatus(copied ? message : "Copy failed. Try again.");
    return copied;
  }

  /**
   * Forgets every saved edit on the given sections: text, links, icons,
   * images, Style changes and removed pieces, cards, Arrange, added and
   * moved pieces, motion, align and width. IF1 also clears its providers.
   * @param {!Array<string>} ids Catalog item ids.
   * @return {void}
   */
  function clearSectionEdits(ids) {
    const drop = (key, matches) => {
      try {
        const saved = JSON.parse(readRaw(key));
        if (!isPlainObject(saved)) {
          return;
        }
        const kept = Object.entries(saved)
          .filter(([name]) => !matches(name));
        if (kept.length !== Object.keys(saved).length) {
          storeItem(key, JSON.stringify(Object.fromEntries(kept)));
        }
      } catch (error) {
        return;
      }
    };

    [TEXT_KEY, LINKS_KEY, ICONS_KEY, IMAGES_KEY, CARDS_KEY, ARRANGE_KEY,
      ADD_KEY, MOVES_KEY, MOTION_KEY, ALIGN_KEY, WIDTH_KEY, MEASURE_KEY]
      .forEach((key) => drop(key, (name) => ids.includes(name)));
    drop(STYLE_KEY, (name) => ids.includes(name.split(":")[0]));
    if (ids.some((id) =>
      document.getElementById(id)?.dataset.code === "IF1")) {
      storeItem(PROVIDERS_KEY, "[]");
    }
  }

  /* ================================
     PICK STORAGE
     ================================ */

  /**
   * Reads saved picks from localStorage.
   * @param {string} key Storage key for the homepage or interior page.
   * @return {!Array<string>} Saved item ids.
   */
  function readPicks(key) {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  /**
   * Saves picks to localStorage.
   * @param {string} key Storage key for the homepage or interior page.
   * @param {!Array<string>} picks Item ids in page order.
   * @return {void}
   */
  function savePicks(key, picks) {
    try {
      storeItem(key, JSON.stringify(picks));
    } catch (error) {
      return;
    }
  }

  /**
   * Moves data saved under the old section-catalog keys to the new keys.
   * @return {void}
   */
  function migrateStorage() {
    try {
      const storage = window.localStorage;
      for (const [oldKey, newKey] of LEGACY_KEYS) {
        const saved = storage.getItem(oldKey);
        if (saved !== null && storage.getItem(newKey) === null) {
          storage.setItem(newKey, saved);
        }
        storage.removeItem(oldKey);
      }
    } catch (error) {
      return;
    }
  }

  /**
   * Converts data saved under an old storage key to a new format once,
   * then deletes the old key.
   * @param {string} oldKey Old storage key.
   * @param {string} newKey New storage key.
   * @param {function(!Object): !Object} convert Turns old data into new.
   * @return {void}
   */
  function migrateLegacy(oldKey, newKey, convert) {
    try {
      const storage = window.localStorage;
      const raw = storage.getItem(oldKey);
      if (raw === null) {
        return;
      }
      const saved = JSON.parse(raw);
      if (storage.getItem(newKey) === null && isPlainObject(saved)) {
        storage.setItem(newKey, JSON.stringify(convert(saved)));
      }
      storage.removeItem(oldKey);
    } catch (error) {
      return;
    }
  }

  /**
   * Reads a linked color value such as "--primary|20" (Primary, 20%
   * lighter) or "#8b261d|-10" (that hex, 10% darker).
   * @param {*} value Stored value.
   * @return {?{base: string, shade: number}} Parts, or null.
   */
  function parseShade(value) {
    const match = SHADE_PATTERN.exec(String(value));
    if (!match || Math.abs(Number(match[2])) > SHADE_MAX) {
      return null;
    }
    return { base: match[1].toLowerCase(), shade: Number(match[2]) };
  }

  /**
   * Turns a linked color into CSS, mixing toward white or black.
   * @param {{base: string, shade: number}} parts Parsed value.
   * @return {string} CSS color.
   */
  function shadeCss({ base, shade }) {
    const color = base.startsWith("--") ? `var(${base})` : base;
    if (!shade) {
      return color;
    }
    const toward = shade > 0 ? "#ffffff" : "#000000";
    return `color-mix(in srgb, ${color} ${100 - Math.abs(shade)}%, ${toward})`;
  }

  /**
   * Checks a stored theme value against its control's type and limits.
   * @param {!Object} control Entry from THEME_CONTROLS.
   * @param {*} value Stored value.
   * @return {boolean} True when the value is safe to apply.
   */
  function isValidThemeValue(control, value) {
    switch (control.type) {
      case "color":
        return (value === "none" && Boolean(control.noneFollows)) ||
          (typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)) ||
          (control.panel !== "brand" && Boolean(parseShade(value)));
      case "range":
        return typeof value === "number" && Number.isFinite(value) &&
          value >= control.min && value <= control.max;
      case "font":
        return FONTS.some(({ name }) => name === value);
      case "size":
        return isSizeValue(value);
      default:
        return control.options.some(([option]) => option === value);
    }
  }

  /**
   * Builds a fluid size that grows from 80% at a 360px screen to the full
   * size at 1440px.
   * @param {number} rem Largest size in rem.
   * @return {string} A clamp() value.
   */
  function fluidSize(rem) {
    const round = (value) => Number(value.toFixed(3));
    const min = rem * 0.8;
    const slope = (rem - min) / (90 - 22.5);
    return `clamp(${round(min)}rem, ${round(min - slope * 22.5)}rem + ` +
      `${round(slope * 100)}vw, ${round(rem)}rem)`;
  }

  /**
   * Checks a typed font size: a length or a clamp, min, max or calc built
   * only from numbers, size units and math.
   * @param {*} value Typed or stored value.
   * @return {boolean} True when the value is a safe, valid font size.
   */
  function isSizeValue(value) {
    if (typeof value !== "string" || value.length > 120) {
      return false;
    }
    const rest = value.toLowerCase().replace(
      /clamp|calc|vmin|vmax|min|max|rem|em|px|vw|vh|vi|cqi|ch/g, "");
    return /^[\d.+\-*/%(), ]*$/.test(rest) && /\d/.test(value) &&
      CSS.supports("font-size", value);
  }

  /**
   * Reads saved theme values, keeping only known keys with valid values.
   * @return {!Object<string, (string|number)>} Changed variables by key.
   */
  function readTheme() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(THEME_KEY));
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        return {};
      }
      return Object.fromEntries(
        Object.entries(saved).filter(([key, value]) => {
          const control = THEME_CONTROLS.find((item) => item.key === key);
          return Boolean(control) && isValidThemeValue(control, value);
        })
      );
    } catch (error) {
      return {};
    }
  }

  /**
   * Saves theme values to localStorage.
   * @param {!Object<string, (string|number)>} theme Changed variables.
   * @return {void}
   */
  function saveTheme(theme) {
    try {
      storeItem(THEME_KEY, JSON.stringify(theme));
    } catch (error) {
      return;
    }
  }

  /**
   * Reads the saved style preset name.
   * @return {string} A THEME_PRESETS key, or "" for none.
   */
  function readPreset() {
    try {
      const saved = window.localStorage.getItem(PRESET_KEY) || "";
      return Object.hasOwn(THEME_PRESETS, saved) ? saved : "";
    } catch (error) {
      return "";
    }
  }

  /**
   * Saves the style preset name.
   * @param {string} name A THEME_PRESETS key, or "" for none.
   * @return {void}
   */
  function savePreset(name) {
    try {
      storeItem(PRESET_KEY, name);
    } catch (error) {
      return;
    }
  }

  /**
   * Reads the saved project name and NMG org slug.
   * @return {{name: string, slug: string}} Project settings.
   */
  function readProject() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(PROJECT_KEY));
      const name = isPlainObject(saved) && typeof saved.name === "string" ?
        saved.name.slice(0, 80) :
        "";
      const slug = isPlainObject(saved) && typeof saved.slug === "string" &&
        SLUG_PATTERN.test(saved.slug) ?
        saved.slug :
        "";
      return { name, slug };
    } catch (error) {
      return { name: "", slug: "" };
    }
  }

  /**
   * Saves the project name and NMG org slug.
   * @param {{name: string, slug: string}} project Project settings.
   * @return {void}
   */
  function saveProject(project) {
    try {
      storeItem(PROJECT_KEY, JSON.stringify(project));
    } catch (error) {
      return;
    }
  }

  /**
   * Sends a message to the screen reader live region.
   * @param {string} message Text to announce.
   * @return {void}
   */
  function announceStatus(message) {
    const status = document.querySelector("dialog[open] [role='status']") ||
      document.querySelector(".catalog-status");
    if (status) {
      status.textContent = message;
    }
  }

  /**
   * Resolves any CSS color value on the page to a hex code.
   * @param {string} value CSS color, such as "var(--primary-dark)".
   * @return {string} Hex color like "#14263f".
   */
  function computedHex(value) {
    const probe = document.createElement("span");
    probe.hidden = true;
    probe.style.color = value;
    document.body.append(probe);
    const resolved = getComputedStyle(probe).color;
    probe.remove();

    const scale = resolved.startsWith("color(") ? 255 : 1;
    const channels = (resolved.match(/-?[\d.]+/g) || [])
      .slice(0, 3)
      .map((part) => Math.round(Math.min(255, Math.max(0, part * scale))));
    return `#${channels
      .map((part) => part.toString(16).padStart(2, "0"))
      .join("")}`;
  }

  /* ================================
     THEME CONTROLS
     ================================ */

  /**
   * Builds the markup for one theme control.
   * @param {!Object} control Entry from THEME_CONTROLS.
   * @param {string=} prefix Id prefix, so a control can show twice.
   * @return {string} Field HTML.
   */
  function fieldMarkup(control, prefix = "") {
    const { key, label, type } = control;
    const id = `${prefix}theme${key}`;
    const source = THEME_CONTROLS.find((item) => item.key === control.follows);
    const hintText = source ?
      `Matches ${source.label} until changed` :
      control.hint;
    const hintId = `${id}-hint`;
    const described = hintText ? ` aria-describedby="${hintId}"` : "";
    const note = control.hint && !source && !control.cssDefault ?
      `<p class="wf-note" id="${hintId}">${control.hint}</p>` :
      "";
    const hint = hintText && !note ?
      `<span class="visually-hidden" id="${hintId}">${hintText}</span>` :
      "";
    const linkText = control.linkText ||
      (source ? source.label : "");
    const tunable = type === "color" && control.panel !== "brand";
    const link = linkText || tunable ? `
      <span class="wf-link${tunable ? " wf-link--compact" : ""}"
        data-link-key="${key}"
        data-link-default="${linkText}" aria-hidden="true">
        <span class="material-symbols-outlined">link</span><span
          data-link-text>${linkText}</span>
      </span>` : "";
    const quick = tunable ? `
      <span class="wf-quick" role="group"
        aria-label="${label}: use a brand color">
        ${BRAND_LINKS.map(([brand, name]) => `
          <button class="wf-quick__dot wf-tune__dot--${brand.slice(2)}"
            type="button" data-tune-key="${key}" data-tune-brand="${brand}"
            aria-pressed="false" aria-label="Use ${name}"
            title="${name}"></button>`).join("")}
      </span>` : "";
    const noneSource = THEME_CONTROLS.find(
      (item) => item.key === control.noneFollows);
    const none = noneSource ? `
      <label class="theme-field__none">
        <input type="checkbox" data-key="${key}" data-part="none">
        <span>No accent color (use ${noneSource.label})</span>
      </label>` : "";

    /**
     * Wraps a control in a label and value row.
     * @param {string} body Control markup.
     * @param {string=} extra Markup that spans the full row below.
     * @return {string} Row HTML.
     */
    const row = (body, extra = "") => `
      <div class="theme-field wf-row">
        <div class="wf-row__label">
          <label class="theme-field__label wf-label" for="${id}"
            data-label="${key}"${hintText ? ` title="${hintText}"` : ""}>
            ${label}</label>
        </div>
        <div class="wf-row__control">${body}</div>
        ${extra}
        ${note}
        ${hint}
      </div>`;

    /**
     * Builds a segmented radio group.
     * @param {!Array<!Array<string>>} options Value and text pairs.
     * @param {string} part Optional data-part for the radios.
     * @param {string} name Radio group name.
     * @param {string} groupLabel Accessible group name.
     * @return {string} Segmented control HTML.
     */
    const segments = (options, part, name, groupLabel) => `
      <div class="wf-seg" role="radiogroup" aria-label="${groupLabel}"
        ${part ? "" : `id="${id}"`}>
        ${options.map(([value, text, full]) => `
          <label class="wf-seg__item"${full ? ` title="${full}"` : ""}>
            <input class="wf-seg__input" type="radio" name="${name}"
              value="${value}" data-key="${key}"
              ${part ? `data-part="${part}"` : ""}
              ${full ? `aria-label="${full}"` : ""}>
            <span class="wf-seg__text">${text}</span>
          </label>`).join("")}
      </div>`;

    switch (type) {
      case "color":
        return row(`
          <div class="theme-field__color wf-color">
            <input class="wf-color__swatch" type="color" id="${id}"
              data-key="${key}" data-part="swatch"${described}>
            <input class="wf-color__hex" type="text"
              data-key="${key}" data-part="hex" maxlength="7"
              spellcheck="false" aria-label="${label} hex code">
            ${link}
            ${quick}
          </div>`, none);
      case "range": {
        const unit = control.suffix ?? control.unit;
        return row(`
          <div class="wf-range">
            <input class="wf-range__slider" type="range" id="${id}"
              data-key="${key}" min="${control.min}" max="${control.max}"
              step="${control.step}"${described}>
            <span class="wf-num">
              <input class="wf-num__input" type="number" data-key="${key}"
                data-part="num" min="${control.min}" max="${control.max}"
                step="${control.step}" aria-label="${label} value">
              ${unit ? `<span class="wf-num__unit" aria-hidden="true">
                ${unit}</span>` : ""}
            </span>
          </div>`);
      }
      case "size":
        return row(`
          <div class="wf-size">
            <input class="wf-input" type="text" id="${id}"
              data-key="${key}" data-part="size" maxlength="120"
              spellcheck="false" autocomplete="off"${described}>
            ${segments([["fluid", "Fluid"], ["fixed", "Fixed"]], "mode",
              `${id}-mode`, `${label} sizing`)}
          </div>`);
      case "font": {
        const group = (kind, title) => `
          <optgroup label="${title}">
            ${FONTS.filter((font) => font.kind === kind)
              .map(({ name }) => `<option value="${name}">${name}</option>`)
              .join("")}
          </optgroup>`;
        return row(`
          <select class="wf-select" id="${id}" data-key="${key}"
            ${described}>
            ${group("serif", "Serif")}${group("sans", "Sans serif")}
          </select>`);
      }
      default: {
        const shortLabels = CASE_GLYPHS[key.endsWith("-case") ? "case" : ""];
        if (control.options.length <= 3) {
          return row(segments(control.options.map(([value, text]) =>
            (shortLabels ?
              [value, shortLabels[value], text] :
              [value, text.replace(/ font$/, "")])),
          "", `${id}-seg`, label));
        }
        return row(`
          <select class="wf-select" id="${id}" data-key="${key}"
            ${described}>
            ${control.options
              .map(([value, text]) =>
                `<option value="${value}">${text}</option>`)
              .join("")}
          </select>`);
      }
    }
  }

  /**
   * Builds the style preset picker shown at the top of the Colors tab.
   * @return {string} Fieldset HTML.
   */
  function presetMarkup() {
    const options = Object.entries(THEME_PRESETS)
      .map(([name, { label }]) => `<option value="${name}">${label}</option>`)
      .join("");
    return `
      <div class="wf-preset">
        <div class="wf-preset__top">
          <label class="wf-preset__label" for="theme-preset">Style preset</label>
          <span class="wf-preset__note">Brand colors stay</span>
        </div>
        <div class="wf-preset__box">
          <span class="material-symbols-outlined wf-preset__icon"
            aria-hidden="true">style</span>
          <select class="wf-preset__select" id="theme-preset" data-preset
            aria-describedby="theme-preset-hint">
            <option value="">None (catalog defaults)</option>
            ${options}
          </select>
        </div>
        <p class="wf-preset__hint" id="theme-preset-hint">Sets fonts, type,
          buttons, corners, spacing and light backgrounds.</p>
      </div>`;
  }

  /**
   * Builds the controls in each theme panel and applies saved values.
   * @param {!HTMLElement} sidebar The builder sidebar.
   * @return {{summary: function(): !Array<string>, css: function(): string,
   *     exportValues: function(): !Object<string, string>,
   *     fontNames: function(): !Array<string>}} Spec, CSS and export
   *     handles.
   */
  function initTheme(sidebar) {
    const root = document.documentElement;
    const byKey = new Map(THEME_CONTROLS.map((item) => [item.key, item]));
    const presetKeys = [...new Set(Object.values(THEME_PRESETS)
      .flatMap(({ values }) => Object.keys(values)))];
    let theme = readTheme();
    let preset = readPreset();

    const presetHost = sidebar.querySelector("[data-theme-preset]");
    if (presetHost) {
      presetHost.innerHTML = presetMarkup();
    }

    for (const panel of sidebar.querySelectorAll("[data-theme-panel]")) {
      const { themePanel: name } = panel.dataset;
      const controls = THEME_CONTROLS.filter((item) => item.panel === name);
      const groups = [...new Set(controls.map((item) => item.group))];

      /**
       * Builds one group of rows, with its rarely used rows folded away.
       * @param {string} group Group name, or "" for none.
       * @return {string} Fieldset HTML.
       */
      const groupMarkup = (group) => {
        const own = controls.filter((item) => item.group === group);
        const basic = own.filter(({ key }) => !MORE_KEYS.has(key));
        const more = own.filter(({ key }) => MORE_KEYS.has(key));
        const named = group || PANEL_TITLES[name];
        const title = basic.length ?
          `More ${named.toLowerCase()} options` :
          named;
        const legend = group && basic.length && !VARIANT_GROUPS[group];
        return `
          <fieldset class="theme-panel__group" data-group="${group}"
            ${legend ? "" : `aria-label="${named}"`}>
            ${legend ?
              `<legend class="theme-panel__legend">${group}</legend>` :
              ""}
            ${basic.map((item) => fieldMarkup(item)).join("")}
            ${more.length ? `
              <details class="wf-more">
                <summary class="wf-more__summary">
                  <span class="material-symbols-outlined"
                    aria-hidden="true">chevron_right</span>
                  ${title}
                </summary>
                <div class="wf-more__body">
                  ${more.map((item) => fieldMarkup(item)).join("")}
                </div>
              </details>` : ""}
          </fieldset>`;
      };
      const variants = groups.filter((group) => VARIANT_GROUPS[group]);

      panel.innerHTML = `
        <div class="theme-panel">
          ${PANEL_SAMPLES[name] || ""}
          ${name === "titles" ? `
            <p class="wf-note wf-note--panel">Sizes for titles inside
              sections, like card names and badge numbers. Each starts at
              the catalog size.</p>
            <p class="wf-note wf-note--panel" data-titles-empty>Pick sections
              on the left to see their titles here.</p>
            <label class="theme-field__none wf-titles-all">
              <input type="checkbox" data-titles-all>
              <span>Show all sections</span>
            </label>` : ""}
          ${variants.length ? `
            <div class="wf-variants">
              <div class="wf-seg wf-variants__switch" role="radiogroup"
                aria-label="Show button colors for">
                ${variants.map((group, index) => `
                  <label class="wf-seg__item">
                    <input class="wf-seg__input" type="radio"
                      name="${name}-variant" value="${VARIANT_GROUPS[group]}"
                      ${index ? "" : "checked"}>
                    <span class="wf-seg__text">${group}</span>
                  </label>`).join("")}
              </div>
              ${variants.map(groupMarkup).join("")}
            </div>` : ""}
          ${groups.filter((group) => !VARIANT_GROUPS[group])
            .map(groupMarkup).join("")}
          ${CONTRAST_CHECKS.some((check) => check.panel === name) ? `
            <div class="theme-panel__contrast" data-contrast="${name}">
            </div>` : ""}
          <button class="theme-panel__reset" type="button"
            data-reset-panel="${name}"
            aria-label="Reset ${PANEL_TITLES[name]}">Reset</button>
        </div>`;
    }

    /**
     * Builds a selector that matches when none of the given catalog items
     * is picked and "Show all sections" is off.
     * @param {!Array<string>} ids Catalog item ids.
     * @return {string} Selector for the builder in that state.
     */
    const noneOf = (ids) => ".builder:not(.is-titles-all):not(:has(" +
      ids.map((id) => `#${id} .catalog-item__check:checked`).join(", ") +
      "))";
    const titleControls = THEME_CONTROLS.filter(({ items }) => items);
    const titleRules = document.createElement("style");
    titleRules.textContent = [
      ...titleControls.map(({ key, items }) =>
        `${noneOf(items)} .theme-field:has([data-key="${key}"])`),
      ...[...new Set(titleControls.map(({ group }) => group))]
        .map((group) => `${noneOf(titleControls
          .filter((item) => item.group === group)
          .flatMap(({ items }) => items))} [data-group="${group}"]`),
    ].join(",\n") + " {\n  display: none;\n}\n" +
      `${noneOf(titleControls.flatMap(({ items }) => items))} ` +
      "[data-titles-empty] {\n  display: block;\n}\n" +
      "[data-titles-empty] {\n  display: none;\n}";
    document.head.append(titleRules);

    sidebar.addEventListener("change", ({ target }) => {
      if (target.matches("[data-titles-all]")) {
        sidebar.closest(".builder")?.classList.toggle("is-titles-all",
          target.checked);
      }
    });

    /**
     * Returns the current value of a variable, following linked defaults.
     * @param {string} key CSS variable name.
     * @return {(string|number)} Current value.
     */
    const effective = (key) => {
      if (key in theme) {
        return theme[key];
      }
      const control = byKey.get(key);
      if (control.follows) {
        return effective(control.follows);
      }
      return control.cssDefault ?
        computedHex(control.cssDefault) :
        control.value;
    };

    /**
     * Turns a stored value into a CSS value.
     * @param {!Object} control Entry from THEME_CONTROLS.
     * @param {(string|number)} value Stored value.
     * @return {string} CSS value.
     */
    const toCss = (control, value) => {
      switch (control.type) {
        case "range":
          return `${value}${control.unit}`;
        case "font": {
          const font = FONTS.find(({ name }) => name === value);
          const fallback = font && font.kind === "serif" ?
            "Georgia, serif" :
            "system-ui, sans-serif";
          return `"${value}", ${fallback}`;
        }
        default: {
          const linked = control.type === "color" && parseShade(value);
          if (linked) {
            return shadeCss(linked);
          }
          return value === "none" && control.noneFollows ?
            `var(${control.noneFollows})` :
            String(value);
        }
      }
    };

    /**
     * Adds a Google Fonts stylesheet for a family once.
     * @param {string} name Font family name.
     * @return {void}
     */
    const loadFont = (name) => {
      const font = FONTS.find((item) => item.name === name);
      const id = `font-${name.toLowerCase().replace(/\s+/g, "-")}`;

      if (!font || PRELOADED_FONTS.includes(name) ||
          document.getElementById(id)) {
        return;
      }
      const link = document.createElement("link");
      const family = name.replace(/\s+/g, "+");
      link.id = id;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=" +
        `${family}:wght@${font.weights}&display=swap`;
      document.head.append(link);
    };

    /**
     * Writes changed variables to the page and loads chosen fonts.
     * @return {void}
     */
    const apply = () => {
      theme = snapWeights(theme);
      for (const control of THEME_CONTROLS) {
        if (control.key in theme) {
          root.style.setProperty(
            control.key, toCss(control, theme[control.key]));
          if (control.type === "font") {
            loadFont(theme[control.key]);
          }
        } else {
          root.style.removeProperty(control.key);
        }
      }
      root.style.setProperty("--on-primary", onPrimary());
      saveTheme(theme);
    };

    /**
     * Picks white or dark text for anything sitting on Primary.
     * @return {string} "#ffffff" or DARK_TEXT, whichever reads better.
     */
    function onPrimary() {
      const level = luminance(String(effective("--primary")));
      return contrastRatio(level, 1) >= contrastRatio(level, luminance(
        DARK_TEXT)) ? "#ffffff" : DARK_TEXT;
    }

    /**
     * Finds the theme control behind a contrast check color.
     * @param {string} value Check color, such as "var(--btn-bg)".
     * @return {?string} Control key, or null for a fixed color.
     */
    const settingKey = (value) => {
      const match = value.match(/^var\((--[\w-]+)\)$/);
      const key = match ? (CONTRAST_ALIASES[match[1]] || match[1]) : "";
      return byKey.has(key) ? key : null;
    };

    /**
     * Returns where a control lives, such as "Buttons > Colors > Text".
     * @param {string} key Control key.
     * @return {string} Panel, group and label.
     */
    const settingPath = (key) => {
      const { panel, group, label } = byKey.get(key);
      return [PANEL_TITLES[panel], group, label].filter(Boolean).join(" > ");
    };

    /**
     * Finds the closest color to one hex that passes against another, by
     * mixing it toward black or white in 2% steps.
     * @param {string} hex Color to change.
     * @param {string} other Color it sits with.
     * @param {number} min Ratio to reach.
     * @return {?{hex: string, ratio: number}} Nearest passing color.
     */
    const fixColor = (hex, other, min) => {
      const level = luminance(other);
      const channels = [1, 3, 5].map((start) =>
        parseInt(hex.slice(start, start + 2), 16));
      const steps = [...Array(50).keys()].map((index) => (index + 1) / 50);
      const tries = steps.flatMap((amount) => [0, 255].map((end) => `#${
        channels
          .map((part) => Math.round(part + (end - part) * amount))
          .map((part) => part.toString(16).padStart(2, "0"))
          .join("")}`));
      const found = tries.find((color) =>
        contrastRatio(luminance(color), level) >= min);
      return found ?
        { hex: found, ratio: contrastRatio(luminance(found), level) } :
        null;
    };

    /**
     * Builds one compact failing pair: a sample chip, the name and ratio,
     * and one Fix button that sets the closest passing color.
     * @param {{label: string, fg: string, bg: string, min: number,
     *     ratio: number, panel: string}} issue Failing check.
     * @return {!HTMLDivElement} Issue row.
     */
    const contrastIssue = ({ label, fg, bg, min, ratio, panel }) => {
      const make = (tag, className, text) => {
        const node = document.createElement(tag);
        node.className = className;
        if (text) {
          node.textContent = text;
        }
        return node;
      };
      const fgHex = computedHex(fg);
      const bgHex = computedHex(bg);
      const row = make("div", "contrast-issue");
      row.dataset.issue = label;
      row.dataset.issueKeys = [settingKey(fg), settingKey(bg)]
        .filter(Boolean).join(" ");
      const sample = make("span", "contrast-issue__sample", "Aa");
      sample.style.color = fgHex;
      sample.style.backgroundColor = bgHex;
      sample.setAttribute("aria-hidden", "true");
      const text = make("span", "contrast-issue__text");
      text.append(make("span", "contrast-issue__name", label),
        make("span", "contrast-issue__ratio",
          `${ratio.toFixed(1)}:1 on ${bgHex}, needs ${min}:1`));
      row.append(sample, text);

      const sides = [
        { hex: fgHex, other: bgHex, key: settingKey(fg) },
        { hex: bgHex, other: fgHex, key: settingKey(bg) },
      ].filter(({ key }) => key);
      const side = sides.find(({ key }) => byKey.get(key).panel === panel) ||
        sides[0];
      const fix = side && fixColor(side.hex, side.other, min);
      if (fix) {
        const use = make("button", "contrast-issue__use");
        use.type = "button";
        use.dataset.contrastUse = side.key;
        use.dataset.contrastHex = fix.hex;
        const tip = `Set ${settingPath(side.key)} to ${fix.hex} ` +
          `(${fix.ratio.toFixed(1)}:1)`;
        use.title = tip;
        use.setAttribute("aria-label", tip);
        const chip = make("span", "contrast-issue__swatch");
        chip.style.backgroundColor = fix.hex;
        chip.setAttribute("aria-hidden", "true");
        use.append(chip, "Fix");
        row.append(use);
      }
      return row;
    };

    /**
     * Opens the design group that holds a control and focuses it.
     * @param {string} key Control key.
     * @return {void}
     */
    const goToSetting = (key) => {
      const panel = sidebar.querySelector(
        `[data-theme-panel="${byKey.get(key).panel}"]`);
      const field = panel && (
        panel.querySelector(`[data-key="${key}"][data-part="hex"]`) ||
        panel.querySelector(`[data-key="${key}"]`));
      if (!field) {
        return;
      }
      const group = panel.closest("details");
      if (group) {
        group.open = true;
      }
      const wrap = field.closest(".theme-field");
      field.scrollIntoView({ block: "center" });
      field.focus({ preventScroll: true });
      if (wrap) {
        wrap.classList.add("is-flagged");
        window.setTimeout(() => wrap.classList.remove("is-flagged"), 2000);
      }
    };

    /**
     * Scrolls to and outlines the first failing pair that uses a control.
     * @param {string} key Control key.
     * @return {void}
     */
    const showIssue = (key) => {
      const first = [...sidebar.querySelectorAll("[data-issue-keys]")]
        .find((row) => row.dataset.issueKeys.split(" ").includes(key));
      if (!first) {
        return;
      }
      const group = first.closest("details.design-group");
      if (group) {
        group.open = true;
      }
      first.scrollIntoView({ block: "center" });
      const fix = first.querySelector("button");
      if (fix) {
        fix.focus({ preventScroll: true });
      }
      first.classList.add("is-flagged");
      window.setTimeout(() => first.classList.remove("is-flagged"), 2000);
    };

    /**
     * Lists every failing color pair under the Colors and Buttons controls.
     * @return {void}
     */
    const checkContrast = () => {
      for (const box of sidebar.querySelectorAll("[data-contrast]")) {
        const failing = CONTRAST_CHECKS
          .filter(({ panel }) => panel === box.dataset.contrast)
          .map((check) => ({
            ...check,
            ratio: contrastRatio(luminance(check.fg), luminance(check.bg)),
          }))
          .filter(({ ratio, min }) => ratio < min);
        let title = box.querySelector(".theme-panel__contrast-title");
        if (!title) {
          title = document.createElement("p");
          title.className = "theme-panel__contrast-title";
          title.setAttribute("role", "status");
          title.tabIndex = -1;
          box.prepend(title);
        }
        const heading = failing.length ?
          `Low contrast (WCAG AA): ${failing.length}` :
          "All color pairs pass WCAG AA";
        if (title.textContent !== heading) {
          title.textContent = heading;
        }
        const list = document.createElement("ul");
        list.className = "theme-panel__contrast-list";
        list.append(...failing.map((issue) => {
          const item = document.createElement("li");
          item.append(contrastIssue(issue));
          return item;
        }));
        box.classList.toggle("is-failing", failing.length > 0);
        box.hidden = !failing.length;
        box.querySelector(".theme-panel__contrast-list")?.remove();
        if (failing.length) {
          box.append(list);
        }
      }

      const issueKeys = new Set(CONTRAST_CHECKS
        .filter(({ fg, bg, min }) =>
          contrastRatio(luminance(fg), luminance(bg)) < min)
        .flatMap(({ fg, bg }) => [settingKey(fg), settingKey(bg)])
        .filter(Boolean));
      for (const label of sidebar.querySelectorAll("[data-label]")) {
        const key = label.dataset.label;
        const bad = issueKeys.has(key);
        label.closest(".wf-row")?.classList.toggle("has-issue", bad);
        const holder = label.parentElement;
        let flag = holder.querySelector("[data-issue-for]");
        if (bad && !flag) {
          flag = document.createElement("button");
          flag.type = "button";
          flag.className = "wf-row__issue";
          flag.dataset.issueFor = key;
          flag.setAttribute("aria-label",
            `Show contrast issue for ${label.textContent.trim()}`);
          flag.title = "Show contrast issue";
          holder.append(flag);
        } else if (!bad && flag) {
          flag.remove();
        }
      }
      for (const group of sidebar.querySelectorAll(".design-group")) {
        const body = group.querySelector(":scope > [data-theme-panel]");
        const bad = Boolean(body) && [...issueKeys].some((key) =>
          byKey.get(key).panel === body.dataset.themePanel);
        const summary = group.querySelector(".design-group__summary");
        let note = summary.querySelector("[data-issue-note]");
        if (!note) {
          note = document.createElement("span");
          note.className = "visually-hidden";
          note.dataset.issueNote = "";
          note.textContent = ", contrast issue";
          summary.querySelector(".design-group__name")?.after(note);
        }
        note.hidden = !bad;
        group.classList.toggle("has-issue", bad);
      }
    };

    /**
     * Lists the weights the font behind a weight control can show.
     * @param {string} key A font key, like --font-body or --eyebrow-font.
     * @return {!Array<string>} Available weights.
     */
    const fontWeights = (key) => {
      const value = String(effective(key));
      const ref = value.match(/^var\((--[\w-]+)\)$/);
      const name = ref ? String(effective(ref[1])) : value;
      const font = FONTS.find((item) => item.name === name);
      return font ? font.weights.split(";") : WEIGHTS.map(([weight]) => weight);
    };

    /**
     * Moves each weight its font lacks to the closest one it has.
     * @param {!Object<string, (string|number)>} values Theme values.
     * @return {!Object<string, (string|number)>} Updated values.
     */
    function snapWeights(values) {
      return THEME_CONTROLS.filter((control) => control.weightOf)
        .reduce((result, { key, value: fallback, weightOf }) => {
          if (!(key in result) && fallback === undefined) {
            return result;
          }
          const current = Number(result[key] ?? fallback);
          const weights = fontWeights(weightOf).map(Number);
          if (weights.includes(current)) {
            return result;
          }
          const closest = weights.reduce((best, weight) =>
            Math.abs(weight - current) < Math.abs(best - current) ?
              weight :
              best);
          const { [key]: removed, ...rest } = result;
          return String(closest) === fallback ?
            rest :
            { ...rest, [key]: String(closest) };
        }, values);
    }

    /**
     * Works out what a color is built from: a brand color or hex, plus
     * a lighter or darker shade.
     * @param {string} key CSS variable name.
     * @return {?{base: string, shade: number}} Base and shade.
     */
    const currentLink = (key) => {
      const control = byKey.get(key);
      const value = effective(key);
      const parts = parseShade(value);
      if (parts) {
        return parts;
      }
      if (!(key in theme) && control.defaultLink) {
        return control.defaultLink;
      }
      if (!(key in theme) &&
          BRAND_LINKS.some(([brand]) => brand === control.follows)) {
        return { base: control.follows, shade: 0 };
      }
      const hex = String(value).toLowerCase();
      return HEX_PATTERN.test(hex) ? { base: hex, shade: 0 } : null;
    };

    /**
     * Stores a brand link and shade for a color, or clears it when it
     * matches the default link.
     * @param {string} key CSS variable name.
     * @param {{base: string, shade: number}} parts Link and shade.
     * @return {void}
     */
    const setLink = (key, { base, shade }) => {
      const control = byKey.get(key);
      const clamped = Math.max(-SHADE_MAX, Math.min(SHADE_MAX, shade));
      const { defaultLink: home } = control;
      if ((!clamped && base === control.follows) ||
          (home && home.base === base && home.shade === clamped)) {
        const { [key]: removed, ...rest } = theme;
        theme = rest;
        apply();
        syncFields();
        return;
      }
      setValue(key, !clamped && base.startsWith("#") ?
        base :
        `${base}|${clamped}`);
    };

    /**
     * Updates every control to show the current values.
     * @return {void}
     */
    const syncFields = () => {
      const noAccent = effective("--accent") === "none";
      for (const control of THEME_CONTROLS) {
        const value = effective(control.key);
        const isNone = Boolean(control.noneFollows) && value === "none";
        const raw = isNone ? effective(control.noneFollows) : value;
        const shown = control.type === "color" && parseShade(raw) ?
          computedHex(toCss(control, raw)) :
          raw;
        if (control.weightOf) {
          const weights = fontWeights(control.weightOf);
          for (const option of sidebar.querySelectorAll(
            `select[data-key="${control.key}"] option`)) {
            option.hidden = !weights.includes(option.value);
            option.disabled = option.hidden;
          }
        }
        const mode = /^clamp\(/i.test(String(shown)) ? "fluid" : "fixed";
        for (const field of sidebar.querySelectorAll(
          `[data-key="${control.key}"]`)) {
          if (field.dataset.part === "none") {
            field.checked = isNone;
          } else if (field.type === "radio") {
            field.checked = field.value ===
              (field.dataset.part === "mode" ? mode : String(shown));
          } else if (field.dataset.part === "mode") {
            field.value = mode;
          } else if ((field.dataset.part === "size" ||
              field.dataset.part === "num") &&
              field === document.activeElement) {
            continue;
          } else {
            field.value = String(shown);
            field.disabled = isNone;
          }
        }
        const isSet = control.key in theme;
        for (const label of sidebar.querySelectorAll(
          `[data-label="${control.key}"]`)) {
          label.classList.toggle("is-set", isSet);
          label.classList.toggle("is-linked", !isSet &&
            Boolean(control.follows || control.cssDefault));
        }
        const current = control.type === "color" ?
          currentLink(control.key) :
          null;
        const brandName = current &&
          (BRAND_LINKS.find(([brand]) => brand === current.base) || [])[1];
        const shadeText = current && current.shade ?
          `${current.shade > 0 ? "+" : "−"}${Math.abs(current.shade)}%` :
          "";
        for (const link of sidebar.querySelectorAll(
          `[data-link-key="${control.key}"]`)) {
          const text = isSet ?
            [brandName, shadeText].filter(Boolean).join(" ") :
            link.dataset.linkDefault + (shadeText &&
              link.dataset.linkDefault && !control.defaultLink ?
              ` ${shadeText}` : "");
          link.hidden = !text;
          link.querySelector("[data-link-text]").textContent = text;
          link.title = text;
        }
        for (const button of sidebar.querySelectorAll(
          `[data-tune-brand][data-tune-key="${control.key}"]`)) {
          const pressed = Boolean(current) &&
            button.dataset.tuneBrand === current.base;
          button.setAttribute("aria-pressed", String(pressed));
          button.hidden = button.dataset.tuneBrand === "--accent" &&
            noAccent && !pressed;
        }
        const output = sidebar.querySelector(
          `[data-output="${control.key}"]`);
        if (output) {
          const suffix = control.suffix ?? control.unit;
          output.textContent = `${Number(Number(value).toFixed(4))}${suffix}`;
        }
      }
      const picker = sidebar.querySelector("[data-preset]");
      if (picker) {
        picker.value = preset;
      }
      checkContrast();
    };

    /**
     * Stores a new value, dropping it when it matches the default.
     * @param {string} key CSS variable name.
     * @param {(string|number)} value New value.
     * @return {void}
     */
    const setValue = (key, value) => {
      const { [key]: removed, ...rest } = theme;
      theme = rest;
      const fallback = effective(key);
      theme = String(value) === String(fallback) ?
        rest :
        { ...rest, [key]: value };
      apply();
      syncFields();
    };

    /**
     * Returns a preset's values for one panel, or for all panels.
     * Values that match the catalog default are left out.
     * @param {string} name A THEME_PRESETS key, or "" for none.
     * @param {string=} panel Optional panel name to filter by.
     * @return {!Object<string, (string|number)>} Values by key.
     */
    const presetValues = (name, panel) => {
      if (!name) {
        return {};
      }
      return Object.fromEntries(Object.entries(THEME_PRESETS[name].values)
        .filter(([key, value]) => {
          const control = byKey.get(key);
          return (!panel || control.panel === panel) &&
            String(value) !== String(control.value);
        }));
    };

    /**
     * Switches presets. Replaces every value a preset can set and keeps
     * brand colors and other hand-set values.
     * @param {string} name A THEME_PRESETS key, or "" for none.
     * @return {void}
     */
    const usePreset = (name) => {
      const kept = Object.fromEntries(Object.entries(theme)
        .filter(([key]) => !presetKeys.includes(key)));
      preset = name;
      theme = { ...kept, ...presetValues(name) };
      savePreset(name);
      apply();
      syncFields();
      announceStatus(name ?
        `${THEME_PRESETS[name].label} preset applied` :
        "Preset cleared");
    };

    let pendingColor = null;
    let colorTimer = 0;
    let colorFrame = 0;

    /**
     * Saves the color a picker drag left behind: storage, undo, fields and
     * the contrast check all run once here instead of on every move.
     * @return {void}
     */
    const commitColor = () => {
      window.clearTimeout(colorTimer);
      window.cancelAnimationFrame(colorFrame);
      if (!pendingColor) {
        return;
      }
      const { key, value } = pendingColor;
      pendingColor = null;
      setValue(key, value);
    };

    /**
     * Shows a color while the picker is dragged: sets only that variable,
     * once per frame, and commits after the drag pauses.
     * @param {string} key Control key.
     * @param {string} value Hex color.
     * @return {void}
     */
    const previewColor = (key, value) => {
      if (pendingColor && pendingColor.key !== key) {
        commitColor();
      }
      pendingColor = { key, value };
      window.cancelAnimationFrame(colorFrame);
      colorFrame = window.requestAnimationFrame(() => {
        root.style.setProperty(key, value);
        for (const hex of sidebar.querySelectorAll(
          `[data-key="${key}"][data-part="hex"]`)) {
          hex.value = value;
        }
      });
      window.clearTimeout(colorTimer);
      colorTimer = window.setTimeout(commitColor, COLOR_COMMIT_DELAY);
    };

    sidebar.addEventListener("change", ({ target }) => {
      if (target.dataset.part === "swatch") {
        commitColor();
      } else if (target.matches("[data-preset]")) {
        usePreset(target.value);
      } else if (target.dataset.part === "num") {
        const control = byKey.get(target.dataset.key);
        const number = Number(target.value);
        if (target.value === "" || !Number.isFinite(number)) {
          syncFields();
          return;
        }
        setValue(control.key,
          Math.min(control.max, Math.max(control.min, number)));
        target.value = String(effective(control.key));
      }
    });

    sidebar.addEventListener("click", ({ target }) => {
      const go = target.closest("[data-contrast-go]");
      const use = target.closest("[data-contrast-use]");
      const flag = target.closest("[data-issue-for]");
      if (flag) {
        showIssue(flag.dataset.issueFor);
        return;
      }
      const brand = target.closest("[data-tune-brand]");
      if (brand) {
        setLink(brand.dataset.tuneKey,
          { base: brand.dataset.tuneBrand, shade: 0 });
        return;
      }
      if (go) {
        goToSetting(go.dataset.contrastGo);
      } else if (use) {
        const { contrastUse: key, contrastHex: hex } = use.dataset;
        const box = use.closest("[data-contrast]");
        setValue(key, hex);
        announceStatus(`${settingPath(key)} set to ${hex}`);
        box?.querySelector(".theme-panel__contrast-title")?.focus();
      }
    });

    sidebar.addEventListener("focusout", ({ target }) => {
      if (target.dataset.part === "size") {
        target.removeAttribute("aria-invalid");
        syncFields();
      }
    });

    sidebar.addEventListener("input", ({ target }) => {
      const { key, part } = target.dataset;
      const control = key ? byKey.get(key) : null;

      if (!control) {
        return;
      }
      if (part === "none") {
        setValue(key, target.checked ? "none" : control.value);
        return;
      }
      if (part === "num") {
        const number = Number(target.value);
        if (target.value !== "" && number >= control.min &&
            number <= control.max) {
          setValue(key, number);
        }
        return;
      }
      if (part === "hex") {
        if (/^#[0-9a-f]{6}$/i.test(target.value.trim())) {
          setValue(key, target.value.trim().toLowerCase());
        }
        return;
      }
      if (part === "mode") {
        const current = String(effective(key));
        if (target.value === "fixed") {
          const largest = current.match(/,\s*([^,()]+)\)\s*$/);
          setValue(key, largest ? largest[1].trim() : current);
        } else {
          const fallback = presetValues(preset)[key] ?? control.value;
          const fixed = /^(\d*\.?\d+)rem$/.exec(current);
          setValue(key, /^clamp\(/i.test(fallback) || !fixed ?
            fallback :
            fluidSize(Number(fixed[1])));
        }
        return;
      }
      if (part === "size") {
        const size = target.value.trim().replace(/\s+/g, " ");
        const valid = isSizeValue(size);
        target.setAttribute("aria-invalid", String(!valid && size !== ""));
        if (valid) {
          setValue(key, size);
        } else if (size === "") {
          setValue(key, control.value);
        }
        return;
      }
      if (part === "swatch") {
        previewColor(key, target.value);
        return;
      }
      setValue(key, control.type === "range" ?
        Number(target.value) :
        target.value);
    });

    document.addEventListener("click", (event) => {
      const reset = event.target.closest("[data-reset-panel]");
      const action = event.target.closest("[data-action]");

      if (reset) {
        const { resetPanel: name } = reset.dataset;
        theme = {
          ...Object.fromEntries(Object.entries(theme)
            .filter(([key]) => byKey.get(key).panel !== name)),
          ...presetValues(preset, name),
        };
        apply();
        syncFields();
        flashButton(reset, "Done");
        announceStatus(preset ?
          `${PANEL_TITLES[name]} reset to ${THEME_PRESETS[preset].label}` :
          `${PANEL_TITLES[name]} reset to defaults`);
      } else if (action && action.dataset.action === "copy-theme") {
        copyWithFeedback(action, css(), "Theme Copied", "Theme CSS copied");
      }
    });

    /**
     * Lists the theme in plain text for the build spec.
     * @return {!Array<string>} Spec lines.
     */
    const summary = () => {
      const changed = THEME_CONTROLS.filter(({ key }) => key in theme);
      const head = [
        ...(preset ?
          [`Preset: ${THEME_PRESETS[preset].label} (design vault)`] :
          []),
        `Fonts: headings ${effective("--font-display")}, ` +
          `body ${effective("--font-body")}`,
      ];
      const lines = changed.map((control) =>
        `  ${control.key}: ${toCss(control, theme[control.key])}; ` +
        `(${[PANEL_TITLES[control.panel], control.group, control.label]
          .filter(Boolean).join(" > ")})`);
      return changed.length ?
        [...head, "Theme changes from catalog defaults:", ...lines] :
        [...head, "Theme: catalog defaults"];
    };

    /**
     * Builds a :root block with every theme variable.
     * @return {string} CSS text.
     */
    const css = () => {
      const lines = THEME_CONTROLS.filter((control) =>
        !control.optional || control.key in theme).map((control) => {
        const fallback = control.follows ?
          `var(${control.follows})` :
          control.cssDefault;
        const value = control.key in theme || !fallback ?
          toCss(control, effective(control.key)) :
          fallback;
        return `  ${control.key}: ${value};`;
      });
      return `:root {\n${lines.join("\n")}\n}\n`;
    };

    apply();
    syncFields();

    /**
     * Lists changed variables as final CSS values for the page export.
     * @return {!Object<string, string>} CSS values by variable name.
     */
    const exportValues = () => ({
      ...Object.fromEntries(THEME_CONTROLS
        .filter(({ key }) => key in theme)
        .map((control) => [control.key, toCss(control, theme[control.key])])),
      "--on-primary": onPrimary(),
    });

    /**
     * Returns the chosen heading and body font names.
     * @return {!Array<string>} Heading font, then body font.
     */
    const fontNames = () => [effective("--font-display"),
      effective("--font-body")];

    return { summary, css, exportValues, fontNames };
  }

  /* ================================
     CARDS
     ================================ */

  /**
   * Reads saved card orders, keeping only well-formed lists.
   * @return {!Object<string, !Object<string, !Array<string>>>} Card ids by
   *     item id, then list id.
   */
  function readCards() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(CARDS_KEY));
      if (!isPlainObject(saved)) {
        return {};
      }
      return Object.fromEntries(Object.entries(saved)
        .filter(([, lists]) => isPlainObject(lists))
        .map(([id, lists]) => [id, Object.fromEntries(Object.entries(lists)
          .filter(([, order]) => Array.isArray(order) &&
            order.length <= 500 && order.every((uid) =>
              /^(\d+|n\d+_\d+)(~\d+)?$/.test(String(uid)))))]));
    } catch (error) {
      return {};
    }
  }

  /**
   * Reads pieces added from the Arrange chip, keeping only valid records.
   * @return {!Object<string, !Array<{id: number, type: string,
   *     after: string}>>} Records by item id, in the order added.
   */
  function readAdded() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(ADD_KEY));
      if (!isPlainObject(saved)) {
        return {};
      }
      return Object.fromEntries(Object.entries(saved)
        .filter(([id, list]) => /^[\w-]{1,80}$/.test(id) &&
          Array.isArray(list))
        .map(([id, list]) => [id, list.filter((record) =>
          isPlainObject(record) && Number.isInteger(record.id) &&
          record.id > 0 && record.id < 1000 &&
          ADD_TYPES.some(([type]) => type === record.type) &&
          typeof record.after === "string" &&
          /^[\w~]{1,40}$/.test(record.after) &&
          (record.into === undefined || record.into === true))
          .slice(0, 200)])
        .filter(([, list]) => list.length > 0));
    } catch (error) {
      return {};
    }
  }

  /**
   * Saves added pieces.
   * @param {!Object} added Records by item id.
   * @return {void}
   */
  function saveAdded(added) {
    try {
      storeItem(ADD_KEY, JSON.stringify(added));
    } catch (error) {
      return;
    }
  }

  /**
   * Saves card orders.
   * @param {!Object} cards Card ids by item id, then list id.
   * @return {void}
   */
  function saveCards(cards) {
    try {
      storeItem(CARDS_KEY, JSON.stringify(cards));
    } catch (error) {
      return;
    }
  }

  /**
   * Picks a column count that fills the last row as fully as possible.
   * @param {number} count Number of cards.
   * @return {number} Columns.
   */
  function columnsFor(count) {
    if (count <= 4) {
      return count;
    }
    const fill = (cols) => (count % cols === 0 ? 1 : (count % cols) / cols);
    return fill(4) >= fill(3) ? 4 : 3;
  }

  /**
   * Readable name of a card, without icon ligature text.
   * @param {!Element} card The card.
   * @return {string} Name.
   */
  function cardName(card) {
    const copy = card.cloneNode(true);
    for (const el of copy.querySelectorAll(
      ".material-symbols-outlined, [data-card-tools]")) {
      el.remove();
    }
    const alt = copy.querySelector("img[alt]")?.getAttribute("alt") || "";
    return (normalizeText(copy.textContent) || normalizeText(alt))
      .slice(0, 40) || "card";
  }

  /**
   * Gives every element in every section a stable id, then applies saved
   * card additions and removals and adds the + and - card buttons.
   * Must run before any other module so their saved data can key on ids.
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>,
   *     exportCss: function(!HTMLElement): string}} Handles.
   */
  function initCards(builder) {
    const items = [...builder.querySelectorAll(".catalog-item")];
    const entries = [];
    let cards = readCards();
    let added = readAdded();

    /**
     * Finds an element by uid inside a section.
     * @param {!HTMLElement} section Section element.
     * @param {string} uid Element uid.
     * @return {?HTMLElement} Element, or null.
     */
    const findUid = (section, uid) => [section,
      ...section.querySelectorAll("[data-uid]")]
      .find((el) => el.dataset.uid === uid) || null;

    for (const item of items) {
      const section = item.lastElementChild;
      [section, ...section.querySelectorAll("*")].forEach((el, index) => {
        el.dataset.uid = String(index);
      });
      const list = added[item.id] || [];
      const kept = list.filter(({ id, type, after, into }) => {
        const anchor = findUid(section, after);
        const template = document.querySelector(
          `template[data-add="${type}"]`);
        if (!anchor || !template) {
          return false;
        }
        const node = template.content.firstElementChild.cloneNode(true);
        [node, ...node.querySelectorAll("*")].forEach((el, index) => {
          el.dataset.uid = `n${id}_${index}`;
        });
        if (type === "bg") {
          section.prepend(node);
          section.classList.add("has-add-bg");
        } else if (into) {
          anchor.append(node);
        } else {
          anchor.after(node);
        }
        return true;
      });
      const { [item.id]: dropped, ...others } = added;
      added = kept.length ? { ...others, [item.id]: kept } : others;
    }
    saveAdded(added);

    for (const item of items) {
      const section = item.lastElementChild;
      for (const config of CARD_LISTS) {
        for (const list of section.querySelectorAll(config.selector)) {
          list.dataset.cardList = "";
          entries.push({
            item,
            list,
            config,
            originals: new Map([...list.children]
              .map((card) => [card.dataset.uid, card])),
          });
        }
      }
    }

    /**
     * Clones a card, giving the copy its own ids.
     * @param {!Element} card Source card.
     * @param {string} copy Copy number.
     * @return {!Element} The copy.
     */
    const copyCard = (card, copy) => {
      const clone = card.cloneNode(true);
      for (const el of [clone, ...clone.querySelectorAll("[data-uid]")]) {
        el.dataset.uid = `${el.dataset.uid}~${copy}`;
      }
      const ids = new Set([...clone.querySelectorAll("[id]")]
        .map((el) => el.id));
      for (const el of clone.querySelectorAll("[id]")) {
        el.id = `${el.id}-${copy}`;
      }
      for (const name of ["aria-labelledby", "aria-controls", "for"]) {
        for (const el of clone.querySelectorAll(`[${name}]`)) {
          el.setAttribute(name, el.getAttribute(name).split(" ")
            .map((ref) => (ids.has(ref) ? `${ref}-${copy}` : ref))
            .join(" "));
        }
      }
      return clone;
    };

    /**
     * Lists the children of a list that count as its items.
     * @param {!Element} list List or any parent element.
     * @return {!Array<!HTMLElement>} Items in page order.
     */
    const kidsOf = (list) => [...list.children].filter((el) =>
      el.dataset.uid !== undefined && !el.hasAttribute("data-card-tools"));

    /**
     * Makes an entry for any parent the Arrange chip duplicated or
     * deleted a piece in. Free lists get no + and - overlay.
     * @param {!HTMLElement} item Catalog item.
     * @param {!Element} list Parent element.
     * @return {!Object} List entry.
     */
    const freeEntry = (item, list) => ({
      item,
      list,
      config: FREE_LIST,
      originals: new Map(kidsOf(list).map((el) => [el.dataset.uid, el])),
    });

    /**
     * Current card ids of a list, in page order.
     * @param {!Object} entry List entry.
     * @return {!Array<string>} Card ids.
     */
    const orderOf = ({ list }) => kidsOf(list).map((card) => card.dataset.uid);

    /**
     * Whether a list differs from the catalog original.
     * @param {!Object} entry List entry.
     * @return {boolean} True when cards were added or removed.
     */
    const isChanged = (entry) =>
      orderOf(entry).join() !== [...entry.originals.keys()].join();

    /**
     * Columns for a changed list, or 0 to keep the CSS default.
     * @param {!Object} entry List entry.
     * @return {number} Columns.
     */
    const colsOf = (entry) => (entry.config.cols && isChanged(entry) ?
      columnsFor(entry.list.children.length) :
      0);

    for (const entry of entries) {
      const saved = (cards[entry.item.id] || {})[entry.list.dataset.uid];
      const nodes = (saved || [])
        .map((uid) => {
          const [base, copy] = String(uid).split("~");
          const card = entry.originals.get(base);
          return card && copy ? copyCard(card, copy) : card;
        })
        .filter(Boolean);
      if (nodes.length) {
        entry.list.replaceChildren(...nodes);
      }
      const cols = colsOf(entry);
      if (cols) {
        entry.list.style.setProperty("--cols", String(cols));
      }

      const count = entry.list.children.length;
      for (const card of entry.list.children) {
        const tools = document.createElement("div");
        const name = cardName(card);
        tools.className = "card-tools";
        tools.dataset.cardTools = "";
        tools.append(...[
          ["add", "add", `Add a ${entry.config.noun} after ${name}`],
          ["remove", "remove", `Remove ${name}`],
        ].map(([action, icon, label]) => {
          const button = document.createElement("button");
          const glyph = document.createElement("span");
          button.type = "button";
          button.className = "card-tools__btn";
          button.dataset.cardAction = action;
          button.setAttribute("aria-label", label);
          button.disabled = action === "remove" && count < 2;
          glyph.className = "material-symbols-outlined";
          glyph.setAttribute("aria-hidden", "true");
          glyph.textContent = icon;
          button.append(glyph);
          return button;
        }));
        card.dataset.card = "";
        card.append(tools);
      }
      if (entry.list.matches(".check-list") && entry.list.lastElementChild) {
        const more = document.createElement("button");
        const glyph = document.createElement("span");
        const label = document.createElement("span");
        more.type = "button";
        more.className = "list-add";
        more.dataset.cardTools = "";
        more.dataset.listAdd = "";
        more.setAttribute("aria-label", "Add an item to the end of this list");
        glyph.className = "material-symbols-outlined";
        glyph.setAttribute("aria-hidden", "true");
        glyph.textContent = "add";
        label.textContent = "Add item";
        more.append(glyph, label);
        entry.list.after(more);
      }
    }

    for (const item of items) {
      const section = item.lastElementChild;
      for (const [uid, saved] of Object.entries(cards[item.id] || {})) {
        const list = uid.includes("~") ? null :
          [section, ...section.querySelectorAll("[data-uid]")]
            .find((el) => el.dataset.uid === uid);
        if (!list || entries.some((entry) => entry.list === list)) {
          continue;
        }
        const entry = freeEntry(item, list);
        const nodes = saved
          .map((id) => {
            const [base, copy] = String(id).split("~");
            const piece = entry.originals.get(base);
            return piece && copy ? copyCard(piece, copy) : piece;
          })
          .filter(Boolean);
        const kids = kidsOf(list);
        if ((nodes.length || !saved.length) && kids.length) {
          const anchor = document.createComment("");
          kids[0].before(anchor);
          kids.forEach((kid) => kid.remove());
          anchor.replaceWith(...nodes);
        }
        entries.push(entry);
      }
    }

    for (const item of items) {
      const own = entries.filter((entry) => entry.item === item);
      const changed = own.some(isChanged);
      const listed = own.find((entry) => !entry.config.free);
      const noun = CARD_PLURALS[(listed || own[0] ||
        { config: FREE_LIST }).config.noun];
      const reset = document.createElement("button");
      reset.className = "catalog-item__cards-reset";
      reset.type = "button";
      reset.textContent = `Reset ${noun}`;
      reset.hidden = !changed && !(item.id in added);
      reset.setAttribute("aria-label", `Reset ${noun.toLowerCase()} in ` +
        `${item.dataset.code} ${item.dataset.name}`);
      item.querySelector(".catalog-item__copy").before(reset);
    }

    /**
     * Saves a list's new card order and reloads, keeping the view.
     * @param {!Object} entry List entry.
     * @param {!Array<string>} order New card ids.
     * @return {void}
     */
    const commit = (entry, order) => {
      const { item, list } = entry;
      const { [list.dataset.uid]: removed, ...others } = cards[item.id] || {};
      const lists = order.join() === [...entry.originals.keys()].join() ?
        others :
        { ...others, [list.dataset.uid]: order };
      const { [item.id]: previous, ...rest } = cards;

      cards = Object.keys(lists).length ? { ...rest, [item.id]: lists } : rest;
      saveCards(cards);
      reloadKeepingView();
    };

    /**
     * Adds a copy after one card, or removes it, then saves and reloads.
     * @param {!Object} entry List entry.
     * @param {string} uid Card id.
     * @param {string} action "add" or "remove".
     * @return {void}
     */
    const change = (entry, uid, action) => {
      const order = orderOf(entry);
      if (action === "remove") {
        commit(entry, order.filter((id) => id !== uid));
        return;
      }
      const base = uid.split("~")[0];
      const next = 1 + Math.max(0, ...order
        .filter((id) => id.split("~")[0] === base)
        .map((id) => Number(id.split("~")[1] || 0)));
      const at = order.indexOf(uid) + 1;
      commit(entry, [...order.slice(0, at), `${base}~${next}`,
        ...order.slice(at)]);
    };

    builder.addEventListener("click", (event) => {
      const button = event.target.closest("[data-card-action]");
      const reset = event.target.closest(".catalog-item__cards-reset");
      const more = event.target.closest("[data-list-add]");

      if (more) {
        const entry = entries.find(({ list }) =>
          list === more.previousElementSibling);
        const last = entry && kidsOf(entry.list).pop();
        if (last) {
          change(entry, last.dataset.uid, "add");
        }
      } else if (button) {
        const card = button.closest("[data-card]");
        const entry = entries.find(({ list }) => list.contains(card));
        change(entry, card.dataset.uid, button.dataset.cardAction);
      } else if (reset) {
        const { [reset.closest(".catalog-item").id]: removed, ...rest } =
          cards;
        cards = rest;
        saveCards(cards);
        const { [reset.closest(".catalog-item").id]: gone, ...kept } = added;
        added = kept;
        saveAdded(added);
        reloadKeepingView();
      }
    });

    /**
     * Labels a free list or one of its items for the build spec.
     * @param {!Element} el Element.
     * @param {boolean} withText Whether to add a short text sample.
     * @return {string} Label, such as `.section-head__lede "Shop now"`.
     */
    const freeLabel = (el, withText) => {
      const names = [...el.classList].filter((name) => !name.startsWith("is-"));
      const own = names.find((name) => name.includes("__")) || names[0];
      const label = own ? `.${own}` : el.tagName.toLowerCase();
      const text = cardName(el);
      const copy = el.dataset.uid.includes("~") ? " (copy)" : "";
      return withText && text !== "card" ?
        `${label} "${text}"${copy}` :
        `${label}${copy}`;
    };

    return {
      /**
       * Adds a new piece after the selected one (a background photo goes
       * behind the whole section), then saves and reloads.
       * @param {!Element} piece Selected piece.
       * @param {string} type One of ADD_TYPES.
       * @param {{into: (boolean|undefined),
       *     select: (boolean|undefined)}=} options Into puts the piece
       *     inside the selected box as its last child; select reselects
       *     the new piece in the Style tab after the reload.
       * @return {string} Uid the new piece will get.
       */
      addPiece(piece, type, { into = false, select = false } = {}) {
        const item = piece.closest(".catalog-item");
        const section = item.lastElementChild;
        const list = added[item.id] || [];
        const id = 1 + Math.max(0, ...Object.values(added).flat()
          .map((record) => record.id));
        const after = type === "bg" ? section.dataset.uid : piece.dataset.uid;
        const record = into && type !== "bg" ?
          { id, type, after, into: true } :
          { id, type, after };
        added = { ...added, [item.id]: [...list, record] };
        saveAdded(added);
        reloadKeepingView(select ? { select: `${item.id}|n${id}_0` } : {});
        return `n${id}_0`;
      },
      /**
       * Whether a section already has an added background photo.
       * @param {!Element} piece Any piece in the section.
       * @return {boolean} True when it has one.
       */
      hasAddedBg(piece) {
        const { id } = piece.closest(".catalog-item");
        return (added[id] || []).some(({ type }) => type === "bg");
      },
      /**
       * Deletes a piece added from the chip, then saves and reloads.
       * @param {!Element} piece Selected piece.
       * @return {boolean} False when the piece was not added from the chip.
       */
      removeAdded(piece) {
        const match = /^n(\d+)_0$/.exec(piece.dataset.uid || "");
        const { id } = piece.closest(".catalog-item");
        if (!match) {
          return false;
        }
        const list = (added[id] || [])
          .filter((record) => record.id !== Number(match[1]));
        const { [id]: removed, ...others } = added;
        added = list.length ? { ...others, [id]: list } : others;
        saveAdded(added);
        reloadKeepingView();
        return true;
      },
      /**
       * Whether the Arrange chip can duplicate or delete a piece.
       * @param {!Element} piece Selected piece.
       * @return {boolean} False inside copied cards.
       */
      canChange(piece) {
        const list = piece.parentElement;
        return Boolean(list && list.dataset.uid !== undefined &&
          !list.dataset.uid.includes("~") && piece.dataset.uid !== undefined &&
          kidsOf(list).length > 1);
      },
      /**
       * Whether a piece can be deleted for good, even an only child.
       * @param {!Element} piece Piece.
       * @return {boolean} False for the section itself and inside copies.
       */
      canRemove(piece) {
        const list = piece.parentElement;
        return Boolean(list && list.closest(".catalog-item") &&
          list.dataset.uid !== undefined && !list.dataset.uid.includes("~") &&
          piece.dataset.uid !== undefined &&
          kidsOf(list).includes(piece));
      },
      /**
       * Duplicates or deletes any piece from the Arrange chip.
       * @param {!Element} piece Selected piece.
       * @param {string} action "add" or "remove".
       * @return {void}
       */
      changePiece(piece, action) {
        const list = piece.parentElement;
        let entry = entries.find((one) => one.list === list);
        if (!entry) {
          entry = freeEntry(piece.closest(".catalog-item"), list);
          entries.push(entry);
        }
        change(entry, piece.dataset.uid, action);
      },
      specLines(item) {
        const own = entries.filter((entry) => entry.item === item);
        const free = own
          .filter((entry) => entry.config.free && isChanged(entry))
          .map(({ list }) => `   Items (${freeLabel(list, false)}): ` +
            (kidsOf(list).map((el) => freeLabel(el, true)).join(", ") ||
              "(none, all deleted)"));
        const section = item.lastElementChild;
        const mine = added[item.id] || [];
        const adds = mine.map(({ id, type, after, into }) => {
          const [, label] = ADD_TYPES.find(([name]) => name === type);
          const anchor = findUid(section, after);
          const where = into ? "inside" : "after";
          return type === "bg" ?
            `   Add ${label}: behind the whole section (ADDED PIECES, n${id})` :
            `   Add ${label}: ${where} ${anchor ? freeLabel(anchor, true) :
              "?"} (ADDED PIECES, n${id})`;
        });
        return adds.concat(free, own
          .filter((entry) => !entry.config.free && isChanged(entry))
          .map(({ list }) => {
            const name = list.classList[0];
            const same = own.filter((entry) =>
              entry.list.classList[0] === name);
            const which = same.length > 1 ?
              ` ${same.findIndex((entry) => entry.list === list) + 1}` :
              "";
            return `   Cards (${name}${which}): ` +
              [...list.children].map(cardName).join(", ");
          }));
      },
      exportCss(item) {
        const block = item.lastElementChild.classList[0];
        return entries
          .filter((entry) => entry.item === item && colsOf(entry))
          .map((entry) => `.${block} .${entry.list.classList[0]} {\n` +
            `  --cols: ${colsOf(entry)};\n}`)
          .join("\n\n");
      },
    };
  }

  /**
   * Decodes a URL part, keeping it as is when it has a stray "%".
   * @param {string} part Encoded URL part.
   * @return {string} Decoded text.
   */
  function safeDecode(part) {
    try {
      return decodeURIComponent(part);
    } catch (error) {
      return part;
    }
  }

  /**
   * Remembers the open tabs and scroll position, then reloads the page.
   * @return {void}
   */
  function reloadKeepingView(extra = {}) {
    const tab = [...document.querySelectorAll(
      '.builder__tab[aria-selected="true"]')]
      .find((el) => !document.getElementById(
        el.getAttribute("aria-controls")).hidden);
    const mode = document.querySelector('.builder__mode[aria-selected="true"]');
    const inspector = document.querySelector("[data-inspector]");
    const left = document.querySelector(
      '.left-tabs__tab[aria-selected="true"]');
    try {
      window.sessionStorage.setItem(VIEW_KEY, JSON.stringify({
        tab: tab ? tab.id : "",
        mode: mode ? mode.id : "",
        inspector: inspector ? inspector.dataset.mode || "" : "",
        left: left ? left.dataset.leftTab : "",
        scroll: window.scrollY,
        ...extra,
      }));
    } finally {
      window.location.reload();
    }
  }

  /**
   * Reads and clears the view saved before a reload.
   * @return {?{tab: string, mode: string, inspector: string,
   *     scroll: number}} Saved view.
   */
  function takeSavedView() {
    try {
      const saved = JSON.parse(window.sessionStorage.getItem(VIEW_KEY));
      window.sessionStorage.removeItem(VIEW_KEY);
      return isPlainObject(saved) ? saved : null;
    } catch (error) {
      return null;
    }
  }

  /* ================================
     TEXT EDITING
     ================================ */

  /**
   * Collapses whitespace so indented markup compares equal to typed text.
   * @param {string} text Raw text.
   * @return {string} Single-spaced, trimmed text.
   */
  function normalizeText(text) {
    return text.replace(/\s+/g, " ").trim();
  }

  /**
   * Tests for a plain object (not null, not an array).
   * @param {*} value Value to test.
   * @return {boolean} True for a plain object.
   */
  function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" &&
      !Array.isArray(value);
  }

  /**
   * Reads saved text edits from localStorage.
   * @return {!Object<string, !Object<string, {from: string, to: string}>>}
   *     Edits by item id, then by element index.
   */
  function readText() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(TEXT_KEY));
      return isPlainObject(saved) ? saved : {};
    } catch (error) {
      return {};
    }
  }

  /**
   * Saves text edits to localStorage.
   * @param {!Object} edits Edits by item id.
   * @return {void}
   */
  function saveText(edits) {
    try {
      storeItem(TEXT_KEY, JSON.stringify(edits));
    } catch (error) {
      return;
    }
  }

  /**
   * Checks one stored change before it touches the page.
   * @param {*} change Stored change.
   * @return {boolean} True when both sides are strings within limits.
   */
  function isValidChange(change) {
    return isPlainObject(change) &&
      typeof change.from === "string" &&
      typeof change.to === "string" &&
      change.to.length <= MAX_TEXT_LENGTH;
  }

  /**
   * Wraps loose text that sits beside icons or hidden labels in a span, so
   * every editable piece is an element holding only text.
   * @param {!HTMLElement} section The section to prepare.
   * @return {void}
   */
  function wrapLooseText(section) {
    for (const el of section.querySelectorAll("*")) {
      const kids = [...el.children];
      const onlySkipped = kids.length > 0 &&
        kids.every((kid) => kid.matches(SKIP_TEXT_SELECTOR));

      if (!onlySkipped || el.closest(SKIP_TEXT_SELECTOR)) {
        continue;
      }
      [...el.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE &&
          node.nodeValue.trim())
        .forEach((node, count) => {
          const wrap = document.createElement("span");
          wrap.dataset.editWrap = "";
          wrap.dataset.uid = `${el.dataset.uid}w${count}`;
          node.replaceWith(wrap);
          wrap.append(node);
        });
    }
  }

  /**
   * Lists the elements in a section whose text can be edited.
   * @param {!HTMLElement} section The section to scan.
   * @return {!Array<!HTMLElement>} Text-only elements in document order.
   */
  function editableTargets(section) {
    return [...section.querySelectorAll("*")].filter((el) =>
      el.children.length === 0 &&
      el.textContent.trim() !== "" &&
      !el.closest(SKIP_TEXT_SELECTOR));
  }

  /**
   * Lets the user click any section text and type over it.
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Text
   *     changes for one item, formatted for the build spec.
   */
  function initTextEditor(builder) {
    const toggle = document.querySelector('[data-action="edit-text"]');
    const items = [...builder.querySelectorAll(".catalog-item")];
    const targets = new Map();
    const originals = new Map();
    const legacyOrder = new Map();
    let edits = {};
    let editing = false;
    const faqWasOpen = new WeakMap();

    for (const item of items) {
      const section = item.lastElementChild;
      const reset = document.createElement("button");

      wrapLooseText(section);
      const list = editableTargets(section);
      legacyOrder.set(item.id, list.map((el) => el.dataset.uid));
      for (const el of list) {
        const text = normalizeText(el.textContent);
        el.textContent = text;
        originals.set(el, text);
        el.dataset.edit = el.dataset.uid;
      }
      targets.set(item.id, new Map(list.map((el) => [el.dataset.uid, el])));

      reset.className = "catalog-item__reset";
      reset.type = "button";
      reset.textContent = "Reset Text";
      reset.hidden = true;
      reset.setAttribute("aria-label",
        `Reset text in ${item.dataset.code} ${item.dataset.name}`);
      item.querySelector(".catalog-item__copy").before(reset);
    }

    /**
     * Shows each item's Reset Text button only when it has edits.
     * @return {void}
     */
    const syncResets = () => {
      for (const item of items) {
        item.querySelector(".catalog-item__reset").hidden =
          !(item.id in edits);
      }
    };

    /**
     * Applies saved edits whose original text still matches the page.
     * @param {!Object} saved Edits read from storage.
     * @return {!Object} The edits that were applied.
     */
    const applySaved = (saved) => Object.fromEntries(
      Object.entries(saved)
        .map(([id, changes]) => {
          const list = targets.get(id) || new Map();
          const safe = isPlainObject(changes) ? changes : {};
          const kept = Object.entries(safe).filter(([uid, change]) => {
            const el = list.get(uid);
            if (!el || !isValidChange(change) ||
                originals.get(el) !== change.from) {
              return false;
            }
            el.textContent = change.to;
            return true;
          });
          return [id, Object.fromEntries(kept)];
        })
        .filter(([, kept]) => Object.keys(kept).length > 0)
    );

    /**
     * Records the current text of one edited element.
     * @param {!HTMLElement} el The edited element.
     * @return {void}
     */
    const recordEdit = (el) => {
      const { id } = el.closest(".catalog-item");
      const { edit: index } = el.dataset;
      const from = originals.get(el);
      const to = normalizeText(el.textContent).slice(0, MAX_TEXT_LENGTH);
      const { [index]: removed, ...rest } = edits[id] || {};
      const changes = to === from ? rest : { ...rest, [index]: { from, to } };
      const { [id]: previous, ...others } = edits;

      edits = Object.keys(changes).length ?
        { ...others, [id]: changes } :
        others;
      saveText(edits);
      syncResets();
    };

    /**
     * Turns edit mode on or off.
     * @param {boolean} on Target state.
     * @return {void}
     */
    const setEditing = (on) => {
      editing = on;
      builder.classList.toggle("is-editing", on);
      toggle.classList.toggle("is-active", on);
      toggle.textContent = on ? "Done Editing" : "Edit Text";

      for (const list of targets.values()) {
        for (const el of list.values()) {
          if (on) {
            el.setAttribute("contenteditable", "plaintext-only");
            el.spellcheck = true;
          } else {
            el.removeAttribute("contenteditable");
            el.removeAttribute("spellcheck");
          }
        }
      }
      for (const trigger of builder.querySelectorAll(".faq__trigger")) {
        const panel = document.getElementById(
          trigger.getAttribute("aria-controls"));
        if (on) {
          faqWasOpen.set(trigger,
            trigger.getAttribute("aria-expanded") === "true");
        }
        const open = on || Boolean(faqWasOpen.get(trigger));
        trigger.setAttribute("aria-expanded", String(open));
        if (panel) {
          panel.hidden = !open;
        }
      }
      announceStatus(on ?
        "Text editing on. Click any section text to change it." :
        "Text editing off");
    };

    /**
     * Restores one item's original text.
     * @param {!HTMLElement} item Catalog item.
     * @return {void}
     */
    const resetItem = (item) => {
      const list = targets.get(item.id);
      const { [item.id]: changes = {}, ...others } = edits;

      for (const uid of Object.keys(changes)) {
        const el = list.get(uid);
        if (el) {
          el.textContent = originals.get(el);
        }
      }
      edits = others;
      saveText(edits);
      syncResets();
      item.querySelector(".catalog-item__copy").focus();
      announceStatus(`Text reset for ${item.dataset.code} ` +
        `${item.dataset.name}`);
    };

    builder.addEventListener("click", (event) => {
      const control = event.target.closest("a, button");
      if (editing && control && control.closest(".catalog-item") &&
          !control.matches(CAT_TAB) &&
          !control.closest(".catalog-item__bar, [data-card-tools]")) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    builder.addEventListener("input", ({ target }) => {
      if (target instanceof HTMLElement && target.matches("[data-edit]")) {
        recordEdit(target);
      }
    });

    builder.addEventListener("keydown", (event) => {
      if (!event.target.matches("[data-edit]")) {
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
      } else if (event.key === "Escape") {
        event.target.blur();
      }
    });

    builder.addEventListener("paste", (event) => {
      if (!event.target.closest("[data-edit]")) {
        return;
      }
      event.preventDefault();
      const text = normalizeText(event.clipboardData.getData("text/plain"));
      document.execCommand("insertText", false, text);
    });

    builder.addEventListener("click", (event) => {
      const reset = event.target.closest(".catalog-item__reset");
      if (reset) {
        resetItem(reset.closest(".catalog-item"));
      }
    });

    toggle.addEventListener("click", () => setEditing(!editing));

    migrateLegacy(LEGACY_TEXT_KEY, TEXT_KEY, (saved) => Object.fromEntries(
      Object.entries(saved).map(([id, changes]) => {
        const order = legacyOrder.get(id) || [];
        return [id, Object.fromEntries(Object.entries(
          isPlainObject(changes) ? changes : {})
          .filter(([index]) => order[Number(index)])
          .map(([index, change]) => [order[Number(index)], change]))];
      })));
    edits = applySaved(readText());
    saveText(edits);
    syncResets();

    /**
     * Lists one item's text changes for the build spec.
     * @param {!HTMLElement} item Catalog item.
     * @return {!Array<string>} Indented spec lines.
     */
    const specLines = (item) => Object.values(edits[item.id] || {})
      .map(({ from, to }) => `   Text: "${from}" -> "${to}"`);

    return { specLines };
  }

  /* ================================
     MOTION
     ================================ */

  /**
   * Adds a Motion picker to every section bar. The choice is written as
   * data-motion on the section, so Copy HTML and Export Page carry it and
   * the BASE scroll reveal CSS animates it with ScrollOut.
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Motion
   *     choice for one item, formatted for the build spec.
   */
  function initMotion(builder) {
    const items = [...builder.querySelectorAll(".catalog-item")];
    const allowed = MOTIONS.map(({ value }) => value).filter(Boolean);
    let motions = {};

    try {
      const saved = JSON.parse(window.localStorage.getItem(MOTION_KEY));
      motions = isPlainObject(saved) ? Object.fromEntries(
        Object.entries(saved).filter(([id, value]) =>
          allowed.includes(value) && document.getElementById(id))) : {};
    } catch (error) {
      motions = {};
    }

    /**
     * Sets or clears a section's motion attribute.
     * @param {!HTMLElement} item Catalog item.
     * @param {string} value Motion value, empty for the default.
     * @return {void}
     */
    const apply = (item, value) => {
      const section = item.lastElementChild;
      if (value) {
        section.dataset.motion = value;
        section.dataset.scroll = section.dataset.scroll || "in";
      } else {
        section.removeAttribute("data-motion");
        section.removeAttribute("data-scroll");
      }
    };

    /**
     * Plays a section's reveal again so the new motion can be seen.
     * @param {!HTMLElement} item Catalog item.
     * @return {void}
     */
    const replay = (item) => {
      const section = item.lastElementChild;
      const pieces = section.dataset.motion ?
        [section] :
        [...section.querySelectorAll("[data-scroll]")];
      pieces.forEach((el) => {
        el.style.transition = "none";
        el.setAttribute("data-scroll", "out");
      });
      void item.lastElementChild.offsetHeight;
      window.setTimeout(() => {
        pieces.forEach((el) => {
          el.style.removeProperty("transition");
          el.setAttribute("data-scroll", "in");
        });
      }, MOTION_REPLAY_DELAY);
    };

    for (const item of items) {
      const select = document.createElement("select");
      select.className = "catalog-item__motion";
      select.setAttribute("aria-label",
        `Motion for ${item.dataset.code} ${item.dataset.name}`);
      select.title = "Scroll animation";
      select.append(...MOTIONS.map(({ value, label }) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        return option;
      }));
      select.value = motions[item.id] || "";
      apply(item, select.value);
      item.querySelector(".catalog-item__copy").before(select);
    }

    builder.addEventListener("change", ({ target }) => {
      if (!(target instanceof HTMLSelectElement) ||
          !target.matches(".catalog-item__motion")) {
        return;
      }
      const item = target.closest(".catalog-item");
      const { [item.id]: previous, ...others } = motions;
      motions = target.value ? { ...others, [item.id]: target.value } : others;
      apply(item, target.value);
      storeItem(MOTION_KEY, JSON.stringify(motions));
      replay(item);
      announceStatus(`Motion for ${item.dataset.code} set to ` +
        `${target.selectedOptions[0].textContent}`);
    });

    /**
     * Lists one item's motion for the build spec.
     * @param {!HTMLElement} item Catalog item.
     * @return {!Array<string>} Indented spec lines.
     */
    const specLines = (item) => motions[item.id] ?
      [`   Motion: ${motions[item.id]}`] : [];

    return { specLines };
  }

  /* ================================
     ALIGN
     ================================ */

  /**
   * Adds an Align select to every section bar. A choice writes data-align
   * on the section, and CSS in BASE. TEXT ALIGN lines up all of its text
   * and its heading group, so it exports with no extra JS.
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Align
   *     choice for one item, formatted for the build spec.
   */
  function initAlign(builder) {
    const items = [...builder.querySelectorAll(".catalog-item")];
    const allowed = ALIGNS.map(({ value }) => value).filter(Boolean);
    let aligns = {};

    try {
      const saved = JSON.parse(window.localStorage.getItem(ALIGN_KEY));
      aligns = isPlainObject(saved) ? Object.fromEntries(
        Object.entries(saved).filter(([id, value]) =>
          allowed.includes(value) && document.getElementById(id))) : {};
    } catch (error) {
      aligns = {};
    }

    /**
     * Sets or clears a section's align attribute.
     * @param {!HTMLElement} item Catalog item.
     * @param {string} value Align value, empty for the section's own.
     * @return {void}
     */
    const apply = (item, value) => {
      const section = item.lastElementChild;
      if (value) {
        section.dataset.align = value;
      } else {
        section.removeAttribute("data-align");
      }
    };

    for (const item of items) {
      const select = document.createElement("select");
      select.className = "catalog-item__align";
      select.setAttribute("aria-label",
        `Text alignment for ${item.dataset.code} ${item.dataset.name}`);
      select.title = "Text alignment";
      select.append(...ALIGNS.map(({ value, label }) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        return option;
      }));
      select.value = aligns[item.id] || "";
      apply(item, select.value);
      item.querySelector(".catalog-item__copy").before(select);
    }

    builder.addEventListener("change", ({ target }) => {
      if (!(target instanceof HTMLSelectElement) ||
          !target.matches(".catalog-item__align")) {
        return;
      }
      const item = target.closest(".catalog-item");
      const { [item.id]: previous, ...others } = aligns;
      aligns = target.value ? { ...others, [item.id]: target.value } : others;
      apply(item, target.value);
      storeItem(ALIGN_KEY, JSON.stringify(aligns));
      announceStatus(`Text in ${item.dataset.code} set to ` +
        `${target.selectedOptions[0].textContent}`);
    });

    return {
      specLines: (item) => aligns[item.id] ?
        [`   Align: ${aligns[item.id]}`] : [],
    };
  }

  /* ================================
     WIDTH
     ================================ */

  /**
   * Adds a Width select to every section bar. A choice writes data-width
   * on the section, and CSS in BASE. SECTION WIDTH widens its container
   * (wide) or lets it run edge to edge with a small gutter (full).
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Width
   *     choice for one item, formatted for the build spec.
   */
  function initWidth(builder) {
    const items = [...builder.querySelectorAll(".catalog-item")];
    const allowed = WIDTHS.map(({ value }) => value).filter(Boolean);
    let widths = {};

    try {
      const saved = JSON.parse(window.localStorage.getItem(WIDTH_KEY));
      widths = isPlainObject(saved) ? Object.fromEntries(
        Object.entries(saved).filter(([id, value]) =>
          allowed.includes(value) && document.getElementById(id))) : {};
    } catch (error) {
      widths = {};
    }

    /**
     * Sets or clears a section's width attribute.
     * @param {!HTMLElement} item Catalog item.
     * @param {string} value Width value, empty for the section's own.
     * @return {void}
     */
    const apply = (item, value) => {
      const section = item.lastElementChild;
      if (value) {
        section.dataset.width = value;
      } else {
        section.removeAttribute("data-width");
      }
    };

    for (const item of items) {
      if (![...item.lastElementChild.children].some((child) =>
        child.matches(WIDTH_TARGETS))) {
        continue;
      }
      const select = document.createElement("select");
      select.className = "catalog-item__width";
      select.setAttribute("aria-label",
        `Container width for ${item.dataset.code} ${item.dataset.name}`);
      select.title = "Container width";
      select.append(...WIDTHS.map(({ value, label }) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        return option;
      }));
      select.value = widths[item.id] || "";
      apply(item, select.value);
      item.querySelector(".catalog-item__copy").before(select);
    }

    builder.addEventListener("change", ({ target }) => {
      if (!(target instanceof HTMLSelectElement) ||
          !target.matches(".catalog-item__width")) {
        return;
      }
      const item = target.closest(".catalog-item");
      const { [item.id]: previous, ...others } = widths;
      widths = target.value ? { ...others, [item.id]: target.value } : others;
      apply(item, target.value);
      storeItem(WIDTH_KEY, JSON.stringify(widths));
      announceStatus(`${item.dataset.code} set to ` +
        `${target.selectedOptions[0].textContent}`);
    });

    return {
      specLines: (item) => widths[item.id] ?
        [`   Width: ${widths[item.id]}`] : [],
    };
  }

  /* ================================
     TEXT WIDTH
     ================================ */

  /**
   * Adds a section bar select that writes one data attribute on every
   * section. CSS in a BASE block does the rest, so nothing else exports.
   * @param {!HTMLElement} builder The builder root.
   * @param {{key: string, choices: !Array<{value: string, label: string}>,
   *     attr: string, title: string, spec: string}} config Storage key,
   *     options, attribute name (without "data-"), select title and spec
   *     line label.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Choice
   *     for one item, formatted for the build spec.
   */
  function initBarSelect(builder, { key, choices, attr, title, spec }) {
    const items = [...builder.querySelectorAll(".catalog-item")];
    const allowed = choices.map(({ value }) => value).filter(Boolean);
    const className = `catalog-item__${attr}`;
    let picks = {};

    try {
      const saved = JSON.parse(window.localStorage.getItem(key));
      picks = isPlainObject(saved) ? Object.fromEntries(
        Object.entries(saved).filter(([id, value]) =>
          allowed.includes(value) && document.getElementById(id))) : {};
    } catch (error) {
      picks = {};
    }

    /**
     * Sets or clears a section's attribute.
     * @param {!HTMLElement} item Catalog item.
     * @param {string} value Choice, empty for the section's own.
     * @return {void}
     */
    const apply = (item, value) => {
      const section = item.lastElementChild;
      if (value) {
        section.setAttribute(`data-${attr}`, value);
      } else {
        section.removeAttribute(`data-${attr}`);
      }
    };

    for (const item of items) {
      const select = document.createElement("select");
      select.className = className;
      select.setAttribute("aria-label",
        `${title} for ${item.dataset.code} ${item.dataset.name}`);
      select.title = title;
      select.append(...choices.map(({ value, label }) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        return option;
      }));
      select.value = picks[item.id] || "";
      apply(item, select.value);
      item.querySelector(".catalog-item__copy").before(select);
    }

    builder.addEventListener("change", ({ target }) => {
      if (!(target instanceof HTMLSelectElement) ||
          !target.matches(`.${className}`)) {
        return;
      }
      const item = target.closest(".catalog-item");
      const { [item.id]: previous, ...others } = picks;
      picks = target.value ? { ...others, [item.id]: target.value } : others;
      apply(item, target.value);
      storeItem(key, JSON.stringify(picks));
      announceStatus(`${item.dataset.code} set to ` +
        `${target.selectedOptions[0].textContent}`);
    });

    return {
      specLines: (item) => picks[item.id] ?
        [`   ${spec}: ${picks[item.id]}`] : [],
    };
  }

  /* ================================
     LINK EDITOR
     ================================ */

  /**
   * Checks a link target before it is written to an href. Allows site paths,
   * anchors, NMG placeholders, http(s), tel and mailto only.
   * @param {*} value Proposed link.
   * @return {boolean} True when the link is safe to use.
   */
  function isSafeHref(value) {
    if (typeof value !== "string" || value.length === 0 ||
        value.length > MAX_HREF_LENGTH || /[\s"'<>`\\]/.test(value)) {
      return false;
    }
    const scheme = value.match(/^([a-z][a-z0-9+.-]*):/i);
    return !scheme || SAFE_SCHEMES.includes(scheme[1].toLowerCase());
  }

  /**
   * Reads saved link edits from localStorage.
   * @return {!Object<string, !Object<string, {from: string, to: string,
   *     newTab: boolean}>>} Link edits by item id, then by element uid.
   */
  function readLinks() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(LINKS_KEY));
      return isPlainObject(saved) ? saved : {};
    } catch (error) {
      return {};
    }
  }

  /**
   * Checks one stored link change before it touches the page.
   * @param {*} change Stored change.
   * @return {boolean} True when the change is well formed and safe.
   */
  function isValidLink(change) {
    return isPlainObject(change) &&
      typeof change.from === "string" &&
      isSafeHref(change.to) &&
      typeof change.newTab === "boolean";
  }

  /**
   * Lets the user change where section buttons and links go. Works while
   * Edit Text is on: a chip over the focused link, or Ctrl+K, opens the
   * Edit Link dialog.
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Link
   *     changes for one item, formatted for the build spec.
   */
  function initLinks(builder) {
    const dialog = document.querySelector("[data-link-dialog]");
    const form = dialog.querySelector("[data-link-form]");
    const input = dialog.querySelector("[data-link-url]");
    const newTab = dialog.querySelector("[data-link-new-tab]");
    const error = dialog.querySelector("[data-link-error]");
    const name = dialog.querySelector("[data-link-name]");
    const resetButton = dialog.querySelector("[data-link-reset]");
    const chip = document.createElement("button");
    const originals = new Map();
    let links = {};
    let current = null;

    const chipIcon = document.createElement("span");
    const chipText = document.createElement("span");

    chipIcon.className = "material-symbols-outlined";
    chipIcon.setAttribute("aria-hidden", "true");
    chipIcon.textContent = "link";
    chipText.textContent = "Edit link";
    chip.className = "link-chip";
    chip.type = "button";
    chip.hidden = true;
    chip.append(chipIcon, chipText);
    document.body.append(chip);

    /**
     * Finds a section link that can be edited.
     * @param {?EventTarget} target Event target.
     * @return {?HTMLAnchorElement} The link, or null.
     */
    const linkFrom = (target) => {
      const link = target instanceof Element ?
        target.closest(".catalog-item a[href]") : null;
      return link && !link.closest(".catalog-item__bar, [data-card-tools]") ?
        link : null;
    };

    /**
     * Remembers a link's markup values the first time it is touched.
     * @param {!HTMLAnchorElement} link Section link.
     * @return {{href: string, target: ?string, rel: ?string}} Originals.
     */
    const originalOf = (link) => {
      if (!originals.has(link)) {
        originals.set(link, {
          href: link.getAttribute("href"),
          target: link.getAttribute("target"),
          rel: link.getAttribute("rel"),
        });
      }
      return originals.get(link);
    };

    /**
     * Sets or clears one attribute.
     * @param {!Element} el Element.
     * @param {string} attr Attribute name.
     * @param {?string} value New value, or null to remove.
     * @return {void}
     */
    const setAttr = (el, attr, value) => {
      if (value === null) {
        el.removeAttribute(attr);
      } else {
        el.setAttribute(attr, value);
      }
    };

    /**
     * Writes a link change to the page, or restores the original.
     * @param {!HTMLAnchorElement} link Section link.
     * @param {?{to: string, newTab: boolean}} change Change, or null.
     * @return {void}
     */
    const paint = (link, change) => {
      const original = originalOf(link);
      setAttr(link, "href", change ? change.to : original.href);
      setAttr(link, "target",
        change ? (change.newTab ? "_blank" : null) : original.target);
      setAttr(link, "rel",
        change ? (change.newTab ? "noopener" : null) : original.rel);
    };

    /**
     * Names a link by its visible text, for the dialog and the spec.
     * @param {!HTMLAnchorElement} link Section link.
     * @return {string} Link text.
     */
    const labelOf = (link) => normalizeText([...link.querySelectorAll("*")]
      .filter((el) => el.children.length === 0 &&
        !el.closest(SKIP_TEXT_SELECTOR))
      .map((el) => el.textContent)
      .join(" ")) || link.getAttribute("aria-label") || "Link";

    /**
     * Places the chip just above a link.
     * @param {!HTMLAnchorElement} link Section link.
     * @return {void}
     */
    const showChip = (link) => {
      const { left, top } = link.getBoundingClientRect();
      current = link;
      chip.hidden = false;
      chip.style.left = `${Math.max(8, left)}px`;
      chip.style.top = `${Math.max(8, top - chip.offsetHeight - 6)}px`;
      chip.setAttribute("aria-label", `Edit link for ${labelOf(link)}`);
    };

    /**
     * Hides the chip.
     * @return {void}
     */
    const hideChip = () => {
      chip.hidden = true;
    };

    /**
     * Opens the Edit Link dialog for one link.
     * @param {!HTMLAnchorElement} link Section link.
     * @return {void}
     */
    const openDialog = (link) => {
      const { id } = link.closest(".catalog-item");
      const saved = (links[id] || {})[link.dataset.uid];
      current = link;
      originalOf(link);
      name.textContent = labelOf(link);
      input.value = link.getAttribute("href") || "";
      newTab.checked = link.getAttribute("target") === "_blank";
      error.hidden = true;
      input.removeAttribute("aria-invalid");
      resetButton.hidden = !saved;
      hideChip();
      dialog.showModal();
      input.select();
    };

    /**
     * Saves link edits to localStorage.
     * @return {void}
     */
    const save = () => {
      storeItem(LINKS_KEY, JSON.stringify(links));
    };

    /**
     * Records the dialog values for the current link.
     * @param {boolean} restore True to go back to the original link.
     * @return {boolean} False when the URL was rejected.
     */
    const commit = (restore) => {
      const link = current;
      const { id } = link.closest(".catalog-item");
      const { uid } = link.dataset;
      const original = originalOf(link);
      const to = input.value.trim();

      if (!restore && !isSafeHref(to)) {
        error.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return false;
      }
      const unchanged = restore || (to === original.href &&
        newTab.checked === (original.target === "_blank"));
      const change = unchanged ? null :
        { from: original.href, to, newTab: newTab.checked };
      const { [uid]: removed, ...rest } = links[id] || {};
      const changes = change ? { ...rest, [uid]: change } : rest;
      const { [id]: previous, ...others } = links;

      links = Object.keys(changes).length ?
        { ...others, [id]: changes } :
        others;
      paint(link, change);
      save();
      announceStatus(change ?
        `Link for ${labelOf(link)} now goes to ${to}` :
        `Link for ${labelOf(link)} reset`);
      return true;
    };

    /**
     * Applies saved links whose original href still matches the page.
     * @param {!Object} saved Link edits read from storage.
     * @return {!Object} The edits that were applied.
     */
    const applySaved = (saved) => Object.fromEntries(
      Object.entries(saved)
        .map(([id, changes]) => {
          const item = document.getElementById(id);
          const safe = isPlainObject(changes) ? changes : {};
          const kept = Object.entries(safe).filter(([uid, change]) => {
            const link = item && [...item.querySelectorAll("a[href]")]
              .find((el) => el.dataset.uid === uid);
            if (!link || !isValidLink(change) ||
                originalOf(link).href !== change.from) {
              return false;
            }
            paint(link, change);
            return true;
          });
          return [id, Object.fromEntries(kept)];
        })
        .filter(([, kept]) => Object.keys(kept).length > 0)
    );

    builder.addEventListener("pointerdown", (event) => {
      const link = linkFrom(event.target);
      if (link && builder.classList.contains("is-editing")) {
        showChip(link);
      }
    });

    builder.addEventListener("focusin", (event) => {
      const link = linkFrom(event.target);
      if (link && builder.classList.contains("is-editing")) {
        showChip(link);
      }
    });

    builder.addEventListener("keydown", (event) => {
      const link = linkFrom(event.target);
      if (link && builder.classList.contains("is-editing") &&
          (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openDialog(link);
      }
    });

    document.addEventListener("pointerdown", (event) => {
      if (!chip.hidden && event.target !== chip && !chip.contains(event.target)
          && !linkFrom(event.target)) {
        hideChip();
      }
    });

    window.addEventListener("scroll", hideChip, { passive: true });

    for (const type of ["click", "auxclick"]) {
      builder.addEventListener(type, (event) => {
        if (linkFrom(event.target)) {
          event.preventDefault();
        }
      });
    }

    document.querySelector('[data-action="edit-text"]')
      .addEventListener("click", hideChip);

    chip.addEventListener("click", () => {
      if (current) {
        openDialog(current);
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (commit(false)) {
        dialog.close();
      }
    });

    resetButton.addEventListener("click", () => {
      commit(true);
      dialog.close();
    });

    dialog.querySelectorAll("[data-link-close]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });

    dialog.addEventListener("close", () => {
      const focusable = current &&
        current.querySelector("[data-edit]");
      (focusable || current)?.focus();
    });

    input.addEventListener("input", () => {
      error.hidden = true;
      input.removeAttribute("aria-invalid");
    });

    links = applySaved(readLinks());
    save();

    /**
     * Lists one item's link changes for the build spec.
     * @param {!HTMLElement} item Catalog item.
     * @return {!Array<string>} Indented spec lines.
     */
    const specLines = (item) => Object.entries(links[item.id] || {})
      .map(([uid, { from, to, newTab: tab }]) => {
        const link = [...item.querySelectorAll("a[href]")]
          .find((el) => el.dataset.uid === uid);
        const label = link ? labelOf(link) : "Link";
        return `   Link "${label}": "${from}" -> "${to}"` +
          (tab ? " (new tab)" : "");
      });

    return { specLines };
  }

  /* ================================
     ICONS
     ================================ */

  /**
   * Reads saved icon changes from localStorage.
   * @return {!Object<string, !Object<string, {from: string, to: string}>>}
   *     Icon changes by item id, then by element uid.
   */
  function readIcons() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(ICONS_KEY));
      return isPlainObject(saved) ? saved : {};
    } catch (error) {
      return {};
    }
  }

  /**
   * Turns typed or pasted text into a Material Symbols icon name. Accepts a
   * bare name ("local_shipping"), a display name ("Local Shipping") or the
   * span snippet Google Fonts copies.
   * @param {string} text Raw input.
   * @return {string} Icon name, or "" when it is not a valid name.
   */
  function iconNameFrom(text) {
    const inner = text.includes(">") ?
      (text.match(/>([^<]*)</) || ["", ""])[1] :
      text;
    const name = inner.trim().toLowerCase().replace(/[\s-]+/g, "_");
    return ICON_PATTERN.test(name) ? name : "";
  }

  /**
   * Lets the user swap section icons while Edit Text is on. Clicking an
   * icon shows a chip that opens the Change Icon dialog; a focused icon
   * opens it with Enter or Space.
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Icon
   *     changes for one item, formatted for the build spec.
   */
  function initIcons(builder) {
    const dialog = document.querySelector("[data-icon-dialog]");
    const form = dialog.querySelector("[data-icon-form]");
    const input = dialog.querySelector("[data-icon-input]");
    const preview = dialog.querySelector("[data-icon-preview]");
    const error = dialog.querySelector("[data-icon-error]");
    const resetButton = dialog.querySelector("[data-icon-reset]");
    const chip = document.createElement("button");
    const chipIcon = document.createElement("span");
    const chipText = document.createElement("span");
    const originals = new Map();
    const icons = [...builder.querySelectorAll(
      ".catalog-item > :last-child .material-symbols-outlined[data-uid]")]
      .filter((el) => !el.closest(
        ".catalog-item__bar, [data-card-tools], [data-brand-clone]") &&
        ICON_PATTERN.test(el.textContent.trim()));
    let changes = {};
    let current = null;

    for (const icon of icons) {
      originals.set(icon, icon.textContent.trim());
    }

    chipIcon.className = "material-symbols-outlined";
    chipIcon.setAttribute("aria-hidden", "true");
    chipIcon.textContent = "interests";
    chipText.textContent = "Change icon";
    chip.className = "link-chip";
    chip.type = "button";
    chip.hidden = true;
    chip.append(chipIcon, chipText);
    document.body.append(chip);

    /**
     * Finds an editable icon from an event target.
     * @param {?EventTarget} target Event target.
     * @return {?HTMLElement} The icon, or null.
     */
    const iconFrom = (target) => {
      const icon = target instanceof Element ?
        target.closest(".material-symbols-outlined") : null;
      return icon && originals.has(icon) ? icon : null;
    };

    /**
     * Makes icons focusable buttons while Edit Text is on, and restores
     * them after.
     * @param {boolean} on Edit Text state.
     * @return {void}
     */
    const setEditable = (on) => {
      for (const icon of icons) {
        if (on) {
          icon.dataset.iconEdit = "";
          icon.tabIndex = 0;
          icon.setAttribute("role", "button");
          icon.setAttribute("aria-label",
            `Change icon ${icon.textContent.trim()}`);
          icon.removeAttribute("aria-hidden");
        } else {
          for (const name of ["data-icon-edit", "tabindex", "role",
            "aria-label"]) {
            icon.removeAttribute(name);
          }
          icon.setAttribute("aria-hidden", "true");
        }
      }
      if (!on) {
        chip.hidden = true;
      }
    };

    /**
     * Places the chip just above an icon.
     * @param {!HTMLElement} icon Section icon.
     * @return {void}
     */
    const showChip = (icon) => {
      const { left, top } = icon.getBoundingClientRect();
      current = icon;
      chip.hidden = false;
      chip.style.left = `${Math.max(8, left)}px`;
      chip.style.top = `${Math.max(8, top - chip.offsetHeight - 6)}px`;
      chip.setAttribute("aria-label",
        `Change icon ${icon.textContent.trim()}`);
    };

    /**
     * Shows a name in the dialog preview.
     * @param {string} name Icon name.
     * @return {void}
     */
    const showPreview = (name) => {
      preview.textContent = name || "help";
    };

    /**
     * Opens the Change Icon dialog for one icon.
     * @param {!HTMLElement} icon Section icon.
     * @return {void}
     */
    const openDialog = (icon) => {
      const { id } = icon.closest(".catalog-item");
      current = icon;
      input.value = icon.textContent.trim();
      showPreview(input.value);
      error.hidden = true;
      input.removeAttribute("aria-invalid");
      resetButton.hidden = !(changes[id] || {})[icon.dataset.uid];
      chip.hidden = true;
      dialog.showModal();
      input.select();
    };

    /**
     * Saves icon changes to localStorage.
     * @return {void}
     */
    const save = () => {
      storeItem(ICONS_KEY, JSON.stringify(changes));
    };

    /**
     * Records the dialog value for the current icon.
     * @param {boolean} restore True to go back to the original icon.
     * @return {boolean} False when the name was rejected.
     */
    const commit = (restore) => {
      const icon = current;
      const { id } = icon.closest(".catalog-item");
      const { uid } = icon.dataset;
      const from = originals.get(icon);
      const to = restore ? from : iconNameFrom(input.value);

      if (!to) {
        error.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return false;
      }
      const { [uid]: removed, ...rest } = changes[id] || {};
      const kept = to === from ? rest : { ...rest, [uid]: { from, to } };
      const { [id]: previous, ...others } = changes;

      changes = Object.keys(kept).length ? { ...others, [id]: kept } : others;
      icon.textContent = to;
      if (icon.hasAttribute("data-icon-edit")) {
        icon.setAttribute("aria-label", `Change icon ${to}`);
      }
      save();
      announceStatus(to === from ? `Icon reset to ${from}` :
        `Icon changed to ${to}`);
      return true;
    };

    /**
     * Applies saved icons whose original name still matches the page.
     * @param {!Object} saved Icon changes read from storage.
     * @return {!Object} The changes that were applied.
     */
    const applySaved = (saved) => Object.fromEntries(
      Object.entries(saved)
        .map(([id, entries]) => {
          const safe = isPlainObject(entries) ? entries : {};
          const kept = Object.entries(safe).filter(([uid, change]) => {
            const icon = icons.find((el) =>
              el.dataset.uid === uid && el.closest(".catalog-item").id === id);
            if (!icon || !isPlainObject(change) ||
                change.from !== originals.get(icon) ||
                typeof change.to !== "string" ||
                !ICON_PATTERN.test(change.to)) {
              return false;
            }
            icon.textContent = change.to;
            return true;
          });
          return [id, Object.fromEntries(kept)];
        })
        .filter(([, kept]) => Object.keys(kept).length > 0)
    );

    builder.addEventListener("pointerdown", (event) => {
      const icon = iconFrom(event.target);
      if (icon && builder.classList.contains("is-editing")) {
        showChip(icon);
      }
    });

    builder.addEventListener("keydown", (event) => {
      const icon = iconFrom(event.target);
      if (icon && builder.classList.contains("is-editing") &&
          (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openDialog(icon);
      }
    });

    document.addEventListener("pointerdown", (event) => {
      if (!chip.hidden && !chip.contains(event.target) &&
          !iconFrom(event.target)) {
        chip.hidden = true;
      }
    });

    window.addEventListener("scroll", () => {
      chip.hidden = true;
    }, { passive: true });

    new MutationObserver(() => {
      setEditable(builder.classList.contains("is-editing"));
    }).observe(builder, { attributes: true, attributeFilter: ["class"] });

    chip.addEventListener("click", () => {
      if (current) {
        openDialog(current);
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (commit(false)) {
        dialog.close();
      }
    });

    resetButton.addEventListener("click", () => {
      commit(true);
      dialog.close();
    });

    dialog.querySelectorAll("[data-icon-close]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });

    dialog.addEventListener("close", () => {
      if (current && builder.classList.contains("is-editing")) {
        current.focus();
      }
    });

    input.addEventListener("input", () => {
      error.hidden = true;
      input.removeAttribute("aria-invalid");
      showPreview(iconNameFrom(input.value));
    });

    changes = applySaved(readIcons());
    save();

    /**
     * Lists one item's icon changes for the build spec.
     * @param {!HTMLElement} item Catalog item.
     * @return {!Array<string>} Indented spec lines.
     */
    const specLines = (item) => Object.values(changes[item.id] || {})
      .map(({ from, to }) => `   Icon "${from}" -> "${to}"`);

    return { specLines };
  }

  /* ================================
     ARRANGE
     ================================ */

  /**
   * Reads saved Arrange "Move to" records, keeping only well formed ones.
   * @return {!Object<string, !Array<{uid: string, before: (string|undefined),
   *     into: (string|undefined)}>>} Moves
   *     by item id, in the order made.
   */
  function readMoves() {
    const isUid = (value) => typeof value === "string" &&
      /^[\w~]{1,40}$/.test(value);
    try {
      const saved = JSON.parse(window.localStorage.getItem(MOVES_KEY));
      if (!isPlainObject(saved)) {
        return {};
      }
      return Object.fromEntries(Object.entries(saved)
        .filter(([id, list]) => /^[\w-]{1,80}$/.test(id) &&
          Array.isArray(list))
        .map(([id, list]) => [id, list.filter((move) =>
          isPlainObject(move) && isUid(move.uid) &&
          (move.before === undefined) !== (move.into === undefined) &&
          isUid(move.before || move.into) &&
          move.uid !== (move.before || move.into)).slice(0, 100)])
        .filter(([, list]) => list.length > 0));
    } catch (error) {
      return {};
    }
  }

  /**
   * Reads saved Arrange orders, keeping only well formed ones.
   * @return {!Object<string, !Object<string, !Array<string>>>} Child uid
   *     orders by item id, then parent uid.
   */
  function readArrange() {
    const isUid = (value) => typeof value === "string" &&
      /^[\w~]{1,40}$/.test(value);
    try {
      const saved = JSON.parse(window.localStorage.getItem(ARRANGE_KEY));
      if (!isPlainObject(saved)) {
        return {};
      }
      return Object.fromEntries(Object.entries(saved)
        .filter(([id, parents]) => /^[\w-]{1,80}$/.test(id) &&
          isPlainObject(parents))
        .map(([id, parents]) => [id, Object.fromEntries(
          Object.entries(parents).filter(([uid, order]) => isUid(uid) &&
            Array.isArray(order) && order.length > 1 &&
            order.length <= 200 && order.every(isUid) &&
            new Set(order).size === order.length))])
        .filter(([, parents]) => Object.keys(parents).length > 0));
    } catch (error) {
      return {};
    }
  }

  /**
   * Arrange mode: click any piece of a section (title, image, text, button,
   * card), then move it before or after its neighbors. The live markup is
   * reordered, so Copy HTML and Export Page carry the new order.
   * @param {!HTMLElement} builder The builder root.
   * @param {!Object} cards Handles from initCards (canChange, changePiece).
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Order
   *     changes for one item, formatted for the build spec.
   */
  function initArrange(builder, cards) {
    const toggle = document.querySelector('[data-action="arrange"]');
    const editToggle = document.querySelector('[data-action="edit-text"]');
    const chip = document.createElement("div");
    const chipName = document.createElement("span");
    const originals = new Map();
    const placements = new Map();
    const placementCss = document.createElement("style");
    document.head.append(placementCss);
    let orders = {};
    let moves = {};
    let moving = null;
    let arranging = false;
    let current = null;

    /**
     * Builds one chip button.
     * @param {string} icon Material Symbols name.
     * @param {string} label Accessible label and tooltip.
     * @param {string} action Value for data-arrange.
     * @return {!HTMLButtonElement} Button.
     */
    const chipButton = (icon, label, action) => {
      const button = document.createElement("button");
      const glyph = document.createElement("span");
      glyph.className = "material-symbols-outlined";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = icon;
      button.className = "arrange-chip__button";
      button.type = "button";
      button.title = label;
      button.dataset.arrange = action;
      button.setAttribute("aria-label", label);
      button.append(glyph);
      return button;
    };

    const menu = document.createElement("div");
    menu.className = "arrange-chip__menu";
    menu.hidden = true;
    menu.setAttribute("role", "group");
    menu.setAttribute("aria-label", "Add a new piece");
    menu.append(...ADD_TYPES.slice(0, CHIP_ADD_TYPES)
      .map(([type, label, icon]) => {
      const button = document.createElement("button");
      const glyph = document.createElement("span");
      const text = document.createElement("span");
      glyph.className = "material-symbols-outlined";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = icon;
      text.textContent = label;
      button.className = "arrange-chip__option";
      button.type = "button";
      button.dataset.addType = type;
      button.append(glyph, text);
      return button;
    }));

    /**
     * Opens or closes the Add menu.
     * @param {boolean} open Target state.
     * @return {void}
     */
    const setMenu = (open) => {
      menu.hidden = !open;
      chip.querySelector('[data-arrange="new"]')
        .setAttribute("aria-expanded", String(open));
      if (open) {
        menu.querySelector('[data-add-type="bg"]').disabled =
          cards.hasAddedBg(current);
        menu.querySelector("button:not(:disabled)").focus();
      }
    };

    /**
     * Remembers what to reselect after a reload, so Arrange stays on.
     * @param {string} uid Piece uid to select after the reload.
     * @return {void}
     */
    const resumeAfterReload = (uid) => {
      try {
        window.sessionStorage.setItem(ARRANGE_RESUME_KEY,
          `${current.closest(".catalog-item").id}|${uid}`);
      } catch (error) {
        // Arrange simply starts off after the reload.
      }
    };

    chip.className = "arrange-chip";
    chip.setAttribute("role", "toolbar");
    chip.setAttribute("aria-label", "Move the selected piece");
    chip.hidden = true;
    chipName.className = "arrange-chip__name";
    chip.append(chipName,
      chipButton("arrow_back", "Move earlier (Alt+Up)", "earlier"),
      chipButton("arrow_forward", "Move later (Alt+Down)", "later"),
      chipButton("select_all", "Select the group around it", "outer"),
      chipButton("open_with",
        "Move to (then click the piece it should go in front of)", "moveto"),
      chipButton("add_box", "Add a new piece after this", "new"),
      chipButton("content_copy", "Duplicate (adds a copy after it)", "copy"),
      chipButton("delete", "Delete", "remove"),
      chipButton("restart_alt", "Reset order in this section", "reset"),
      chipButton("close", "Done (Escape)", "close"),
      menu);
    document.body.append(chip);
    chip.querySelector('[data-arrange="new"]')
      .setAttribute("aria-expanded", "false");

    /**
     * Lists the children of a parent that can be moved.
     * @param {!Element} parent Parent element.
     * @return {!Array<!HTMLElement>} Movable children in DOM order.
     */
    const kids = (parent) => [...parent.children].filter((el) =>
      el.dataset.uid !== undefined && !el.matches(ARRANGE_SKIP));

    /**
     * Finds the nearest movable piece at or above an element: one with at
     * least one movable sibling, inside the section.
     * @param {?Element} start Element to start from.
     * @return {?HTMLElement} Piece, or null.
     */
    const movableFrom = (start) => {
      const section = start && start.closest(".catalog-item > :last-child");
      let el = start;
      while (el && section && el !== section) {
        const floating = window.getComputedStyle(el).position === "absolute" &&
          !/^n\d+_0$/.test(el.dataset.uid || "");
        if (!floating && kids(el.parentElement).length > 1 &&
            kids(el.parentElement).includes(el)) {
          return el;
        }
        el = el.parentElement;
      }
      return null;
    };

    /**
     * Remembers a parent's markup order the first time it is touched.
     * @param {!Element} parent Parent element.
     * @return {!Array<string>} Original child uids.
     */
    const originalOf = (parent) => {
      if (!originals.has(parent)) {
        originals.set(parent, kids(parent).map((el) => el.dataset.uid));
        placements.set(parent, kids(parent).map((el) => {
          const style = window.getComputedStyle(el);
          return {
            column: `${style.gridColumnStart} / ${style.gridColumnEnd}`,
            row: `${style.gridRowStart} / ${style.gridRowEnd}`,
            order: style.order,
          };
        }));
      }
      return originals.get(parent);
    };

    /**
     * Picks the class that names an element in exported CSS.
     * @param {!Element} el Element.
     * @return {string} Class selector, or "" when it has no own class.
     */
    const classOf = (el) => {
      const names = [...el.classList].filter((name) => !name.startsWith("is-"));
      const own = names.find((name) => name.includes("__")) || names[0];
      return own ? `.${own}` : "";
    };

    /**
     * Builds desktop CSS that hands each moved child the grid or flex
     * placement of the slot it moved into. Sections that pin a photo to a
     * side with grid-column, grid-row or order would otherwise ignore the
     * new markup order. Phones keep the section's own rules, so images
     * still stack first there.
     * @param {!HTMLElement} item Catalog item.
     * @param {string} scope Selector prefix ("" for export, "#id " live).
     * @return {string} CSS text, or "" when nothing is pinned.
     */
    const placementRules = (item, scope) => {
      const section = item.lastElementChild;
      const block = `${scope}.${section.classList[0]}`;
      const rules = Object.keys(orders[item.id] || {}).flatMap((uid) => {
        const parent = byUid(item, uid);
        const slots = parent && placements.get(parent);
        const before = parent && originals.get(parent);
        if (!slots || !/(grid|flex)/.test(
          window.getComputedStyle(parent).display)) {
          return [];
        }
        return kids(parent).map((kid, index) => {
          const from = before.indexOf(kid.dataset.uid);
          const slot = slots[index];
          const own = slots[from];
          const selector = classOf(kid);
          if (from < 0 || !slot || !selector ||
              JSON.stringify(slot) === JSON.stringify(own)) {
            return "";
          }
          const target = kid === section ? block : `${block} ${selector}`;
          return `  ${target} {\n    grid-column: ${slot.column};\n` +
            `    grid-row: ${slot.row};\n    order: ${slot.order};\n  }`;
        }).filter(Boolean);
      });
      return rules.length ?
        `@media ${WIDE_QUERY} {\n${rules.join("\n\n")}\n}` :
        "";
    };

    /**
     * Rewrites the live placement rules for every arranged section.
     * @return {void}
     */
    const renderPlacements = () => {
      placementCss.textContent = Object.keys(orders)
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .map((item) => placementRules(item, `#${item.id} `))
        .filter(Boolean)
        .join("\n\n");
    };

    /**
     * Puts a parent's movable children in the given order. Comment marks
     * hold each slot, so skipped children (tools, icons) stay in place.
     * @param {!Element} parent Parent element.
     * @param {!Array<string>} order Child uids.
     * @return {void}
     */
    const reorder = (parent, order) => {
      const list = kids(parent);
      const marks = list.map((el) => {
        const mark = document.createComment("");
        el.before(mark);
        return mark;
      });
      order.forEach((uid, index) => {
        marks[index].replaceWith(list.find((el) => el.dataset.uid === uid));
      });
    };

    /**
     * Finds an element by uid inside an item's section.
     * @param {!HTMLElement} item Catalog item.
     * @param {string} uid Element uid.
     * @return {?HTMLElement} Element, or null.
     */
    const byUid = (item, uid) => {
      const section = item.lastElementChild;
      return section.dataset.uid === uid ? section :
        section.querySelector(`[data-uid="${CSS.escape(uid)}"]`);
    };

    /**
     * Names a piece for the chip, announcements and the spec.
     * @param {!Element} el Piece.
     * @return {string} Short name, such as "title" or "media wrap".
     */
    const nameOf = (el) => {
      const names = [...el.classList].filter((name) => !name.startsWith("is-"));
      const own = names.find((name) => name.includes("__")) || names[0];
      const base = own ?
        own.split("__").pop().replace(/--.*$/, "").replace(/-/g, " ") :
        el.tagName.toLowerCase();
      const text = normalizeText(el.textContent);
      return text && text.length <= 30 ? `${base} "${text}"` : base;
    };

    /**
     * Describes a piece for the build spec by its class, adding its text
     * when a sibling shares the class.
     * @param {!Element} el Piece.
     * @return {string} Spec label.
     */
    const specName = (el) => {
      const names = [...el.classList].filter((name) => !name.startsWith("is-"));
      const own = names.find((name) => name.includes("__")) || names[0];
      const label = own ? `.${own}` : el.tagName.toLowerCase();
      const twins = el.parentElement && kids(el.parentElement)
        .filter((other) => own && other.classList.contains(own)).length > 1;
      const text = normalizeText(el.textContent).slice(0, 30);
      return twins && text ? `${label} "${text}"` : label;
    };

    /**
     * Saves orders to localStorage.
     * @return {void}
     */
    const save = () => {
      storeItem(ARRANGE_KEY, JSON.stringify(orders));
    };

    /**
     * Records a parent's current child order, or drops it when it matches
     * the markup.
     * @param {!Element} parent Parent element.
     * @return {void}
     */
    const record = (parent) => {
      const { id } = parent.closest(".catalog-item");
      const { uid } = parent.dataset;
      const order = kids(parent).map((el) => el.dataset.uid);
      const same = order.join() === originalOf(parent).join();
      const { [uid]: removed, ...rest } = orders[id] || {};
      const parents = same ? rest : { ...rest, [uid]: order };
      const { [id]: previous, ...others } = orders;
      orders = Object.keys(parents).length ?
        { ...others, [id]: parents } :
        others;
      save();
    };

    /**
     * Places the chip just above the selected piece.
     * @return {void}
     */
    const placeChip = () => {
      if (!current || chip.hidden) {
        return;
      }
      const { left, top, bottom } = current.getBoundingClientRect();
      const above = top - chip.offsetHeight - 6;
      chip.style.left = `${Math.max(8, Math.min(left,
        window.innerWidth - chip.offsetWidth - 8))}px`;
      chip.style.top = `${above >= 8 ? above : Math.min(bottom + 6,
        window.innerHeight - chip.offsetHeight - 8)}px`;
    };

    /**
     * Updates the chip name and which buttons apply.
     * @return {void}
     */
    const syncChip = () => {
      const list = kids(current.parentElement);
      const index = list.indexOf(current);
      chipName.textContent = nameOf(current);
      chip.querySelector('[data-arrange="earlier"]').disabled = index <= 0;
      chip.querySelector('[data-arrange="later"]').disabled =
        index >= list.length - 1;
      chip.querySelector('[data-arrange="outer"]').disabled =
        !movableFrom(current.parentElement);
      const editable = cards.canChange(current);
      chip.querySelector('[data-arrange="copy"]').disabled = !editable;
      chip.querySelector('[data-arrange="remove"]').disabled = !editable &&
        !/^n\d+_0$/.test(current.dataset.uid);
      setMenu(false);
      const { id } = current.closest(".catalog-item");
      chip.querySelector('[data-arrange="reset"]').disabled =
        !(id in orders) && !(id in moves);
    };

    /**
     * Selects a piece and shows the chip on it.
     * @param {?HTMLElement} el Piece, or null to clear.
     * @return {void}
     */
    const select = (el) => {
      if (current) {
        current.classList.remove("is-arrange-selected");
      }
      current = el;
      chip.hidden = !el;
      if (el) {
        el.classList.add("is-arrange-selected");
        syncChip();
        placeChip();
        announceStatus(`Selected ${nameOf(el)}, ` +
          `${kids(el.parentElement).indexOf(el) + 1} of ` +
          `${kids(el.parentElement).length}`);
      }
    };

    /**
     * Moves the selected piece one step.
     * @param {number} step -1 for earlier, 1 for later.
     * @return {void}
     */
    const move = (step) => {
      if (!current) {
        return;
      }
      const parent = current.parentElement;
      const list = kids(parent);
      const target = list[list.indexOf(current) + step];
      if (!target) {
        announceStatus(step < 0 ? "Already first" : "Already last");
        return;
      }
      originalOf(parent);
      if (step < 0) {
        target.before(current);
      } else {
        target.after(current);
      }
      record(parent);
      renderPlacements();
      syncChip();
      placeChip();
      window.dispatchEvent(new Event("resize"));
      announceStatus(`Moved ${nameOf(current)} to ` +
        `${kids(parent).indexOf(current) + 1} of ${list.length}`);
    };

    /**
     * Restores one item's markup order.
     * @param {!HTMLElement} item Catalog item.
     * @return {void}
     */
    const resetItem = (item) => {
      for (const uid of Object.keys(orders[item.id] || {})) {
        const parent = byUid(item, uid);
        if (parent && originals.has(parent)) {
          reorder(parent, originals.get(parent));
        }
      }
      const { [item.id]: removed, ...others } = orders;
      orders = others;
      save();
      renderPlacements();
      window.dispatchEvent(new Event("resize"));
      announceStatus(`Order reset in ${item.dataset.code}`);
    };

    /**
     * Turns Arrange mode on or off.
     * @param {boolean} on Target state.
     * @return {void}
     */
    const setArranging = (on) => {
      arranging = on;
      builder.classList.toggle("is-arranging", on);
      toggle.classList.toggle("is-active", on);
      toggle.setAttribute("aria-pressed", String(on));
      toggle.textContent = on ? "Done Arranging" : "Arrange";
      if (on && builder.classList.contains("is-editing")) {
        editToggle.click();
      }
      if (!on) {
        select(null);
      }
      announceStatus(on ?
        "Arrange on. Click any piece of a section to move it." :
        "Arrange off");
    };

    /**
     * Saves Move to records.
     * @return {void}
     */
    const saveMoves = () => {
      storeItem(MOVES_KEY, JSON.stringify(moves));
    };

    /**
     * Finds where a moved piece should land: the clicked piece, lifted out
     * of lists and text tags so a heading never lands inside a list item.
     * @param {!Element} start Clicked element.
     * @param {!HTMLElement} piece Piece being moved.
     * @return {?HTMLElement} Piece to insert before, or null.
     */
    const dropTarget = (start, piece) => {
      let target = movableFrom(start);
      const wrapper = /^(UL|OL|P|A|SPAN|H[1-6]|BUTTON|LABEL|LI)$/;
      while (target && target.parentElement &&
          wrapper.test(target.parentElement.tagName) &&
          !(piece.tagName === "LI" &&
            /^(UL|OL)$/.test(target.parentElement.tagName))) {
        target = target.parentElement;
      }
      return target && target !== piece && !piece.contains(target) &&
        target.closest(".catalog-item") === piece.closest(".catalog-item") ?
        target : null;
    };

    /**
     * Turns Move to mode on or off for the selected piece.
     * @param {?HTMLElement} piece Piece to move, or null to cancel.
     * @return {void}
     */
    const setMoving = (piece) => {
      moving = piece;
      builder.classList.toggle("is-moving", Boolean(piece));
      if (piece) {
        chipName.textContent = "Click where it goes";
        announceStatus(`Click the piece ${nameOf(piece)} should go in ` +
          "front of. Escape cancels.");
      }
    };

    /**
     * Works out where a click drops the moving piece. A click on a piece
     * drops in front of it. A click on empty space in a box (a grid, a
     * column, the section) follows the pointer: it steps into the column
     * under the pointer, then lands before the first piece below it, or at
     * the end of that column.
     * @param {!Element} start Clicked element.
     * @param {number} x Pointer x.
     * @param {number} y Pointer y.
     * @param {!HTMLElement} piece Piece being moved.
     * @return {?{parent: !HTMLElement, before: ?HTMLElement}} Drop spot.
     */
    const dropAt = (start, x, y, piece) => {
      const isBox = (el) => !/^(UL|OL|P|A|SPAN|H[1-6]|BUTTON|LABEL|LI|IMG)$/
        .test(el.tagName) && kids(el).some((child) => child !== piece &&
          child.tagName !== "IMG" &&
          window.getComputedStyle(child).position !== "absolute");
      const sameItem = start.closest(".catalog-item") ===
        piece.closest(".catalog-item");
      if (!sameItem) {
        return null;
      }
      if (!isBox(start)) {
        const target = dropTarget(start, piece);
        return target ? { parent: target.parentElement, before: target } :
          null;
      }
      let box = start;
      for (;;) {
        const list = kids(box).filter((child) => child !== piece);
        const inColumn = list.filter((child) => {
          const { left, right, width } = child.getBoundingClientRect();
          return width > 0 && x >= left && x <= right;
        });
        if (inColumn.length !== 1 || inColumn.length === list.length ||
            !isBox(inColumn[0])) {
          break;
        }
        box = inColumn[0];
      }
      if (box === piece || piece.contains(box)) {
        return null;
      }
      const before = kids(box).filter((child) => child !== piece)
        .find((child) => {
          const { top, height } = child.getBoundingClientRect();
          return height > 0 && top + height / 2 > y;
        }) || null;
      return { parent: box, before };
    };

    /**
     * Drops the moving piece at a spot and saves the move.
     * @param {{parent: !HTMLElement, before: ?HTMLElement}} spot Drop spot.
     * @return {void}
     */
    const finishMove = ({ parent, before }) => {
      const piece = moving;
      const from = piece.parentElement;
      const { id } = piece.closest(".catalog-item");
      originalOf(from);
      originalOf(parent);
      parent.insertBefore(piece, before);
      const move = before ?
        { uid: piece.dataset.uid, before: before.dataset.uid } :
        { uid: piece.dataset.uid, into: parent.dataset.uid };
      moves = { ...moves, [id]: [...(moves[id] || []), move] };
      saveMoves();
      record(from);
      record(parent);
      setMoving(null);
      select(piece);
      renderPlacements();
      window.dispatchEvent(new Event("resize"));
      announceStatus(before ?
        `Moved ${nameOf(piece)} in front of ${nameOf(before)}` :
        `Moved ${nameOf(piece)} to the end of ${nameOf(parent)}`);
    };

    moves = Object.fromEntries(Object.entries(readMoves())
      .map(([id, list]) => {
        const item = document.getElementById(id);
        const kept = item && item.classList.contains("catalog-item") ?
          list.filter(({ uid, before, into }) => {
            const piece = byUid(item, uid);
            const target = byUid(item, before || into);
            if (!piece || !target || piece.contains(target)) {
              return false;
            }
            if (before) {
              target.before(piece);
            } else {
              target.append(piece);
            }
            return true;
          }) :
          [];
        return [id, kept];
      })
      .filter(([, list]) => list.length > 0));
    saveMoves();

    orders = Object.fromEntries(Object.entries(readArrange())
      .map(([id, parents]) => {
        const item = document.getElementById(id);
        const kept = Object.entries(parents).filter(([uid, order]) => {
          const parent = item && item.classList.contains("catalog-item") ?
            byUid(item, uid) : null;
          const now = parent ? kids(parent).map((el) => el.dataset.uid) : [];
          if (now.length !== order.length ||
              !order.every((child) => now.includes(child))) {
            return false;
          }
          originalOf(parent);
          reorder(parent, order);
          return true;
        });
        return [id, Object.fromEntries(kept)];
      })
      .filter(([, kept]) => Object.keys(kept).length > 0));
    save();
    renderPlacements();

    toggle.addEventListener("click", () => setArranging(!arranging));
    editToggle.addEventListener("click", () => {
      if (arranging && builder.classList.contains("is-editing")) {
        setArranging(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (!arranging || !(event.target instanceof Element) ||
          chip.contains(event.target) || event.target.closest(CAT_TAB)) {
        return;
      }
      const section = event.target.closest(".catalog-item > :last-child");
      if (!section) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (moving) {
        const spot = dropAt(event.target, event.clientX, event.clientY,
          moving);
        if (spot) {
          finishMove(spot);
        } else {
          announceStatus("Pick a piece in the same section, outside the " +
            "one you are moving");
        }
        return;
      }
      select(movableFrom(event.target));
    }, true);

    builder.addEventListener("focusin", (event) => {
      const piece = arranging && movableFrom(event.target);
      if (piece) {
        select(piece);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!arranging || !current) {
        return;
      }
      if (event.key === "Escape" && moving) {
        const piece = moving;
        setMoving(null);
        select(piece);
        announceStatus("Move canceled");
      } else if (event.key === "Escape") {
        select(null);
      } else if (event.altKey &&
          ["ArrowUp", "ArrowLeft"].includes(event.key)) {
        event.preventDefault();
        move(-1);
      } else if (event.altKey &&
          ["ArrowDown", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        move(1);
      }
    });

    chip.addEventListener("click", (event) => {
      const option = event.target.closest("[data-add-type]");
      const button = event.target.closest("[data-arrange]");
      if (option && current) {
        const label = option.textContent.trim();
        announceStatus(`Adding ${label}`);
        resumeAfterReload(cards.addPiece(current, option.dataset.addType));
        return;
      }
      if (!button || !current) {
        return;
      }
      switch (button.dataset.arrange) {
        case "new":
          setMenu(menu.hidden);
          break;
        case "earlier":
          move(-1);
          break;
        case "later":
          move(1);
          break;
        case "outer":
          select(movableFrom(current.parentElement));
          break;
        case "copy":
          announceStatus(`Duplicating ${nameOf(current)}`);
          resumeAfterReload(current.dataset.uid);
          cards.changePiece(current, "add");
          break;
        case "remove":
          announceStatus(`Deleting ${nameOf(current)}`);
          resumeAfterReload(current.dataset.uid);
          if (!cards.removeAdded(current)) {
            cards.changePiece(current, "remove");
          }
          break;
        case "moveto":
          setMoving(current);
          break;
        case "reset": {
          const piece = current;
          const item = piece.closest(".catalog-item");
          if (item.id in moves) {
            const { [item.id]: dropped, ...rest } = moves;
            const { [item.id]: gone, ...kept } = orders;
            moves = rest;
            orders = kept;
            saveMoves();
            save();
            resumeAfterReload(piece.dataset.uid);
            reloadKeepingView();
            break;
          }
          resetItem(item);
          select(piece);
          break;
        }
        default:
          select(null);
      }
    });

    window.addEventListener("scroll", placeChip, { passive: true });
    window.addEventListener("resize", placeChip);
    builder.addEventListener("sectionfinder:view", () => select(null));

    let resume = "";
    try {
      resume = window.sessionStorage.getItem(ARRANGE_RESUME_KEY) || "";
      window.sessionStorage.removeItem(ARRANGE_RESUME_KEY);
    } catch (error) {
      resume = "";
    }
    const [resumeId, resumeUid] = /^[\w-]{1,80}\|[\w~]{1,40}$/.test(resume) ?
      resume.split("|") : [];
    if (resumeId) {
      setArranging(true);
      const item = document.getElementById(resumeId);
      const piece = item && item.classList.contains("catalog-item") ?
        byUid(item, resumeUid) : null;
      window.setTimeout(() => select(movableFrom(piece)), 300);
    }

    /**
     * Lists one item's order changes for the build spec.
     * @param {!HTMLElement} item Catalog item.
     * @return {!Array<string>} Indented spec lines.
     */
    const specLines = (item) => [
      ...(moves[item.id] || [])
        .map(({ uid, before, into }) => [byUid(item, uid),
          byUid(item, before || into), Boolean(before)])
        .filter(([piece, target]) => piece && target)
        .map(([piece, target, front]) => `   Move: ${specName(piece)} ` +
          (front ? `in front of ${specName(target)}` :
            `to the end of ${specName(target)}`)),
      ...Object.keys(orders[item.id] || {})
        .map((uid) => byUid(item, uid))
        .filter(Boolean)
        .map((parent) => `   Order (${specName(parent)}): ` +
          kids(parent).map(specName).join(", ")),
    ];

    return {
      specLines,
      exportCss: (item) => placementRules(item, ""),
      /**
       * Moves a piece to a new spot in its own section and saves it, the
       * same way Arrange does (an order for the same parent, a move for a
       * new parent).
       * @param {!HTMLElement} piece Piece to move.
       * @param {!HTMLElement} parent New parent.
       * @param {?HTMLElement} before Sibling to land in front of, or null
       *     for the end.
       * @return {boolean} True when moved.
       */
      movePiece(piece, parent, before) {
        const item = piece.closest(".catalog-item");
        const from = piece.parentElement;
        if (!item || !from || piece === item.lastElementChild ||
            parent.closest(".catalog-item") !== item ||
            piece.contains(parent) || piece.matches(ARRANGE_SKIP) ||
            piece.dataset.uid === undefined ||
            parent.dataset.uid === undefined || before === piece ||
            (before && (before.parentElement !== parent ||
              before.dataset.uid === undefined))) {
          return false;
        }
        originalOf(from);
        originalOf(parent);
        parent.insertBefore(piece, before);
        if (from !== parent) {
          const move = before ?
            { uid: piece.dataset.uid, before: before.dataset.uid } :
            { uid: piece.dataset.uid, into: parent.dataset.uid };
          moves = { ...moves, [item.id]: [...(moves[item.id] || []), move] };
          saveMoves();
          record(from);
        }
        record(parent);
        renderPlacements();
        window.dispatchEvent(new Event("resize"));
        return true;
      },
      /**
       * Wraps a piece in a new Div block where it stands. Saved as an added
       * div plus two moves (div in front of the piece, piece into the
       * div), and the parent's Arrange order swaps the piece for the div.
       * The caller reloads the page to build it.
       * @param {!HTMLElement} piece Piece to wrap.
       * @return {string} The new div's uid, or "" when it can't be wrapped.
       */
      wrapPiece(piece) {
        const item = piece.closest(".catalog-item");
        const parent = piece.parentElement;
        if (!item || !parent || piece === item.lastElementChild ||
            piece.matches(ARRANGE_SKIP) || piece.dataset.uid === undefined ||
            parent.dataset.uid === undefined) {
          return "";
        }
        const added = readAdded();
        const id = 1 + Math.max(0, ...Object.values(added).flat()
          .map((entry) => entry.id));
        const wrap = `n${id}_0`;
        const { uid } = piece.dataset;
        const order = (orders[item.id] || {})[parent.dataset.uid];
        saveAdded({ ...added, [item.id]: [...(added[item.id] || []),
          { id, type: "div", after: item.lastElementChild.dataset.uid,
            into: true }] });
        moves = { ...moves, [item.id]: [...(moves[item.id] || []),
          { uid: wrap, before: uid }, { uid, into: wrap }] };
        saveMoves();
        if (order) {
          orders = { ...orders, [item.id]: { ...orders[item.id],
            [parent.dataset.uid]: order.map((one) =>
              one === uid ? wrap : one) } };
          save();
        }
        return wrap;
      },
    };
  }

  /* ================================
     IMAGES
     ================================ */

  /**
   * Draws a placeholdit-style gray image locally, so the tool never waits
   * on placeholdit.com. Exports keep the placeholdit link (data-ph).
   * @param {string} src Image source.
   * @return {string} A data URL for placeholdit links, otherwise src.
   */
  function localPlaceholder(src) {
    const match = PLACEHOLDER_PATTERN.exec(src || "");
    if (!match) {
      return src;
    }
    const key = `${match[1]}x${match[2]}`;
    if (!placeholderCache.has(key)) {
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 800 / Math.max(match[1], match[2]));
      canvas.width = Math.round(match[1] * scale);
      canvas.height = Math.round(match[2] * scale);
      const context = canvas.getContext("2d");
      context.fillStyle = "#dddddd";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#999999";
      context.font = `${Math.round(Math.min(canvas.width, canvas.height) /
        6)}px Arial, sans-serif`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(key, canvas.width / 2, canvas.height / 2);
      placeholderCache.set(key, canvas.toDataURL("image/png"));
    }
    return placeholderCache.get(key);
  }

  /**
   * Swaps every placeholdit image in the tool for a local drawing.
   * @param {!HTMLElement} root Element to search.
   * @return {void}
   */
  function localizePlaceholders(root) {
    for (const img of root.querySelectorAll("img[src]")) {
      const src = img.getAttribute("src");
      if (PLACEHOLDER_PATTERN.test(src)) {
        img.dataset.ph = src;
        img.setAttribute("src", localPlaceholder(src));
      }
    }
  }

  /**
   * Returns an ImageKit link without its query string.
   * @param {*} value Link to check.
   * @return {string} Clean https ImageKit URL, or "" when not ImageKit.
   */
  function cleanImageUrl(value) {
    try {
      const url = new URL(String(value).trim());
      return url.protocol === "https:" && url.hostname === IMAGE_HOST ?
        `${url.origin}${url.pathname}` :
        "";
    } catch (error) {
      return "";
    }
  }

  /**
   * Accepts a photo path inside the tool's images folder, such as
   * "images/recliner.jpg". Anything else (other folders, "..", other
   * schemes) is rejected.
   * @param {*} value Path to check.
   * @return {string} The path, or "" when it is not allowed.
   */
  function cleanLocalImage(value) {
    const path = String(value).trim().replace(/^\.\//, "");
    return LOCAL_IMAGE_PATTERN.test(path) && !path.includes("..") ? path : "";
  }

  /**
   * Accepts an ImageKit link or a local images folder path.
   * @param {*} value Link or path to check.
   * @return {string} Clean link or path, or "" when not allowed.
   */
  function cleanPhoto(value) {
    return cleanImageUrl(value) || cleanLocalImage(value);
  }

  /**
   * Tells a local images folder path from an ImageKit link.
   * @param {string} url Clean photo link or path.
   * @return {boolean} True for a local path.
   */
  function isLocalImage(url) {
    return url.startsWith("images/");
  }

  /**
   * Builds an ImageKit URL cropped to a size.
   * @param {string} base Clean ImageKit URL.
   * @param {number} width Target width.
   * @param {number} height Target height.
   * @param {boolean=} logo Trim empty edges and fit inside the size.
   * @return {string} URL with transforms.
   */
  function imageKitUrl(base, width, height, logo = false) {
    if (logo) {
      return `${base}?tr=t-true,w-${width},h-${height},c-at_max,q-80,f-auto`;
    }
    return height ?
      `${base}?tr=w-${width},h-${height},fo-auto,q-80,f-auto` :
      `${base}?tr=w-${width},q-80,f-auto`;
  }

  /**
   * Builds a srcset at 50, 75 and 100 percent of the slot size.
   * @param {string} base Clean ImageKit URL.
   * @param {number} width Slot width.
   * @param {number} height Slot height, or 0 to keep the full photo.
   * @param {boolean=} logo Trim empty edges and fit inside the size.
   * @return {string} srcset value.
   */
  function imageKitSrcset(base, width, height, logo = false) {
    return [0.5, 0.75, 1]
      .map((scale) => {
        const w = Math.round(width * scale);
        const h = Math.round(height * scale);
        return `${imageKitUrl(base, w, h, logo)} ${w}w`;
      })
      .join(", ");
  }

  /**
   * Reads saved image choices, keeping only valid records.
   * @return {!Object<string, !Object<string, !Object>>} Records by item id,
   *     then image index.
   */
  function readImages() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(IMAGES_KEY));
      if (!isPlainObject(saved)) {
        return {};
      }
      return Object.fromEntries(Object.entries(saved)
        .filter(([, records]) => isPlainObject(records))
        .map(([id, records]) => [id, Object.fromEntries(
          Object.entries(records).filter(([, record]) =>
            isPlainObject(record) &&
            (record.url === undefined ||
              (cleanPhoto(record.url) === record.url && record.url)) &&
            (record.alt === undefined ||
              (typeof record.alt === "string" && record.alt.length <= 300)) &&
            (record.sizes === undefined ||
              SIZES_PATTERN.test(String(record.sizes))) &&
            (record.pos === undefined ||
              POSITION_PATTERN.test(String(record.pos))) &&
            (record.zoom === undefined ||
              ZOOM_PATTERN.test(String(record.zoom))) &&
            (record.height === undefined ||
              HEIGHT_PATTERN.test(String(record.height))) &&
            (record.ratio === undefined ||
              (RATIO_PATTERN.test(String(record.ratio)) &&
                record.ratio > 0)) &&
            (record.side === undefined ||
              ["start", "end"].includes(record.side)) &&
            (record.depth === undefined ||
              /^[1-9]$/.test(String(record.depth))) &&
            (record.filter === undefined ||
              Object.hasOwn(PHOTO_FILTERS, String(record.filter))) &&
            (record.overlay === undefined ||
              (OVERLAY_PATTERN.test(String(record.overlay)) &&
                record.overlay <= OVERLAY_MAX)) &&
            (record.fp === undefined ||
              (typeof record.fp === "string" && record.fp.length <= 300))))]));
    } catch (error) {
      return {};
    }
  }

  /**
   * Saves image choices.
   * @param {!Object} images Records by item id.
   * @return {void}
   */
  function saveImages(images) {
    try {
      storeItem(IMAGES_KEY, JSON.stringify(images));
    } catch (error) {
      return;
    }
  }

  /**
   * Images tab: click an image, browse ImageKit folders, try photos live.
   * @param {!HTMLElement} builder The builder root.
   * @param {!HTMLElement} panel The Images tab panel.
   * @return {{setPicking: function(boolean): void,
   *     specLines: function(!HTMLElement): !Array<string>,
   *     exportCss: function(!HTMLElement): string}} Handles.
   */
  function initImages(builder, panel, cards) {
    const foldersOf = (library) => (library &&
      Array.isArray(library.folders) ? library.folders : [])
      .filter((folder) => isPlainObject(folder) &&
        typeof folder.path === "string" && Array.isArray(folder.files))
      .map(({ path, files }) => ({
        path,
        files: files
          .filter((file) => isPlainObject(file) &&
            typeof file.name === "string")
          .map(({ name, url }) => ({ name, url: cleanPhoto(url) }))
          .filter(({ url }) => url),
      }))
      .filter(({ files }) => files.length > 0);
    const local = foldersOf(window.SECTION_FINDER_LOCAL_IMAGES);
    const sources = foldersOf(window.SECTION_FINDER_IMAGES);
    const sorted = sources.filter(({ path }) =>
      !/brand|logo/i.test(path) || /\/ci\/logos$/i.test(path));
    const categorized = new Set();
    const categories = IMAGE_CATEGORIES.map(({ group, name, match }) => {
      const matches = sorted.filter(({ path }) => match.test(path));
      matches.forEach((folder) => categorized.add(folder));
      const files = [...new Map(matches.flatMap((folder) => folder.files)
        .map((file) => [file.url, file])).values()];
      return { group, name, path: `${group}: ${name}`, files };
    }).filter(({ files }) => files.length > 0);
    const folders = [
      ...local.map((folder) => ({
        ...folder,
        group: "Your photos",
        name: folder.path.replace(/^\//, ""),
      })),
      ...categories,
      ...sources.filter((folder) => !categorized.has(folder))
        .map((folder) => ({
          ...folder,
          group: "Other folders",
          name: folder.path.replace(/^\//, ""),
        })),
    ];
    const browse = panel.querySelector("[data-image-browse]");
    const picker = builder.querySelector("[data-image-picker]");
    const pickerFolders = picker.querySelector("[data-picker-folders]");
    const pickerGrid = picker.querySelector("[data-picker-grid]");
    const pickerSearch = picker.querySelector("[data-picker-search]");
    const pickerCount = picker.querySelector("[data-picker-count]");
    const pickerSlot = picker.querySelector("[data-picker-slot]");
    let external = null;
    let emptySection = null;
    const noPhoto = panel.querySelector("[data-image-nophoto]");
    const noPhotoAdd = panel.querySelector("[data-image-add-bg]");
    let folderIndex = 0;
    const altField = panel.querySelector("[data-image-alt]");
    const urlField = panel.querySelector("[data-image-url]");
    const current = panel.querySelector("[data-image-current]");
    const currentImg = panel.querySelector("[data-image-current-img]");
    const currentText = panel.querySelector("[data-image-current-text]");
    const position = panel.querySelector("[data-image-position]");
    const posX = position.querySelector('[data-image-pos="x"]');
    const posY = position.querySelector('[data-image-pos="y"]');
    const posZoom = position.querySelector('[data-image-pos="zoom"]');
    const zoomValue = position.querySelector("[data-image-zoom-value]");
    const posHint = position.querySelector("[data-image-pos-hint]");
    const sizing = panel.querySelector("[data-image-height]");
    const heightRange = sizing.querySelector("[data-image-height-range]");
    const heightValue = sizing.querySelector("[data-image-height-value]");
    const heightHint = sizing.querySelector("[data-image-height-hint]");
    const filterSelect = panel.querySelector("[data-image-filter]");
    const shade = panel.querySelector("[data-image-overlay]");
    const shadeRange = shade.querySelector("[data-image-overlay-range]");
    const shadeValue = shade.querySelector("[data-image-overlay-value]");
    const shadeHint = shade.querySelector("[data-image-overlay-hint]");
    const sizeCss = document.createElement("style");
    document.head.append(sizeCss);
    const slots = new Map();
    let images = {};
    let selected = null;
    let picking = false;

    for (const item of builder.querySelectorAll(".catalog-item")) {
      [...item.lastElementChild.querySelectorAll("img")]
        .forEach((img, index) => {
          const key = `${item.id}:${img.dataset.uid}`;
          img.dataset.slot = key;
          slots.set(key, {
            item,
            img,
            index,
            uid: img.dataset.uid,
            width: Number(img.getAttribute("width")) || 1200,
            height: Number(img.getAttribute("height")) || 800,
            src: img.dataset.ph || img.getAttribute("src"),
            alt: img.getAttribute("alt") || "",
            role: img.getAttribute("role"),
          });
        });
    }

    migrateLegacy(LEGACY_IMAGES_KEY, IMAGES_KEY, (saved) => Object.fromEntries(
      Object.entries(saved).map(([id, records]) => {
        const item = document.getElementById(id);
        const order = item ? [...item.lastElementChild.querySelectorAll(
          "img")].map((img) => img.dataset.uid) : [];
        return [id, Object.fromEntries(Object.entries(
          isPlainObject(records) ? records : {})
          .filter(([index]) => order[Number(index)])
          .map(([index, record]) => [order[Number(index)], record]))];
      })));
    images = Object.fromEntries(Object.entries(readImages())
      .map(([id, records]) => [id, Object.fromEntries(Object.entries(records)
        .filter(([uid, record]) => {
          const slot = slots.get(`${id}:${uid}`);
          return Boolean(slot) && (!record.fp || record.fp === slot.src);
        }))])
      .filter(([, records]) => Object.keys(records).length > 0));
    saveImages(images);

    /**
     * Returns the saved record for a slot.
     * @param {!Object} slot Slot entry.
     * @return {!Object} Record, possibly empty.
     */
    const recordOf = ({ item, uid }) =>
      (images[item.id] || {})[uid] || {};

    /**
     * Names the export class that carries a slot's photo position.
     * @param {!Object} slot Slot entry.
     * @return {string} Class name, for example "cat-card__media--pos-6".
     */
    const positionClass = ({ item, img, index }) => {
      const block = item.lastElementChild.classList[0];
      const own = [...img.classList].find((name) =>
        !name.startsWith("is-")) || `${block}__image`;
      return `${own}--pos-${index + 1}`;
    };

    /**
     * Finds the box that sets an image's size: the image itself when it
     * sits in the flow, else its nearest ancestor that is not absolutely
     * positioned (a media wrap, or the section for a background photo).
     * @param {!Object} slot Slot entry.
     * @return {!HTMLElement} Frame element.
     */
    const frameOf = (slot) => {
      if (!slot.frame) {
        const section = slot.item.lastElementChild;
        let frame = slot.img;
        while (frame !== section &&
            window.getComputedStyle(frame).position === "absolute") {
          frame = frame.parentElement;
        }
        slot.frame = frame;
      }
      return slot.frame;
    };

    /**
     * Picks the class that names an element in exported CSS, preferring a
     * BEM element class over shared ones like "wrap".
     * @param {!Element} el Element.
     * @return {string} Class selector, or "" when it has no class.
     */
    const classSelector = (el) => {
      const names = [...el.classList].filter((name) => !name.startsWith("is-"));
      const own = names.find((name) => name.includes("__")) || names[0];
      return own ? `.${own}` : "";
    };

    /**
     * Finds the two-column grid around a frame and which column holds it.
     * Needs the section on screen, since it measures the layout.
     * @param {!Object} slot Slot entry.
     * @return {?{depth: number, side: string}} Levels up from the frame to
     *     the grid and "start" or "end", or null when there is no split.
     */
    const findSplit = (slot) => {
      const section = slot.item.lastElementChild;
      let child = frameOf(slot);
      let depth = 1;
      while (child !== section) {
        const parent = child.parentElement;
        const style = window.getComputedStyle(parent);
        const tracks = style.gridTemplateColumns.split(" ").filter(Boolean);
        if (style.display === "grid" && tracks.length > 1) {
          if (tracks.length > 2 || !classSelector(parent)) {
            return null;
          }
          const box = parent.getBoundingClientRect();
          const own = child.getBoundingClientRect();
          return {
            depth,
            side: own.left - box.left < box.width / 4 ? "start" : "end",
          };
        }
        child = parent;
        depth += 1;
      }
      return null;
    };

    /**
     * Tells how the height control can size a slot: "section" grows the
     * section behind a background photo, "split" widens the image column
     * of a two-column layout and keeps the photo's shape, "" means off
     * (logos, card grids, overlap layouts).
     * @param {!Object} slot Slot entry.
     * @return {string} Mode.
     */
    const sizeMode = (slot) => {
      const section = slot.item.lastElementChild;
      const frame = frameOf(slot);
      if (frame === section) {
        return "section";
      }
      const selector = classSelector(frame);
      const shared = [...slots.values()].some((other) => other !== slot &&
        other.item === slot.item && classSelector(frameOf(other)) === selector);
      if (frame === slot.img || !selector || shared) {
        return "";
      }
      return recordOf(slot).side || findSplit(slot) ? "split" : "";
    };

    /**
     * Builds the CSS for a slot's saved height.
     * @param {!Object} slot Slot entry.
     * @param {string} scope Selector prefix ("" for export, "#id " live).
     * @return {string} CSS text, or "" when the slot has no height.
     */
    const sizeRules = (slot, scope) => {
      const { height, ratio, side, depth } = recordOf(slot);
      const section = slot.item.lastElementChild;
      const frame = frameOf(slot);
      const block = `${scope}.${section.classList[0]}`;
      if (!height) {
        return "";
      }
      if (frame === section) {
        return `${block} {\n  min-height: ${height}rem;\n}`;
      }
      if (!ratio || !side || !depth) {
        return "";
      }
      const grid = Array.from({ length: depth })
        .reduce((el) => el.parentElement, frame);
      const gridSel = grid === section ?
        block :
        `${block} ${classSelector(grid)}`;
      const width = `min(${Number((height * ratio).toFixed(2))}rem, 65%)`;
      const columns = side === "start" ?
        `${width} minmax(0, 1fr)` :
        `minmax(0, 1fr) ${width}`;
      return `@media ${WIDE_QUERY} {\n` +
        `  ${gridSel} {\n    grid-template-columns: ${columns};\n  }\n\n` +
        `  ${block} ${classSelector(frame)} {\n    height: auto;\n` +
        `    min-height: 0;\n    aspect-ratio: ${ratio};\n` +
        "    align-self: center;\n  }\n}";
    };

    /**
     * Finds the box whose ::after darkens a slot's photo.
     * @param {!Object} slot Slot entry.
     * @return {?HTMLElement} Overlay box, or null when the photo has none.
     */
    const overlayOf = ({ item, img }) => {
      const box = img.closest(OVERLAY_FRAMES);
      return box && item.lastElementChild.contains(box) ? box : null;
    };

    /**
     * Builds the CSS for a slot's saved overlay darkness.
     * @param {!Object} slot Slot entry.
     * @param {string} scope Selector prefix ("" for export, "#id " live).
     * @return {string} CSS text, or "" when the slot uses the theme value.
     */
    const overlayRules = (slot, scope) => {
      const { overlay } = recordOf(slot);
      const box = overlayOf(slot);
      if (overlay === undefined || !box || !classSelector(box)) {
        return "";
      }
      const block = `${scope}.${slot.item.lastElementChild.classList[0]}`;
      return `${block} ${classSelector(box)} {\n` +
        `  --overlay-opacity: ${overlay};\n` +
        `  --overlay: rgba(10, 18, 30, ${overlay});\n}`;
    };

    /**
     * Rewrites the live height and overlay rules for every slot.
     * @return {void}
     */
    const renderSizes = () => {
      sizeCss.textContent = [...slots.values()]
        .flatMap((slot) => [sizeRules(slot, `#${slot.item.id} `),
          overlayRules(slot, `#${slot.item.id} `)])
        .filter(Boolean)
        .join("\n\n");
    };

    /**
     * Shows a slot's saved image and alt text on the page.
     * @param {!Object} slot Slot entry.
     * @return {void}
     */
    const show = (slot) => {
      const { img, width, height } = slot;
      const record = recordOf(slot);
      const { url, alt, sizes } = record;
      const moved = positionDeclarations(record);
      const text = alt === undefined ? slot.alt : alt;
      const cropHeight = record.pos || record.zoom > 1 ? 0 : height;

      if (url && isLocalImage(url)) {
        img.src = url;
        img.removeAttribute("srcset");
        img.removeAttribute("sizes");
      } else if (url && img.matches(".brand-slider__logo")) {
        img.src = imageKitUrl(url, width, height, true);
        img.srcset = imageKitSrcset(url, width, height, true);
        img.sizes = sizes || "100vw";
      } else if (url) {
        img.src = imageKitUrl(url, width, cropHeight);
        img.srcset = imageKitSrcset(url, width, cropHeight);
        img.sizes = sizes || "100vw";
      } else {
        img.src = localPlaceholder(slot.src);
        img.removeAttribute("srcset");
        img.removeAttribute("sizes");
      }
      for (const prop of POSITION_PROPS) {
        img.style.removeProperty(prop);
      }
      for (const [prop, value] of moved) {
        img.style.setProperty(prop, value);
      }
      if (moved.length) {
        img.dataset.imagePos = positionClass(slot);
      } else {
        img.removeAttribute("data-image-pos");
        if (!img.getAttribute("style")) {
          img.removeAttribute("style");
        }
      }
      img.alt = text;
      if (text) {
        img.removeAttribute("role");
      } else if (slot.role) {
        img.setAttribute("role", slot.role);
      }
    };

    /**
     * Works out a sizes value from how wide the image renders.
     * @param {!HTMLImageElement} img The slot image.
     * @return {string} sizes value.
     */
    const sizesFor = (img) => {
      const main = builder.querySelector(".builder__main");
      const ratio = img.getBoundingClientRect().width / main.clientWidth;
      const vw = Math.min(100, Math.max(5, Math.round(ratio * 20) * 5));
      return !ratio || vw >= 90 ? "100vw" : `(min-width: 64em) ${vw}vw, 100vw`;
    };

    /**
     * Merges changes into a slot's record, dropping values that match the
     * catalog original, then saves and redraws.
     * @param {!Object} slot Slot entry.
     * @param {?Object} changes New values, or null to reset.
     * @return {void}
     */
    const setRecord = (slot, changes) => {
      const { item, uid } = slot;
      const merged = changes ? { ...recordOf(slot), ...changes } : {};
      const record = Object.fromEntries(Object.entries(merged)
        .filter(([key, value]) => value !== undefined && key !== "fp" &&
          !(key === "alt" && value === slot.alt) &&
          !(key === "pos" && value === CENTER_POSITION) &&
          !(key === "filter" && !value) &&
          !(key === "zoom" && value <= 1)));
      const { [uid]: removed, ...restSlots } = images[item.id] || {};
      const itemRecords = Object.keys(record).length ?
        { ...restSlots, [uid]: { ...record, fp: slot.src } } :
        restSlots;
      const { [item.id]: previous, ...others } = images;

      images = Object.keys(itemRecords).length ?
        { ...others, [item.id]: itemRecords } :
        others;
      saveImages(images);
      show(slot);
      renderSizes();
      refreshPanel();
    };

    /**
     * Lists every clean ImageKit URL in use, except the selected slot's.
     * @return {!Set<string>} URLs in use.
     */
    const usedUrls = () => new Set([...slots.entries()]
      .filter(([key]) => key !== selected)
      .map(([, slot]) => recordOf(slot).url)
      .filter(Boolean));

    /**
     * Draws the folder list in the photo picker.
     * @return {void}
     */
    const renderFolders = () => {
      const searching = pickerSearch.value.trim() !== "";
      pickerFolders.replaceChildren(...folders.flatMap((folder, index) => {
        const { group, name: label, files } = folder;
        const li = document.createElement("li");
        const button = document.createElement("button");
        const name = document.createElement("span");
        const count = document.createElement("span");

        button.className = "picker__folder";
        button.type = "button";
        button.dataset.folder = String(index);
        button.setAttribute("aria-pressed",
          String(!searching && index === folderIndex));
        button.setAttribute("aria-label",
          `${group}: ${label}, ${files.length} photos`);
        name.textContent = label;
        count.className = "picker__folder-count";
        count.textContent = String(files.length);
        button.append(name, count);
        li.append(button);
        if (index > 0 && folders[index - 1].group === group) {
          return [li];
        }
        const heading = document.createElement("li");
        heading.className = "picker__group";
        heading.textContent = group;
        return [heading, li];
      }));
    };

    /**
     * Draws the photos for the chosen folder, or every match when
     * searching.
     * @return {void}
     */
    const renderPicker = () => {
      const query = pickerSearch.value.trim().toLowerCase();
      const slot = slots.get(selected);
      const activeUrl = slot ? recordOf(slot).url : "";
      const used = usedUrls();
      const files = query ?
        folders.flatMap((folder) => folder.files)
          .filter(({ name }) => name.toLowerCase().includes(query)) :
        (folders[folderIndex] || { files: [] }).files;

      pickerCount.textContent = query ?
        `${files.length} photos match "${pickerSearch.value.trim()}"` :
        `${files.length} photos in ` +
          `${(folders[folderIndex] || { path: "" }).path.replace(/^\//, "")}`;
      pickerGrid.replaceChildren(...files.map((file) => {
        const li = document.createElement("li");
        const button = document.createElement("button");
        const thumb = document.createElement("img");
        const name = document.createElement("span");

        button.className = "picker__thumb";
        button.type = "button";
        button.dataset.url = file.url;
        button.setAttribute("aria-pressed", String(file.url === activeUrl));
        if (used.has(file.url)) {
          button.dataset.inUse = "";
        }
        thumb.className = "picker__thumb-img";
        thumb.src = isLocalImage(file.url) ? file.url :
          `${file.url}?tr=w-480,h-360,fo-auto,q-70,f-auto`;
        thumb.alt = "";
        thumb.loading = "lazy";
        thumb.setAttribute("role", "presentation");
        name.className = "picker__thumb-name";
        name.textContent = file.name;
        button.append(thumb, name);
        li.append(button);
        return li;
      }));
      renderFolders();
    };

    /**
     * Opens the photo picker for the selected slot.
     * @return {void}
     */
    const openPicker = () => {
      const slot = slots.get(selected);
      if (!slot) {
        return;
      }
      pickerSlot.textContent = `For ${slot.item.dataset.code} ` +
        `${slot.item.dataset.name}, image ${slot.index + 1} ` +
        `(${slot.width} x ${slot.height}). Click a photo to use it.`;
      renderPicker();
      picker.showModal();
      pickerGrid.scrollTop = 0;
    };

    /**
     * Updates the slot preview, alt field and thumbnails.
     * @return {void}
     */
    function refreshPanel() {
      const slot = slots.get(selected);
      current.hidden = !slot;
      panel.querySelector("[data-image-controls]").hidden = !slot;
      if (slot) {
        const { url } = recordOf(slot);
        const file = url ? safeDecode(url.split("/").pop()) : "";
        currentImg.src = slot.img.src;
        currentText.textContent = `${slot.width} x ${slot.height}` +
          (file ? `, ${file}` : ", placeholder");
        altField.value = slot.img.alt;
        urlField.value = url || "";
        const { pos, zoom } = recordOf(slot);
        const [x, y] = (pos || CENTER_POSITION)
          .split(" ").map((part) => parseInt(part, 10));
        posX.value = String(100 - x);
        posY.value = String(100 - y);
        posZoom.value = String(Math.round((zoom || 1) * 100));
        describePosition();
        describeHeight(slot);
        describeOverlay(slot);
        filterSelect.value = recordOf(slot).filter || "";
      }
      altField.disabled = !slot;
      filterSelect.disabled = !slot;
      position.disabled = !slot;
      shade.disabled = !slot || !overlayOf(slot);
      shadeHint.textContent = !slot ? "Choose an image first." :
        overlayOf(slot) ?
          "Darkens this photo only. Default is 58%." :
          "This photo has no overlay.";
      const mode = slot ? sizeMode(slot) : "";
      sizing.disabled = !mode;
      heightHint.textContent = SIZE_HINTS[slot ? mode : "none"];
      posHint.hidden = true;
      browse.disabled = !slot || folders.length === 0;
    }

    /**
     * Selects a slot, highlights it and opens a matching folder.
     * @param {string} key Slot key.
     * @param {boolean} scroll Whether to scroll the image into view.
     * @return {void}
     */
    const selectSlot = (key, scroll) => {
      noPhoto.hidden = true;
      const previous = slots.get(selected);
      const slot = slots.get(key);

      if (previous) {
        previous.img.classList.remove("is-image-selected");
      }
      selected = slot ? key : null;
      if (slot) {
        slot.img.classList.add("is-image-selected");
        if (HERO_GROUPS.includes(slot.item.dataset.group)) {
          const heroes = folders.findIndex(({ group }) => group === "Heroes");
          if (heroes >= 0) {
            folderIndex = heroes;
          }
        }
        if (scroll) {
          slot.img.scrollIntoView({ block: "center" });
        }
        announceStatus(`Selected ${slot.item.dataset.code} image ` +
          `${slot.index + 1}`);
      }
      refreshPanel();
    };

    /**
     * Applies an ImageKit URL to the selected slot.
     * @param {string} url Clean ImageKit URL.
     * @return {void}
     */
    const useImage = (url) => {
      const slot = slots.get(selected);
      if (!slot) {
        announceStatus("Click an image on the page first");
        return;
      }
      setRecord(slot, { url, sizes: sizesFor(slot.img) });
      announceStatus(`Image ${slot.index + 1} in ${slot.item.dataset.code} ` +
        "updated");
    };

    const empty = panel.querySelector("[data-image-empty]");
    empty.hidden = folders.length > 0;
    if (window.SECTION_FINDER_IMAGES?.shared === true) {
      empty.textContent = "This shared copy has no photo library. " +
        "Paste an image link below.";
    }

    browse.addEventListener("click", openPicker);
    picker.addEventListener("close", () => {
      const back = external ? external.returnTo : browse;
      external = null;
      back.focus();
    });
    pickerSearch.addEventListener("input", renderPicker);
    pickerFolders.addEventListener("click", (event) => {
      const folder = event.target.closest("[data-folder]");
      if (folder) {
        folderIndex = Number(folder.dataset.folder);
        pickerSearch.value = "";
        renderPicker();
        pickerGrid.scrollTop = 0;
      }
    });
    picker.addEventListener("click", (event) => {
      if (event.target.closest("[data-picker-close]") ||
          event.target === picker) {
        picker.close();
      }
    });
    altField.addEventListener("input", () => {
      const slot = slots.get(selected);
      if (slot) {
        setRecord(slot, { alt: altField.value.slice(0, 300) });
      }
    });

    /**
     * Gives each position slider a spoken value, such as "Down 40%".
     * @return {void}
     */
    function describePosition() {
      const moves = [[posY, "Up", "Down"], [posX, "Left", "Right"]];
      for (const [range, low, high] of moves) {
        const shift = (Number(range.value) - 50) * 2;
        range.setAttribute("aria-valuetext", shift === 0 ? "Centered" :
          `${shift < 0 ? low : high} ${Math.abs(shift)}%`);
      }
      zoomValue.textContent = `${posZoom.value}%`;
    }

    /**
     * Tells whether a photo already spills past its frame on one axis, so
     * moving it along that axis shows a change without zooming.
     * @param {!HTMLImageElement} img The slot image.
     * @param {string} axis "x" or "y".
     * @return {boolean} True when there is room to move.
     */
    const canMove = (img, axis) => {
      const { naturalWidth, naturalHeight, clientWidth, clientHeight } = img;
      if (!naturalWidth || !clientWidth) {
        return false;
      }
      const cover = Math.max(clientWidth / naturalWidth,
        clientHeight / naturalHeight);
      const spill = axis === "x" ?
        naturalWidth * cover - clientWidth :
        naturalHeight * cover - clientHeight;
      return spill > 2;
    };

    /**
     * Shows a note when a move cannot change anything because the photo
     * already shows its full height or width and is not zoomed.
     * @param {!Object} slot Slot entry.
     * @param {string} axis "x", "y" or "zoom".
     * @return {!Promise<void>}
     */
    const checkRoom = async (slot, axis) => {
      const { img } = slot;
      if (!img.complete) {
        await new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      }
      if (slot !== slots.get(selected)) {
        return;
      }
      const stuck = axis !== "zoom" && (recordOf(slot).zoom || 1) <= 1 &&
        !canMove(slot.img, axis);
      posHint.hidden = !stuck;
      posHint.textContent = axis === "y" ?
        "This photo already shows its full height, so it cannot move up " +
          "or down. Raise Zoom first to make room." :
        "This photo already shows its full width, so it cannot move left " +
          "or right. Raise Zoom first to make room.";
      if (stuck) {
        announceStatus(posHint.textContent);
      }
    };

    position.addEventListener("input", (event) => {
      const slot = slots.get(selected);
      if (!slot) {
        return;
      }
      setRecord(slot, {
        pos: `${100 - Number(posX.value)}% ${100 - Number(posY.value)}%`,
        zoom: Number(posZoom.value) / 100,
      });
      checkRoom(slot, event.target.dataset.imagePos);
    });
    /**
     * Shows a slot's height on the slider: the saved value, or the frame's
     * current height in rem labeled Auto.
     * @param {!Object} slot Slot entry.
     * @return {void}
     */
    function describeHeight(slot) {
      const { height } = recordOf(slot);
      const rootSize = parseFloat(
        window.getComputedStyle(document.documentElement).fontSize) || 16;
      const natural = Math.round(
        frameOf(slot).getBoundingClientRect().height / rootSize);
      const value = height ||
        Math.min(HEIGHT_MAX, Math.max(HEIGHT_MIN, natural));
      heightRange.value = String(value);
      heightValue.textContent = height ? `${height}rem` : "Auto";
      heightRange.setAttribute("aria-valuetext",
        height ? `${height} rem` : "Auto");
    }

    /**
     * Sets or clears a slot's height. A split image first records its
     * current shape and column, measured before any height applies.
     * @param {!Object} slot Selected slot.
     * @param {(number|undefined)} height Height in rem, or undefined.
     * @return {void}
     */
    const setHeight = (slot, height) => {
      const record = recordOf(slot);
      if (height === undefined) {
        setRecord(slot, { height, ratio: undefined, side: undefined,
          depth: undefined });
        return;
      }
      if (sizeMode(slot) === "split" && !record.side) {
        const split = findSplit(slot);
        const box = frameOf(slot).getBoundingClientRect();
        if (!split || !box.height) {
          return;
        }
        const ratio = Math.min(4, Math.max(0.3, box.width / box.height));
        setRecord(slot, { height, ratio: Number(ratio.toFixed(2)),
          ...split });
        return;
      }
      setRecord(slot, { height });
    };

    /**
     * Shows a slot's overlay darkness: the saved value, or the default
     * labeled Default.
     * @param {!Object} slot Slot entry.
     * @return {void}
     */
    function describeOverlay(slot) {
      const { overlay } = recordOf(slot);
      const theme = parseFloat(window.getComputedStyle(document.documentElement)
        .getPropertyValue("--overlay-opacity"));
      const value = overlay === undefined ? theme || 0 : overlay;
      const percent = `${Math.round(value * 100)}%`;
      shadeRange.value = String(Math.round(value * 100));
      shadeValue.textContent = overlay === undefined ?
        `Default (${percent})` :
        percent;
      shadeRange.setAttribute("aria-valuetext", shadeValue.textContent);
    }

    filterSelect.addEventListener("change", () => {
      const slot = slots.get(selected);
      if (slot) {
        setRecord(slot, { filter: filterSelect.value });
        announceStatus(`Photo filter: ` +
          `${filterSelect.selectedOptions[0].textContent}`);
      }
    });
    shade.addEventListener("input", () => {
      const slot = slots.get(selected);
      if (slot && overlayOf(slot)) {
        setRecord(slot, { overlay: Number(shadeRange.value) / 100 });
      }
    });
    shade.querySelector("[data-image-overlay-reset]").addEventListener(
      "click", () => {
        const slot = slots.get(selected);
        if (slot) {
          setRecord(slot, { overlay: undefined });
          announceStatus("Overlay set to the default");
        }
      });
    sizing.addEventListener("input", () => {
      const slot = slots.get(selected);
      if (slot) {
        setHeight(slot, Number(heightRange.value));
      }
    });
    sizing.querySelector("[data-image-height-reset]").addEventListener(
      "click", () => {
        const slot = slots.get(selected);
        if (slot) {
          setHeight(slot, undefined);
          announceStatus("Image height set to auto");
        }
      });
    position.querySelector("[data-image-pos-reset]").addEventListener(
      "click", () => {
        const slot = slots.get(selected);
        if (slot) {
          setRecord(slot, { pos: CENTER_POSITION, zoom: 1 });
          announceStatus("Photo centered");
        }
      });
    pickerGrid.addEventListener("click", (event) => {
      const thumb = event.target.closest("[data-url]");
      if (thumb && external) {
        const { choose } = external;
        picker.close();
        choose(thumb.dataset.url);
      } else if (thumb) {
        useImage(thumb.dataset.url);
        picker.close();
      }
    });
    panel.querySelector("[data-image-apply]").addEventListener("click", () => {
      const url = cleanPhoto(urlField.value);
      if (url) {
        useImage(url);
      } else {
        announceStatus("Use an ImageKit link or an images folder path");
        urlField.setAttribute("aria-invalid", "true");
      }
    });
    urlField.addEventListener("input", () => {
      urlField.removeAttribute("aria-invalid");
    });
    panel.querySelector("[data-image-reset]").addEventListener("click", () => {
      const slot = slots.get(selected);
      if (slot) {
        setRecord(slot, null);
        announceStatus("Image reset");
      }
    });
    panel.querySelector("[data-image-reset-all]").addEventListener("click",
      ({ currentTarget }) => {
        images = {};
        saveImages(images);
        slots.forEach(show);
        renderSizes();
        refreshPanel();
        flashButton(currentTarget, "Images Reset");
        announceStatus("All images reset to placeholders");
      });

    builder.addEventListener("click", (event) => {
      const section = picking &&
        event.target.closest(".catalog-item > :last-child");
      if (!section || event.target.closest(CAT_TAB)) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const row = event.target.closest("[data-services-item]");
      if (row) {
        const rows = [...section.querySelectorAll("[data-services-item]")];
        const photos = [...section.querySelectorAll("[data-services-image]")];
        const index = rows.indexOf(row);
        rows.forEach((el, i) => el.classList.toggle("is-active", i === index));
        photos.forEach((el, i) =>
          el.classList.toggle("is-active", i === index));
        if (photos[index]?.dataset.slot) {
          selectSlot(photos[index].dataset.slot, false);
        }
        return;
      }
      const pics = [...section.querySelectorAll("img[data-slot]")];
      const area = (img) => {
        const { width, height } = img.getBoundingClientRect();
        return width * height;
      };
      const stack = document.elementsFromPoint(event.clientX, event.clientY)
        .filter((el) => el.matches("img[data-slot]") && section.contains(el));
      const under = stack.length ? stack : pics.filter((img) => {
        const box = img.getBoundingClientRect();
        return event.clientX >= box.left && event.clientX <= box.right &&
          event.clientY >= box.top && event.clientY <= box.bottom;
      });
      const shown = under.filter((img) => img.classList.contains("is-active"));
      let holder = event.target;
      while (holder && holder !== section &&
          holder.querySelectorAll("img[data-slot]").length !== 1) {
        holder = holder.parentElement;
      }
      const own = holder && holder !== section ?
        holder.querySelector("img[data-slot]") : null;
      const hit = (event.target.matches("img[data-slot]") ? event.target :
        null) || own || (shown.length ? shown : under)
        .reduce((best, img) => (!best || area(img) < area(best) ?
          img : best), null) || (pics.length === 1 ? pics[0] : null);
      if (hit) {
        noPhoto.hidden = true;
        selectSlot(hit.dataset.slot, false);
        return;
      }
      const previous = slots.get(selected);
      if (previous) {
        previous.img.classList.remove("is-image-selected");
      }
      selected = null;
      emptySection = section;
      noPhoto.hidden = false;
      noPhotoAdd.hidden = cards.hasAddedBg(section);
      refreshPanel();
      announceStatus("No photo here. You can add a background photo.");
    }, true);

    noPhotoAdd.addEventListener("click", () => {
      if (!emptySection) {
        return;
      }
      const uid = cards.addPiece(emptySection, "bg");
      try {
        window.sessionStorage.setItem(IMAGE_RESUME_KEY,
          `${emptySection.closest(".catalog-item").id}:` +
          uid.replace(/_0$/, "_1"));
      } catch (error) {
        return;
      }
    });

    builder.addEventListener("mouseenter", (event) => {
      if (picking && event.target.closest?.("[data-services-item]")) {
        event.stopPropagation();
      }
    }, true);

    slots.forEach(show);
    renderSizes();
    refreshPanel();
    try {
      const resume = window.sessionStorage.getItem(IMAGE_RESUME_KEY);
      window.sessionStorage.removeItem(IMAGE_RESUME_KEY);
      if (resume && slots.has(resume)) {
        window.requestAnimationFrame(() => selectSlot(resume, true));
      }
    } catch (error) {
      // Storage blocked: nothing to reselect.
    }

    return {
      setPicking(on) {
        picking = on;
        builder.classList.toggle("is-picking-images", on);
      },
      /**
       * Opens the photo picker for something other than an image slot,
       * such as a CSS background.
       * @param {{label: string, returnTo: !HTMLElement,
       *     choose: function(string): void}} request Picker request.
       * @return {boolean} False when there are no photos to pick from.
       */
      pickPhoto(request) {
        if (!folders.length) {
          return false;
        }
        external = request;
        pickerSlot.textContent = `${request.label} Click a photo to use it.`;
        renderPicker();
        picker.showModal();
        pickerGrid.scrollTop = 0;
        return true;
      },
      specLines(item) {
        return [...slots.values()]
          .filter((slot) => slot.item === item)
          .map((slot) => [slot, recordOf(slot)])
          .filter(([, record]) => record.url || record.alt !== undefined ||
            record.height || record.overlay !== undefined ||
            positionDeclarations(record).length)
          .map(([slot, record]) => {
            const { url, alt, pos, zoom, height, ratio, side, overlay,
              filter } = record;
            return `   Image ${slot.index + 1}: ${url || "placeholder"}` +
              (alt === undefined ? "" : ` (alt: "${alt}")`) +
              (pos ? ` (position: ${pos})` : "") +
              (zoom > 1 ? ` (zoom: ${zoom})` : "") +
              (filter ? ` (filter: ${PHOTO_FILTERS[filter]})` : "") +
              (overlay === undefined ? "" : ` (overlay: ${overlay})`) +
              (height ? ` (height: ${height}rem` +
                (side ? `, ratio: ${ratio}, column: ${side}` : "") + ")" :
                "");
          });
      },
      exportCss(item) {
        const block = item.lastElementChild.classList[0];
        const own = [...slots.values()].filter((slot) => slot.item === item);
        return [
          ...own.map((slot) => sizeRules(slot, "")).filter(Boolean),
          ...own.map((slot) => overlayRules(slot, "")).filter(Boolean),
          ...own
            .map((slot) => [slot, positionDeclarations(recordOf(slot))])
            .filter(([, moved]) => moved.length)
            .map(([slot, moved]) => `.${block} .${positionClass(slot)} {\n  ` +
              `${moved.map(([prop, value]) => `${prop}: ${value};`)
                .join("\n  ")}\n}`),
        ].join("\n\n");
      },
    };
  }

  /* ================================
     STYLE
     ================================ */

  /**
   * Tests for a color the Style tab may store.
   * @param {*} value Value to test.
   * @return {boolean} True for a hex code or a swatch value.
   */
  function isStyleColor(value) {
    return typeof value === "string" && (HEX_PATTERN.test(value) ||
      SWATCHES.some(([swatch]) => swatch === value));
  }

  /**
   * Names an element by tag and first class, so a saved record can tell
   * when the markup under its key has changed.
   * @param {!Element} el Element.
   * @return {string} Fingerprint such as "h2.section-head__title".
   */
  function fingerprint(el) {
    return `${el.tagName.toLowerCase()}.${el.classList[0] || ""}`;
  }

  /**
   * Tests one CSS declaration from the All CSS controls.
   * @param {string} prop Property name.
   * @param {*} value Value.
   * @return {boolean} True when safe to write into a stylesheet.
   */
  function isCssPair(prop, value) {
    return CSS_PROP_PATTERN.test(prop) && typeof value === "string" &&
      CSS_VALUE_PATTERN.test(value) && !CSS_BLOCKED.test(value);
  }

  /**
   * Keeps only valid All CSS entries: screen size and state keys, each a
   * map of safe declarations.
   * @param {*} css Saved value.
   * @return {?Object<string, !Object<string, string>>} Clean map, or null
   *     when nothing valid is left.
   */
  function cleanCss(css) {
    if (!isPlainObject(css)) {
      return null;
    }
    const sizes = CSS_BREAKPOINTS.map(({ id }) => id).join("|");
    const states = CSS_STATES.map(({ id }) => id).join("|");
    const keyPattern = new RegExp(`^(${sizes})\\|(${states})$`);
    const entries = Object.entries(css)
      .filter(([key, decls]) => keyPattern.test(key) && isPlainObject(decls))
      .map(([key, decls]) => [key, Object.fromEntries(Object.entries(decls)
        .filter(([prop, value]) => isCssPair(prop, value))
        .slice(0, 80))])
      .filter(([, decls]) => Object.keys(decls).length > 0);
    return entries.length ? Object.fromEntries(entries) : null;
  }

  /**
   * Writes All CSS entries as rules: Desktop first, then Tablet and Mobile
   * inside max-width media queries, each with its state selector.
   * @param {string} selector Selector for the element.
   * @param {(Object|undefined)} css Clean All CSS map.
   * @return {!Array<string>} CSS rules.
   */
  function cssRules(selector, css) {
    if (!css) {
      return [];
    }
    return CSS_BREAKPOINTS.flatMap((size) => CSS_STATES
      .map((state) => [size, state, css[`${size.id}|${state.id}`]]))
      .filter(([, , decls]) => decls && Object.keys(decls).length)
      .map(([size, state, decls]) => {
        const textVars = decls.color ?
          ["--heading-color", "--eyebrow-color", "--ink"]
            .filter((name) => !decls[name])
            .map((name) => `${name}: ${decls.color};`) :
          [];
        const body = [...textVars, ...Object.entries(decls)
          .map(([prop, value]) => `${prop}: ${value};`)];
        const target = `${selector}${state.pseudo}`;
        if (!size.query) {
          return `${target} {\n  ${body.join("\n  ")}\n}`;
        }
        return `@media ${size.query} {\n  ${target} {\n    ` +
          `${body.join("\n    ")}\n  }\n}`;
      });
  }

  /**
   * Describes All CSS entries for the build spec.
   * @param {(Object|undefined)} css Clean All CSS map.
   * @return {!Array<string>} One part per screen size and state, such as
   *     "css (tablet, hover) color: #fff; font-size: 2rem".
   */
  function cssSpec(css) {
    return Object.entries(css || {}).map(([key, decls]) => {
      const [size, state] = key.split("|");
      const when = [size === "desktop" ? "" : size,
        state === "none" ? "" : state].filter(Boolean).join(", ");
      const body = Object.entries(decls)
        .map(([prop, value]) => `${prop}: ${value}`).join("; ");
      return `css${when ? ` (${when})` : ""} ${body}`;
    });
  }

  /**
   * Reads styles that apply to a whole kind of piece, such as every
   * section title.
   * @return {!Object<string, !Object>} Records by kind.
   */
  function readGlobalStyles() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(GLOBAL_STYLE_KEY));
      if (!isPlainObject(saved) || !isPlainObject(saved.titles)) {
        return {};
      }
      const { color, css } = saved.titles;
      const clean = {
        ...(isStyleColor(color) ? { color } : {}),
        ...(cleanCss(css) ? { css: cleanCss(css) } : {}),
      };
      return Object.keys(clean).length ? { titles: clean } : {};
    } catch (error) {
      return {};
    }
  }

  /**
   * Reads saved Style tab records, keeping only valid ones.
   * @return {!Object<string, !Object>} Records by element key.
   */
  function readStyles() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STYLE_KEY));
      if (!isPlainObject(saved)) {
        return {};
      }
      return Object.fromEntries(Object.entries(saved)
        .filter(([key, record]) => /^[\w-]+:[\w~]+$/.test(key) &&
          isPlainObject(record) &&
          ["color", "bg", "bg2"].every((part) =>
            record[part] === undefined || isStyleColor(record[part])) &&
          (record.angle === undefined ||
            STYLE_ANGLES.includes(record.angle)) &&
          (record.hidden === undefined || record.hidden === true) &&
          ["gap", "pad"].every((part) => record[part] === undefined ||
            SPACE_PATTERN.test(String(record[part]))) &&
          (record.cols === undefined || COLUMN_SPLITS.includes(record.cols)) &&
          (record.fp === undefined || (typeof record.fp === "string" &&
            /^[a-z0-9]+\.[\w-]*$/.test(record.fp))))
        .map(([key, { size, css, ...rest }]) => {
          const clean = cleanCss(css);
          return [key, clean ? { ...rest, css: clean } : rest];
        })
        .filter(([, record]) =>
          Object.keys(record).some((part) => part !== "fp")));
    } catch (error) {
      return {};
    }
  }

  /**
   * Saves Style tab records.
   * @param {!Object} styles Records by element key.
   * @return {void}
   */
  function saveStyles(styles) {
    try {
      storeItem(STYLE_KEY, JSON.stringify(styles));
    } catch (error) {
      return;
    }
  }

  /**
   * Returns the relative luminance of any CSS color on the page.
   * @param {string} value CSS color.
   * @return {number} Luminance from 0 (black) to 1 (white).
   */
  function luminance(value) {
    const hex = computedHex(value);
    const [r, g, b] = [1, 3, 5]
      .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  /**
   * Returns the WCAG contrast ratio between two luminance values.
   * @param {number} first Luminance from 0 to 1.
   * @param {number} second Luminance from 0 to 1.
   * @return {number} Ratio from 1 to 21.
   */
  function contrastRatio(first, second) {
    return (Math.max(first, second) + 0.05) /
      (Math.min(first, second) + 0.05);
  }

  /**
   * Points the button variables at the set that suits a background:
   * the Dark sections buttons on a dark background, the Light sections
   * buttons on a light one.
   * @param {boolean} darkText True when the background is light.
   * @return {!Array<string>} Declarations.
   */
  function buttonSwap(darkText) {
    const parts = ["bg", "text", "hover-bg", "hover-text"];
    return darkText ?
      parts.map((part) => `--btn-light-${part}: var(--btn-${part});`) :
      parts.map((part) => `--btn-${part}: var(--btn-light-${part});`);
  }

  /**
   * Builds the CSS declarations for one styled element. A new background
   * also switches the text variables to whichever of light or dark text
   * reads better on it. A text color sets every text variable, so it
   * reaches all titles, eyebrows and paragraphs inside the element.
   * @param {{color: (string|undefined), bg: (string|undefined),
   *     bg2: (string|undefined), angle: (string|undefined),
   *     gap: (string|undefined), pad: (string|undefined)}} record Record.
   * @return {!Array<string>} Declarations.
   */
  function styleDeclarations({ color, bg, bg2, angle, gap, pad }) {
    const lines = [];

    if (gap) {
      lines.push(`gap: ${gap}rem;`);
    }
    if (pad) {
      lines.push(`padding-block: ${pad}rem;`);
    }
    if (bg) {
      const light = bg2 ? (luminance(bg) + luminance(bg2)) / 2 : luminance(bg);
      const darkText = (light + 0.05) / 0.062 > 1.05 / (light + 0.05);
      const scheme = darkText ? "light" : "dark";
      lines.push(
        bg2 ?
          `background: linear-gradient(${angle || "135deg"}, ${bg}, ${bg2});` :
          `background: ${bg};`,
        `--heading-color: var(--heading-on-${scheme});`,
        `--eyebrow-color: var(--eyebrow-on-${scheme});`,
        `--ink: var(--ink-on-${scheme});`,
        `--accent-text: var(--accent-on-${scheme});`,
        ...buttonSwap(darkText),
        `color: var(${darkText ? "--ink" : "--heading-color"});`);
    }
    if (color) {
      lines.push(
        `--heading-color: ${color};`,
        `--eyebrow-color: ${color};`,
        `--ink: ${color};`,
        `color: ${color};`);
    }
    return lines;
  }

  /**
   * Turns a Style record into a CSS rule, plus a desktop-only rule for
   * column widths so layouts still stack on tablets and phones.
   * @param {string} selector Selector for the element.
   * @param {!Object} record Style record.
   * @return {string} CSS text, or "" when the record adds no styles.
   */
  function styleRule(selector, record) {
    const lines = styleDeclarations(record);
    return [
      lines.length ? `${selector} {\n  ${lines.join("\n  ")}\n}` : "",
      record.cols ? `@media ${WIDE_QUERY} {\n  ${selector} {\n    ` +
        `grid-template-columns: ${record.cols};\n  }\n}` : "",
      ...cssRules(selector, record.css),
    ].filter(Boolean).join("\n\n");
  }

  /* ================================
     ALL CSS CONTROLS
     ================================ */

  const cssOptions = (...values) => values.map((value) => [value, value]);
  const isFlexBox = ({ display }) => display.includes("flex");
  const isGridBox = ({ display }) => display.includes("grid");
  const isLayoutBox = (ctx) => isFlexBox(ctx) || isGridBox(ctx);
  const inFlexBox = ({ parentDisplay }) => parentDisplay.includes("flex");
  const inGridBox = ({ parentDisplay }) => parentDisplay.includes("grid");
  const CSS_UNITS = ["px", "rem", "em", "%", "vw", "vh"];
  const CSS_KEYWORDS = ["auto", "none"];
  const CSS_NUMBER = /^-?\d*\.?\d+$/;
  const SHADOW_PRESETS = [
    ["0 0.25rem 0.75rem rgba(0, 0, 0, 0.08)", "Soft"],
    ["0 0.5rem 1.5rem rgba(0, 0, 0, 0.12)", "Medium"],
    ["0 1rem 3rem rgba(0, 0, 0, 0.18)", "Large"],
    ["0 0 0 0.25rem rgba(59, 158, 255, 0.35)", "Glow ring"],
  ];
  const CSS_GROUPS = [
    {
      id: "layout",
      title: "Layout",
      controls: [
        { prop: "display", label: "Display", type: "segmented", options: [
          ["block", "Block"], ["flex", "Flex"], ["grid", "Grid"],
          ["inline-block", "In-block"], ["inline", "Inline"],
          ["none", "None"]] },
        { prop: "grid-template-columns", label: "Columns", type: "presets",
          when: isGridBox, options: [
            ["minmax(0, 1fr)", "1 column"],
            ["repeat(2, minmax(0, 1fr))", "2 columns"],
            ["repeat(3, minmax(0, 1fr))", "3 columns"],
            ["repeat(4, minmax(0, 1fr))", "4 columns"],
            ["repeat(auto-fit, minmax(16rem, 1fr))", "Auto-fit"],
            ["2fr 3fr", "40 / 60"], ["3fr 2fr", "60 / 40"],
            ["auto 1fr", "First fits content"]] },
        { prop: "grid-template-rows", label: "Rows", type: "presets",
          when: isGridBox, options: [["auto", "Auto"],
            ["repeat(2, auto)", "2 rows"], ["1fr auto", "Fill, then fit"]] },
        { prop: "grid-auto-flow", label: "Flow", type: "select",
          when: isGridBox,
          options: cssOptions("row", "column", "dense", "row dense") },
        { prop: "flex-direction", label: "Direction", type: "segmented",
          when: isFlexBox, options: [["row", "Row", "east"],
            ["column", "Column", "south"],
            ["row-reverse", "Row reverse", "west"],
            ["column-reverse", "Column reverse", "north"]] },
        { prop: "flex-wrap", label: "Wrap", type: "select", when: isFlexBox,
          options: cssOptions("nowrap", "wrap", "wrap-reverse") },
        { prop: "gap", label: "Gap", type: "unit", fluid: true,
          when: isLayoutBox },
        { prop: "row-gap", label: "Row gap", type: "unit",
          when: isLayoutBox },
        { prop: "column-gap", label: "Column gap", type: "unit",
          when: isLayoutBox },
        { prop: "justify-content", label: "Justify", type: "select",
          when: isLayoutBox, options: cssOptions("start", "center", "end",
            "space-between", "space-around", "space-evenly", "stretch") },
        { prop: "align-items", label: "Align", type: "select",
          when: isLayoutBox, options: cssOptions("stretch", "start",
            "center", "end", "baseline") },
        { prop: "align-content", label: "Align rows", type: "select",
          when: isLayoutBox, options: cssOptions("start", "center", "end",
            "space-between", "stretch") },
        { prop: "justify-items", label: "Justify items", type: "select",
          when: isGridBox,
          options: cssOptions("stretch", "start", "center", "end") },
      ],
    },
    {
      id: "child",
      title: "Child of grid or flex",
      when: (ctx) => inFlexBox(ctx) || inGridBox(ctx),
      controls: [
        { prop: "grid-column", label: "Grid column", type: "presets",
          when: inGridBox, options: [["span 2", "Span 2"],
            ["span 3", "Span 3"], ["1 / -1", "Full row"]] },
        { prop: "grid-row", label: "Grid row", type: "presets",
          when: inGridBox, options: [["1", "Row 1"], ["2", "Row 2"],
            ["span 2", "Span 2"]] },
        { prop: "flex", label: "Flex", type: "presets", when: inFlexBox,
          options: [["1 1 0%", "Grow"], ["0 0 auto", "Fit content"],
            ["1 1 auto", "Grow from content"]] },
        { prop: "align-self", label: "Align self", type: "select",
          options: cssOptions("auto", "stretch", "start", "center", "end") },
        { prop: "justify-self", label: "Justify self", type: "select",
          when: inGridBox,
          options: cssOptions("auto", "stretch", "start", "center", "end") },
        { prop: "order", label: "Order", type: "presets", options: [
          ["-1", "First"], ["0", "Normal"], ["1", "After"], ["99", "Last"]] },
      ],
    },
    {
      id: "spacing",
      title: "Spacing",
      controls: [
        { type: "box" },
      ],
    },
    {
      id: "size",
      title: "Size",
      controls: [
        { prop: "width", label: "Width", type: "unit" },
        { prop: "height", label: "Height", type: "unit" },
        { prop: "min-width", label: "Min width", type: "unit" },
        { prop: "min-height", label: "Min height", type: "unit" },
        { prop: "max-width", label: "Max width", type: "unit" },
        { prop: "max-height", label: "Max height", type: "unit" },
        { prop: "aspect-ratio", label: "Aspect ratio", type: "presets",
          options: [["1 / 1", "Square"], ["4 / 3", "4 : 3"],
            ["3 / 2", "3 : 2"], ["16 / 9", "16 : 9"], ["4 / 5", "4 : 5"]] },
        { prop: "overflow", label: "Overflow", type: "select",
          options: cssOptions("visible", "hidden", "clip", "auto") },
        { prop: "object-fit", label: "Photo fit", type: "select",
          when: ({ isImage }) => isImage,
          options: cssOptions("cover", "contain", "fill", "none") },
        { prop: "object-position", label: "Photo focus", type: "presets",
          when: ({ isImage }) => isImage, options: [["center", "Center"],
            ["top", "Top"], ["bottom", "Bottom"], ["left", "Left"],
            ["right", "Right"]] },
      ],
    },
    {
      id: "position",
      title: "Position",
      controls: [
        { prop: "position", label: "Position", type: "select",
          options: cssOptions("static", "relative", "absolute", "fixed",
            "sticky") },
        { type: "inset", when: ({ position }) => position !== "static" },
        { prop: "z-index", label: "Z-index", type: "presets", options: [] },
      ],
    },
    {
      id: "typography",
      title: "Typography",
      controls: [
        { prop: "font-size", label: "Size", type: "unit", fluid: true },
        { prop: "font-weight", label: "Weight", type: "select", options: [
          ["300", "300 Light"], ["400", "400 Normal"], ["500", "500 Medium"],
          ["600", "600 Semibold"], ["700", "700 Bold"],
          ["800", "800 Extra bold"], ["900", "900 Black"]] },
        { prop: "color", label: "Color", type: "color" },
        { prop: "text-align", label: "Align", type: "segmented", options: [
          ["left", "Left", "format_align_left"],
          ["center", "Center", "format_align_center"],
          ["right", "Right", "format_align_right"],
          ["justify", "Justify", "format_align_justify"]] },
        { prop: "line-height", label: "Line height", type: "select",
          more: true,
          options: cssOptions("1", "1.1", "1.2", "1.3", "1.5", "1.7", "2") },
        { prop: "letter-spacing", label: "Letter spacing", type: "unit",
          more: true },
        { prop: "text-transform", label: "Case", type: "select", more: true,
          options: cssOptions("none", "uppercase", "lowercase",
            "capitalize") },
        { prop: "text-decoration", label: "Decoration", type: "select",
          more: true,
          options: cssOptions("none", "underline", "line-through") },
        { prop: "font-style", label: "Style", type: "select", more: true,
          options: cssOptions("normal", "italic") },
        { prop: "text-wrap", label: "Wrap", type: "select", more: true,
          options: cssOptions("wrap", "balance", "pretty", "nowrap") },
      ],
    },
    {
      id: "background",
      title: "Background",
      controls: [
      ],
    },
    {
      id: "borders",
      title: "Borders",
      controls: [
        { prop: "border-radius", label: "Radius", type: "unit" },
        { prop: "border-width", label: "Width", type: "unit" },
        { prop: "border-style", label: "Style", type: "select",
          options: cssOptions("none", "solid", "dashed", "dotted",
            "double") },
        { prop: "border-color", label: "Color", type: "color" },
      ],
    },
    {
      id: "effects",
      title: "Effects",
      pickable: true,
      controls: [
        { prop: "box-shadow", label: "Shadow", type: "segmented",
          pick: "Shadow",
          options: [["", "None"], ...SHADOW_PRESETS
            .map(([value, text]) => [value, text.replace(" ring", "")])] },
        { prop: "box-shadow", label: "Custom shadow", type: "shadow",
          pick: "Shadow" },
        { prop: "opacity", label: "Opacity", type: "range", min: 0, max: 1,
          step: 0.05, pick: "Opacity" },
        { type: "hover", label: "Hover", pick: "Hover" },
        { prop: "transform", label: "Transform", type: "transform",
          pick: "Transform" },
        { prop: "transition", label: "Transition", type: "transition",
          pick: "Transition" },
        { prop: "outline", label: "Outline", type: "presets",
          pick: "Outline",
          options: [["2px solid currentColor", "2px solid"],
            ["3px solid var(--primary)", "3px Primary"], ["none", "None"]] },
        { prop: "outline-offset", label: "Outline gap", type: "unit",
          pick: "Outline" },
        { prop: "cursor", label: "Cursor", type: "select", pick: "Cursor",
          options: cssOptions("auto", "default", "pointer", "text") },
      ],
    },
    {
      id: "custom",
      title: "Custom CSS",
      controls: [{ type: "custom" }],
    },
  ];

  /**
   * Lists the CSS properties a control edits.
   * @param {!Object} control Control definition.
   * @return {!Array<string>} Property names.
   */
  function controlProps(control) {
    const sides = ["top", "right", "bottom", "left"];
    if (control.type === "box") {
      return ["margin", "padding"]
        .flatMap((name) => sides.map((side) => `${name}-${side}`));
    }
    if (control.type === "inset") {
      return sides;
    }
    return control.prop ? [control.prop] : [];
  }

  /**
   * Splits a CSS length into a number and unit for the unit controls.
   * @param {string} value Stored value.
   * @return {{number: string, unit: string}} Parts. A value that is not a
   *     plain length keeps its text in number and an empty unit.
   */
  function splitLength(value) {
    const match = /^(-?\d*\.?\d+)(px|rem|em|%|vw|vh)$/.exec(value || "");
    if (match) {
      return { number: match[1], unit: match[2] };
    }
    if (CSS_KEYWORDS.includes(value)) {
      return { number: "", unit: value };
    }
    return { number: value || "", unit: "" };
  }

  /**
   * Reads the largest size from a fluid clamp() made by fluidSize.
   * @param {string} value Stored value.
   * @return {string} Largest size in rem, or "" when not fluid.
   */
  function fluidMax(value) {
    const match = /^clamp\([^,]+,[^,]+,\s*(-?[\d.]+)rem\)$/.exec(value || "");
    return match ? match[1] : "";
  }

  /**
   * Reads the smallest size from a fluid clamp().
   * @param {string} value Stored value.
   * @return {string} Smallest size in rem, or "" when not fluid.
   */
  function fluidMin(value) {
    const match = /^clamp\(\s*(-?[\d.]+)rem,[^,]+,[^,]+\)$/.exec(value || "");
    return match ? match[1] : "";
  }

  /**
   * Builds a clamp() that grows from a phone size at a 360px screen to a
   * desktop size at 1440px, the same range as fluidSize.
   * @param {number} min Phone size in rem.
   * @param {number} max Desktop size in rem.
   * @return {string} A clamp() value.
   */
  function fluidClamp(min, max) {
    const round = (value) => Number(value.toFixed(3));
    const slope = (max - min) / (90 - 22.5);
    return `clamp(${round(min)}rem, ${round(min - slope * 22.5)}rem + ` +
      `${round(slope * 100)}vw, ${round(max)}rem)`;
  }

  /**
   * Splits a brand color value: var(--primary), or a lighter or darker
   * color-mix of it.
   * @param {string} value Stored value.
   * @return {?{base: string, shade: number}} Parts, or null.
   */
  function brandParts(value) {
    const plain = /^var\((--[\w-]+)\)$/.exec(value || "");
    if (plain) {
      return { base: plain[1], shade: 0 };
    }
    const mix = new RegExp("^color-mix\\(in srgb, var\\((--[\\w-]+)\\) " +
      "(\\d+)%, (#ffffff|#000000)\\)$").exec(value || "");
    if (!mix) {
      return null;
    }
    const amount = 100 - Number(mix[2]);
    return { base: mix[1], shade: mix[3] === "#ffffff" ? amount : -amount };
  }

  /**
   * Builds the All CSS controls in the Style tab in the webflow layout:
   * labels that turn blue when set here and orange when inherited, a
   * margin and padding box, preset chips and pickers. Adds the
   * section-finder extras: Fluid or Fixed sizes (clamp or not), brand
   * colors with lighter and darker steps, and ImageKit background photos.
   * @param {!HTMLElement} root Empty container for the controls.
   * @param {{context: function(): ?{el: !Element, ctx: !Object},
   *     read: function(): !Object, write: function(?Object): void,
   *     announce: function(string): void,
   *     pickPhoto: function(!Object): boolean}} api Panel hooks.
   * @return {{refresh: function(): void,
   *     setSize: function(string): void}} Handles.
   */
  function initCssPanel(root, api) {
    const SIZE_ORDER = ["desktop", "tablet", "mobile"];
    const SIZE_NOTES = {
      desktop: "Desktop, base styles",
      tablet: "Tablet, 1024px and below",
      mobile: "Mobile, 575px and below",
    };
    const SHADE_STEP = 10;
    const head = document.createElement("div");
    const badges = document.createElement("div");
    const stateSelect = document.createElement("select");
    const clear = document.createElement("button");
    const SLOT_OF = { child: "layout" };
    const openMore = new Set();
    const picked = new Map();
    const slots = Object.fromEntries([...root.querySelectorAll(
      "[data-piece-slot]")].map((el) => [el.dataset.pieceSlot, el]));
    let size = "desktop";
    let state = "none";
    let seq = 0;
    let fromSection = new Map();

    /**
     * The value a property gets from the section CSS at this size and state.
     * @param {string} prop Property name.
     * @return {string} Value, or "".
     */
    const sectionValue = (prop) =>
      (fromSection.get(prop) || { value: "" }).value;

    /**
     * Creates an element with a class and optional text.
     * @param {string} tag Tag name.
     * @param {string} className Class list.
     * @param {string=} text Text content.
     * @return {!HTMLElement} Element.
     */
    const make = (tag, className, text) => {
      const el = document.createElement(tag);
      el.className = className;
      if (text !== undefined) {
        el.textContent = text;
      }
      return el;
    };

    /**
     * Creates a Material Symbols icon.
     * @param {string} name Icon name.
     * @return {!HTMLElement} Icon.
     */
    const glyph = (name) => {
      const el = make("span", "material-symbols-outlined", name);
      el.setAttribute("aria-hidden", "true");
      return el;
    };

    /**
     * Creates a button.
     * @param {string} className Class list.
     * @param {string} text Visible text.
     * @return {!HTMLButtonElement} Button.
     */
    const button = (className, text) => {
      const el = make("button", className, text);
      el.type = "button";
      return el;
    };

    /**
     * Creates a select with a default choice and options.
     * @param {!Array<!Array<string>>} options [value, label] pairs.
     * @param {string} label Accessible name.
     * @param {string=} empty Label of the empty choice.
     * @return {!HTMLSelectElement} Select.
     */
    const selectOf = (options, label, empty = "Default") => {
      const select = make("select", "css-input");
      select.setAttribute("aria-label", label);
      select.append(...[["", empty], ...options].map(([value, text]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        return option;
      }));
      return select;
    };

    const key = () => `${size}|${state}`;
    const decls = () => api.read()[key()] || {};

    /**
     * Finds the value a property gets from a larger screen size or from
     * the None state, when it is not set here.
     * @param {string} prop Property name.
     * @return {string} Inherited value, or "".
     */
    const inherited = (prop) => {
      const all = api.read();
      const larger = SIZE_ORDER.slice(0, SIZE_ORDER.indexOf(size)).reverse();
      const chain = [
        ...(state === "none" ? [] : [`${size}|none`]),
        ...larger.flatMap((name) => (state === "none" ? [`${name}|none`] :
          [`${name}|${state}`, `${name}|none`])),
      ];
      const found = chain.find((one) => (all[one] || {})[prop]);
      return found ? all[found][prop] : "";
    };

    /**
     * Picks the label marker for a set of properties.
     * @param {!Array<string>} props Property names.
     * @return {string} "is-set", "is-inherited", "is-section" or "".
     */
    const mark = (props) => {
      if (props.some((prop) => decls()[prop])) {
        return "is-set";
      }
      if (props.some((prop) => inherited(prop))) {
        return "is-inherited";
      }
      return props.some((prop) => sectionValue(prop)) ? "is-section" : "";
    };

    /**
     * Writes one property for the current screen size and state.
     * @param {string} prop Property name.
     * @param {string} value New value; empty clears it.
     * @return {boolean} False when the value was rejected.
     */
    const setProp = (prop, value) => {
      const text = String(value || "").trim();
      if (text && !isCssPair(prop, text)) {
        api.announce(`That ${prop} value can't be used`);
        return false;
      }
      const { [prop]: dropped, ...rest } = decls();
      const next = text ? { ...rest, [prop]: text } : rest;
      const { [key()]: old, ...others } = api.read();
      api.write(cleanCss(Object.keys(next).length ?
        { ...others, [key()]: next } : others));
      markAll();
      return true;
    };

    /**
     * Clears several properties at the current size and state in one save,
     * then rebuilds the controls so they show the section value again.
     * @param {!Array<string>} props Property names.
     * @param {string} label Name for the announcement.
     * @return {void}
     */
    const clearProps = (props, label) => {
      const next = Object.fromEntries(Object.entries(decls())
        .filter(([prop]) => !props.includes(prop)));
      const { [key()]: old, ...others } = api.read();
      api.write(cleanCss(Object.keys(next).length ?
        { ...others, [key()]: next } : others));
      build();
      api.announce(`${label} undone`);
    };

    /**
     * Small undo icon that clears what was set here for some properties.
     * Hidden until one of them is set.
     * @param {!Array<string>} props Property names.
     * @param {string} label Control name.
     * @return {!HTMLButtonElement} Button.
     */
    const undoButton = (props, label) => {
      const undo = button("css-undo", "");
      undo.append(glyph("undo"));
      undo.title = `Undo ${label}`;
      undo.setAttribute("aria-label",
        `Undo ${label}: clear the value set here`);
      undo.dataset.cssUndo = props.join(" ");
      undo.hidden = !props.some((prop) => decls()[prop]);
      undo.addEventListener("click", () => clearProps(props, label));
      return undo;
    };

    /**
     * Turns typed spacing into CSS: a bare number becomes rem.
     * @param {string} raw Typed text.
     * @return {string} Value.
     */
    const toLength = (raw) => {
      const text = raw.trim();
      if (!CSS_NUMBER.test(text)) {
        return text;
      }
      return Number(text) === 0 ? "0" : `${text}rem`;
    };

    /**
     * Refreshes every label marker, group dot and the context badges.
     * @return {void}
     */
    function markAll() {
      for (const label of root.querySelectorAll(
        "[data-piece-slot] [data-css-props]")) {
        const props = label.dataset.cssProps.split(" ");
        const found = mark(props);
        const source = props.map((prop) => fromSection.get(prop))
          .find(Boolean);
        label.classList.toggle("is-set", found === "is-set");
        label.classList.toggle("is-inherited", found === "is-inherited");
        label.classList.toggle("is-section", found === "is-section");
        label.title = found === "is-section" && source ?
          `${props.join(", ")}: ${source.value} from section CSS ` +
            `${source.selector} (${source.block})` :
          props.join(", ");
      }
      for (const undo of root.querySelectorAll("[data-css-undo]")) {
        undo.hidden = !undo.dataset.cssUndo.split(" ")
          .some((prop) => decls()[prop]);
      }
      for (const box of root.querySelectorAll("[data-css-side]")) {
        const prop = box.dataset.cssSide;
        const own = Boolean(decls()[prop]);
        const passed = !own && Boolean(inherited(prop));
        box.classList.toggle("is-set", own);
        box.classList.toggle("is-inherited", passed);
        box.classList.toggle("is-section",
          !own && !passed && Boolean(sectionValue(prop)));
      }
      const set = decls();
      const known = CSS_GROUPS.flatMap(({ controls }) =>
        controls.flatMap(controlProps));
      for (const [id, slot] of Object.entries(slots)) {
        const props = CSS_GROUPS
          .filter((group) => (SLOT_OF[group.id] || group.id) === id)
          .flatMap(({ controls }) => controls.flatMap(controlProps));
        slot.closest(".design-group").classList.toggle("has-piece-style",
          id === "custom" ?
            Object.keys(set).some((prop) => !known.includes(prop)) :
            props.some((prop) => set[prop]));
      }
      clear.disabled = Object.keys(set).length === 0;
      const sizeBadge = make("span", "css-badge", SIZE_NOTES[size]);
      sizeBadge.prepend(glyph(CSS_BREAKPOINTS
        .find(({ id }) => id === size).icon));
      badges.replaceChildren(sizeBadge);
      if (state !== "none") {
        const label = CSS_STATES.find(({ id }) => id === state).label;
        const alt = make("span", "css-badge css-badge--alt",
          `Editing ${label} state`);
        alt.prepend(glyph("touch_app"));
        badges.append(alt);
      }
    }

    /**
     * Builds a labeled field row. The label turns blue when a value is
     * set here and orange when one is inherited.
     * @param {string} label Label text.
     * @param {!HTMLElement} control Control element.
     * @param {!Array<string>} props Properties it edits.
     * @return {!HTMLElement} Row.
     */
    const field = (label, control, props) => {
      const wrap = make("div", "css-field");
      const input = control.matches("input, select, textarea") ? control :
        control.querySelector("input, select, textarea");
      const name = make(input ? "label" : "span", "css-field__label", label);
      name.dataset.cssProps = props.join(" ");
      name.title = props.join(", ");
      if (input) {
        input.id = input.id || `css-field-${++seq}`;
        name.htmlFor = input.id;
      }
      wrap.append(name, control, undoButton(props, label));
      return wrap;
    };

    /**
     * Placeholder text: the inherited value, or the live value on Desktop.
     * @param {string} prop Property name.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {string} Placeholder.
     */
    const hintFor = (prop, computed) => inherited(prop) ||
      sectionValue(prop) || (size === "desktop" && state === "none" ?
        computed.getPropertyValue(prop).trim() : "");

    /**
     * Number box plus unit select. With fluid, a Fixed or Fluid switch
     * turns the size into a clamp() that shrinks on small screens.
     * @param {!Object} control Control definition.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {!HTMLElement} Control.
     */
    const unitControl = ({ prop, label, fluid }, computed) => {
      const wrap = make("div", "css-unit");
      const input = make("input", "css-input");
      const unit = selectOf([...CSS_UNITS, ...CSS_KEYWORDS]
        .map((name) => [name, name]), `${label} unit`, "-");
      const value = decls()[prop] || "";
      const max = fluidMax(value);
      const placeholder = hintFor(prop, computed);
      const minInput = make("input", "css-input");
      let isFluid = Boolean(max);
      const parts = max ? { number: max, unit: "rem" } : splitLength(value);
      input.type = "text";
      input.inputMode = "decimal";
      input.value = parts.number;
      input.placeholder = placeholder || "-";
      input.setAttribute("aria-label", label);
      unit.value = parts.unit || (parts.number ? "" : "rem");
      unit.querySelector('option[value=""]').hidden =
        Boolean(!parts.number || parts.unit);
      input.disabled = CSS_KEYWORDS.includes(parts.unit);

      /**
       * Size in rem from the box, or from the placeholder when empty.
       * @return {number} Rem value, or NaN.
       */
      const remValue = () => {
        const raw = input.value.trim() ||
          (/^-?[\d.]+px$/.test(placeholder) ? placeholder : "");
        const number = parseFloat(raw);
        if (!Number.isFinite(number)) {
          return NaN;
        }
        return unit.value === "px" || /px$/.test(raw) ? number / 16 : number;
      };

      const apply = () => {
        const raw = input.value.trim();
        input.disabled = CSS_KEYWORDS.includes(unit.value);
        if (input.disabled) {
          setProp(prop, unit.value);
          return;
        }
        if (isFluid) {
          const rem = remValue();
          if (Number.isFinite(rem) && rem > 0) {
            const rounded = Math.round(rem * 100) / 100;
            const typed = parseFloat(minInput.value);
            const low = Number.isFinite(typed) && typed > 0 && typed < rounded ?
              typed : Math.round(rounded * 80) / 100;
            input.value = String(rounded);
            minInput.value = String(low);
            unit.value = "rem";
            setProp(prop, fluidClamp(low, rounded));
            return;
          }
        }
        if (!raw) {
          setProp(prop, "");
        } else if (CSS_NUMBER.test(raw)) {
          setProp(prop, Number(raw) === 0 ? "0" :
            `${raw}${unit.value || "rem"}`);
        } else {
          setProp(prop, raw);
        }
      };
      input.addEventListener("change", apply);
      input.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
          return;
        }
        const step = event.shiftKey ? 1 : (unit.value === "px" ? 1 : 0.25);
        const now = parseFloat(input.value) || 0;
        event.preventDefault();
        input.value = String(Math.round((now +
          (event.key === "ArrowUp" ? step : -step)) * 100) / 100);
        apply();
      });
      unit.addEventListener("change", apply);
      wrap.append(input, unit);

      if (fluid) {
        const modes = make("div", "css-seg css-unit__mode");
        const range = make("div", "css-unit__range");
        const minLabel = make("label", "css-hint", "Phone size (rem)");
        const note = make("span", "css-hint", "Box above is the desktop size.");
        minInput.type = "text";
        minInput.inputMode = "decimal";
        minInput.id = `css-field-${++seq}`;
        minLabel.htmlFor = minInput.id;
        minInput.value = fluidMin(value);
        range.append(minLabel, minInput, note);
        range.hidden = !isFluid;
        minInput.addEventListener("change", apply);
        minInput.addEventListener("keydown", (event) => {
          if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
            return;
          }
          const now = parseFloat(minInput.value) || 0;
          const step = event.shiftKey ? 1 : 0.125;
          event.preventDefault();
          minInput.value = String(Math.max(0.125, Math.round((now +
            (event.key === "ArrowUp" ? step : -step)) * 1000) / 1000));
          apply();
        });
        modes.style.setProperty("--cols", "2");
        modes.setAttribute("role", "group");
        modes.setAttribute("aria-label", `${label}: fixed or fluid`);
        modes.append(...[["fixed", "Fixed"], ["fluid", "Fluid (clamp)"]]
          .map(([mode, text]) => {
            const choice = button("css-seg__btn", text);
            choice.setAttribute("aria-pressed",
              String((mode === "fluid") === isFluid));
            choice.title = mode === "fluid" ?
              "Grows from the phone size to the desktop size with clamp()" :
              "Same size on every screen";
            choice.addEventListener("click", () => {
              isFluid = mode === "fluid";
              range.hidden = !isFluid;
              for (const other of modes.children) {
                other.setAttribute("aria-pressed",
                  String(other === choice));
              }
              apply();
            });
            return choice;
          }));
        wrap.append(modes, range);
      }
      return wrap;
    };

    /**
     * One side box input for the margin, padding or offset box.
     * @param {string} prop Property name.
     * @param {string} label Accessible name.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {!HTMLInputElement} Input.
     */
    const sideInput = (prop, label, computed) => {
      const input = make("input",
        `css-box__input css-box__input--${prop.split("-").pop()}`);
      input.type = "text";
      input.value = decls()[prop] || "";
      input.placeholder = hintFor(prop, computed) || "0";
      input.title = prop;
      input.dataset.cssSide = prop;
      input.setAttribute("aria-label", label);
      input.addEventListener("change", () => {
        const value = toLength(input.value);
        input.value = setProp(prop, value) ? value : decls()[prop] || "";
      });
      input.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
          return;
        }
        const raw = input.value || input.placeholder;
        const number = parseFloat(raw) || 0;
        const rem = /px$/.test(raw) ? number / 16 : number;
        const step = (event.shiftKey ? 1 : 0.25) *
          (event.key === "ArrowUp" ? 1 : -1);
        const next = Math.round((rem + step) * 100) / 100;
        const value = next === 0 ? "0" : `${next}rem`;
        event.preventDefault();
        if (setProp(prop, value)) {
          input.value = value;
        }
      });
      return input;
    };

    /**
     * Webflow box model: margin outside, padding inside.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {!HTMLElement} Control.
     */
    const boxControl = (computed) => {
      const sides = ["top", "right", "bottom", "left"];
      const outer = make("div", "css-box");
      const inner = make("div", "css-box css-box__inner");
      const wrap = make("div", "css-stack");
      inner.append(make("span", "css-box__tag", "Padding"),
        ...sides.map((side) => sideInput(`padding-${side}`,
          `Padding ${side}`, computed)),
        make("div", "css-box__core"));
      outer.append(make("span", "css-box__tag", "Margin"),
        ...sides.map((side) => sideInput(`margin-${side}`,
          `Margin ${side}`, computed)),
        inner);
      const hint = make("div", "css-box__foot");
      const undos = ["Margin", "Padding"].map((name) => {
        const undo = undoButton(sides.map((side) =>
          `${name.toLowerCase()}-${side}`), name);
        undo.classList.add("css-undo--text");
        undo.append(make("span", "css-undo__text", name));
        return undo;
      });
      hint.append(make("p", "css-hint",
        "Numbers are rem. Type px for pixels, or auto."), ...undos);
      wrap.append(outer, hint);
      return wrap;
    };

    /**
     * Top, right, bottom and left offsets for positioned pieces.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {!HTMLElement} Control.
     */
    const insetControl = (computed) => {
      const box = make("div", "css-box");
      const pad = make("div", "css-box__core css-nudge");
      const inputs = Object.fromEntries(["top", "right", "bottom", "left"]
        .map((side) => [side, sideInput(side, `Offset ${side}`, computed)]));
      const clear = button("css-hint__btn", "All auto");
      for (const [side, input] of Object.entries(inputs)) {
        input.placeholder = inherited(side) || "auto";
      }
      clear.title = "Clear every offset back to auto";
      clear.addEventListener("click", () => {
        for (const [side, input] of Object.entries(inputs)) {
          setProp(side, "");
          input.value = "";
        }
      });

      /**
       * Current offset in rem: the value set here, else inherited, else
       * the live position.
       * @param {string} side "top" or "left".
       * @return {number} Rem value.
       */
      const remOf = (side) => {
        const value = decls()[side] || inherited(side) ||
          computed.getPropertyValue(side).trim();
        const number = parseFloat(value);
        if (!Number.isFinite(number)) {
          return 0;
        }
        return /px$/.test(value) ? number / 16 : number;
      };

      pad.setAttribute("role", "group");
      pad.setAttribute("aria-label",
        "Move this piece. Each click moves 0.25rem, Shift + click 1rem.");
      pad.append(...[
        ["up", "top", -1, "keyboard_arrow_up", "Move up"],
        ["left", "left", -1, "keyboard_arrow_left", "Move left"],
        ["right", "left", 1, "keyboard_arrow_right", "Move right"],
        ["down", "top", 1, "keyboard_arrow_down", "Move down"],
      ].map(([dir, side, sign, icon, text]) => {
        const nudge = button(`css-nudge__btn css-nudge__btn--${dir}`, "");
        nudge.setAttribute("aria-label", text);
        nudge.title = `${text} (Shift: 1rem)`;
        nudge.append(glyph(icon));
        nudge.addEventListener("click", (event) => {
          const step = event.shiftKey ? 1 : 0.25;
          const next = Math.round((remOf(side) + sign * step) * 100) / 100;
          const value = next === 0 ? "0" : `${next}rem`;
          if (setProp(side, value)) {
            inputs[side].value = value;
          }
        });
        return nudge;
      }));
      const wrap = make("div", "css-stack");
      const hint = make("p", "css-hint",
        "Empty means auto. Numbers are rem. Type px, % or auto. ");
      box.append(make("span", "css-box__tag", "Offsets"),
        ...Object.values(inputs), pad);
      hint.append(clear);
      wrap.append(box, hint);
      return wrap;
    };

    /**
     * Text box plus preset chips.
     * @param {!Object} control Control definition.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {!HTMLElement} Control.
     */
    const presetControl = ({ prop, label, options }, computed) => {
      const wrap = make("div", "css-stack");
      const input = make("input", "css-input");
      const chips = make("div", "css-presets");
      const sync = () => {
        for (const chip of chips.children) {
          chip.setAttribute("aria-pressed",
            String(chip.dataset.value === (decls()[prop] || "")));
        }
      };
      input.type = "text";
      input.value = decls()[prop] || "";
      input.placeholder = hintFor(prop, computed) || "Default";
      input.setAttribute("aria-label", label);
      input.spellcheck = false;
      input.addEventListener("change", () => {
        if (!setProp(prop, input.value)) {
          input.value = decls()[prop] || "";
        }
        sync();
      });
      chips.setAttribute("role", "group");
      chips.setAttribute("aria-label", `${label} presets`);
      chips.append(...options.map(([value, text]) => {
        const chip = button("css-preset", text);
        chip.dataset.value = value;
        chip.title = value;
        chip.addEventListener("click", () => {
          const on = chip.getAttribute("aria-pressed") !== "true";
          input.value = on ? value : "";
          setProp(prop, on ? value : "");
          sync();
        });
        return chip;
      }));
      sync();
      wrap.append(input, chips);
      return wrap;
    };

    /**
     * Webflow color field (swatch plus text) with brand colors and
     * lighter or darker steps.
     * @param {!Object} control Control definition.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {!HTMLElement} Control.
     */
    const colorControl = ({ prop, label }, computed) => {
      const wrap = make("div", "css-stack");
      const top = make("div", "css-color");
      const picker = make("input", "css-color__swatch");
      const text = make("input", "css-input");
      const brands = make("div", "css-brands");
      const shadeRow = make("div", "css-shade");
      const shade = make("input", "css-slider");
      const shadeOut = make("output", "css-hint");
      const current = () => decls()[prop] || "";
      const live = hintFor(prop, computed);

      picker.type = "color";
      picker.setAttribute("aria-label", `${label}, custom color`);
      text.type = "text";
      text.spellcheck = false;
      text.setAttribute("aria-label", label);
      text.placeholder = live || "#000000";
      shade.type = "range";
      shade.min = String(-SHADE_MAX);
      shade.max = String(SHADE_MAX);
      shade.step = String(SHADE_STEP);
      shade.setAttribute("aria-label", `${label}: lighter or darker`);

      /**
       * Shows the stored value in every part of the control.
       * @return {void}
       */
      const sync = () => {
        const value = current();
        const parts = brandParts(value);
        const amount = parts ? parts.shade : 0;
        text.value = value;
        picker.value = HEX_PATTERN.test(value) ? value :
          computedHex(value || live || "#000000");
        for (const chip of brands.children) {
          chip.setAttribute("aria-pressed", String(parts ?
            chip.dataset.value === `var(${parts.base})` :
            chip.dataset.value === value));
        }
        shadeRow.hidden = !parts;
        shade.value = String(amount);
        shadeOut.textContent = !amount ? "Same shade" :
          `${Math.abs(amount)}% ${amount > 0 ? "lighter" : "darker"}`;
      };

      brands.setAttribute("role", "group");
      brands.setAttribute("aria-label", `${label}: brand colors`);
      brands.append(...[["", "None"], ...SWATCHES].map(([value, name]) => {
        const chip = button("css-brand", "");
        const dot = make("span", "css-brand__dot");
        dot.setAttribute("aria-hidden", "true");
        if (value) {
          dot.style.background = value;
        } else {
          dot.classList.add("css-brand__dot--none");
        }
        chip.dataset.value = value;
        chip.append(dot, make("span", "css-brand__name", name));
        chip.addEventListener("click", () => {
          setProp(prop, value);
          sync();
        });
        return chip;
      }));
      picker.addEventListener("input", () => {
        setProp(prop, picker.value);
        sync();
      });
      text.addEventListener("change", () => {
        setProp(prop, text.value);
        sync();
      });
      shade.addEventListener("input", () => {
        const parts = brandParts(current());
        if (parts) {
          setProp(prop, shadeCss({ base: parts.base,
            shade: Number(shade.value) }));
          sync();
        }
      });
      shadeRow.append(shade, shadeOut);
      top.append(picker, text);
      wrap.append(top, brands, shadeRow);
      sync();
      return wrap;
    };

    /**
     * Background photo from the ImageKit library.
     * @param {!Object} control Control definition.
     * @return {!HTMLElement} Control.
     */
    const photoControl = ({ prop, label }) => {
      const wrap = make("div", "css-stack");
      const actions = make("div", "css-actions");
      const choose = button("css-btn css-btn--primary", "Choose photo");
      const remove = button("css-btn", "Remove");
      const name = make("p", "css-current");
      const value = decls()[prop] || "";
      const url = (/^url\(([^)]+)\)$/.exec(value) || [])[1] || "";
      choose.prepend(glyph("photo_library"));
      name.textContent = url ?
        safeDecode(url.split("?")[0].split("/").pop()) :
        "No photo. Pick one from your ImageKit folders.";
      remove.disabled = !url;
      choose.addEventListener("click", () => {
        const opened = api.pickPhoto({
          label: `Background photo for this ${label.toLowerCase()}.`,
          returnTo: choose,
          choose: (picked) => {
            const src = isLocalImage(picked) ? picked :
              `${picked}?tr=w-1920,q-80,f-auto`;
            setProp(prop, `url(${src})`);
            if (!decls()["background-size"]) {
              setProp("background-size", "cover");
            }
            if (!decls()["background-position"]) {
              setProp("background-position", "center");
            }
            build();
          },
        });
        if (!opened) {
          api.announce("No photo library is loaded in this copy.");
        }
      });
      remove.addEventListener("click", () => {
        setProp(prop, "");
        build();
      });
      actions.append(choose, remove);
      wrap.append(actions, name);
      return wrap;
    };

    /**
     * Segmented buttons. Clicking the pressed one clears it.
     * @param {!Object} control Control definition.
     * @return {!HTMLElement} Control.
     */
    const segmentedControl = ({ prop, label, options }) => {
      const wrap = make("div", "css-seg");
      const value = decls()[prop] || "";
      const from = inherited(prop);
      const base = from ? "" : sectionValue(prop);
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", label);
      wrap.style.setProperty("--cols",
        String(options.length <= 5 ? options.length : 3));
      wrap.append(...options.map(([option, text, icon]) => {
        const choice = button("css-seg__btn", icon ? "" : text);
        choice.setAttribute("aria-pressed", String(option === value));
        choice.classList.toggle("is-inherited", !value && from === option);
        const fromBase = !value && Boolean(base) && base === option;
        choice.classList.toggle("is-section", fromBase);
        choice.title = fromBase ?
          `${text} (from section CSS)` : text;
        if (icon) {
          choice.append(glyph(icon));
          choice.setAttribute("aria-label", text);
        }
        choice.addEventListener("click", () => {
          const on = choice.getAttribute("aria-pressed") !== "true";
          setProp(prop, on ? option : "");
          if (prop === "display" || prop === "position") {
            build();
            return;
          }
          for (const other of wrap.children) {
            other.setAttribute("aria-pressed",
              String(on && other === choice));
            other.classList.remove("is-inherited", "is-section");
          }
        });
        return choice;
      }));
      return wrap;
    };

    /**
     * Slider with a live number and Clear.
     * @param {!Object} control Control definition.
     * @return {!HTMLElement} Control.
     */
    const rangeControl = ({ prop, label, min, max, step }) => {
      const wrap = make("div", "css-range");
      const input = make("input", "css-slider");
      const out = make("output", "css-hint");
      const reset = button("css-btn", "Clear");
      const value = decls()[prop] || inherited(prop);
      input.type = "range";
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
      input.value = value || String(max);
      input.setAttribute("aria-label", label);
      out.textContent = decls()[prop] || sectionValue(prop) || "Default";
      reset.setAttribute("aria-label", `Clear ${label}`);
      input.addEventListener("input", () => {
        setProp(prop, input.value);
        out.textContent = input.value;
      });
      reset.addEventListener("click", () => {
        setProp(prop, "");
        out.textContent = "Default";
        input.value = String(max);
      });
      wrap.append(input, out, reset);
      return wrap;
    };

    /**
     * Wraps a picker: its fields, current value, Apply and Clear.
     * @param {string} prop Property name.
     * @param {string} label Picker name.
     * @param {!Array<!HTMLElement>} fields Picker fields with data-label.
     * @param {function(?HTMLElement): string} compose Builds the value;
     *     gets the field that changed, or null for Apply.
     * @return {!HTMLElement} Picker.
     */
    const pickerShell = (prop, label, fields, compose) => {
      const set = make("fieldset", "css-picker");
      const legend = make("legend", "css-picker__legend", label);
      const current = make("p", "css-current");
      const actions = make("div", "css-actions");
      const reset = button("css-btn", "Clear");
      const show = () => {
        current.textContent = decls()[prop] || inherited(prop) ||
          (sectionValue(prop) ? `${sectionValue(prop)} (section CSS)` :
            "Not set");
        legend.classList.toggle("is-set", Boolean(decls()[prop]));
      };
      reset.setAttribute("aria-label", `Clear ${label}`);
      reset.addEventListener("click", () => {
        setProp(prop, "");
        show();
      });
      for (const one of fields) {
        one.addEventListener("input", () => {
          setProp(prop, compose(one));
          show();
        });
      }
      show();
      actions.append(reset);
      set.append(legend, ...fields.map((one) => {
        const row = make("div", "css-field");
        const name = make("label", "css-field__label", one.dataset.label);
        one.id = `css-field-${++seq}`;
        name.htmlFor = one.id;
        row.append(name, one);
        return row;
      }), current, actions);
      return set;
    };

    /**
     * Gives a picker field the label for its row.
     * @param {!HTMLElement} one Input or select.
     * @param {string} label Row label.
     * @return {!HTMLElement} The field.
     */
    const labeled = (one, label) => {
      one.dataset.label = label;
      return one;
    };

    /**
     * Number box for a picker.
     * @param {string} value Start value.
     * @param {number} step Step.
     * @return {!HTMLInputElement} Input.
     */
    const numberField = (value, step) => {
      const input = make("input", "css-input");
      input.type = "number";
      input.step = String(step);
      input.value = value;
      return input;
    };

    /**
     * Converts a hex color and opacity into rgba().
     * @param {string} hex Color like #112233.
     * @param {number} alpha Opacity from 0 to 1.
     * @return {string} rgba() text.
     */
    const rgba = (hex, alpha) => {
      const [r, g, b] = [1, 3, 5]
        .map((start) => parseInt(hex.slice(start, start + 2), 16));
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    /**
     * Shadow picker: presets plus offset, blur, spread, color, opacity.
     * @param {!Object} control Control definition.
     * @return {!HTMLElement} Picker.
     */
    const shadowControl = ({ prop, label }) => {
      const preset = labeled(selectOf([...SHADOW_PRESETS,
        ["__custom", "Custom (fields below)"]], "Shadow preset",
      "Choose..."), "Preset");
      const x = labeled(numberField("0", 0.125), "Right (rem)");
      const y = labeled(numberField("0.5", 0.125), "Down (rem)");
      const blur = labeled(numberField("1.5", 0.125), "Blur (rem)");
      const spread = labeled(numberField("0", 0.125), "Spread (rem)");
      const color = labeled(make("input", "css-color__swatch"), "Color");
      const alpha = labeled(make("input", "css-slider"), "Opacity");
      const inset = labeled(selectOf([["inset", "Inside"]], "Shadow side",
        "Outside"), "Side");
      color.type = "color";
      color.value = "#000000";
      alpha.type = "range";
      alpha.min = "0";
      alpha.max = "1";
      alpha.step = "0.05";
      alpha.value = "0.15";
      preset.value = SHADOW_PRESETS.some(([value]) =>
        value === decls()[prop]) ? decls()[prop] : "";
      return pickerShell(prop, label,
        [preset, x, y, blur, spread, color, alpha, inset], (changed) => {
          const usePreset = preset.value !== "__custom" &&
            (changed === preset || (changed === null && preset.value));
          if (usePreset) {
            return preset.value;
          }
          preset.value = "__custom";
          const parts = [x, y, blur, spread]
            .map((one) => `${Number(one.value) || 0}rem`);
          return `${inset.value ? "inset " : ""}${parts.join(" ")} ` +
            rgba(color.value, alpha.value);
        });
    };

    /**
     * Gradient picker: type, direction and two colors, brand or custom.
     * @param {!Object} control Control definition.
     * @return {!HTMLElement} Picker.
     */
    const gradientControl = ({ prop, label }) => {
      const colors = [...SWATCHES, ["__custom", "Custom color"]];
      const kind = labeled(selectOf([["radial", "Radial"]],
        "Gradient type", "Linear"), "Type");
      const angle = labeled(selectOf([["90deg", "Left to right"],
        ["180deg", "Top to bottom"], ["45deg", "Diagonal up"],
        ["135deg", "Diagonal down"]], "Gradient direction", "Diagonal"),
      "Direction");
      const first = labeled(selectOf(colors, "First color", "Primary"),
        "First color");
      const firstHex = labeled(make("input", "css-color__swatch"),
        "First custom");
      const second = labeled(selectOf(colors, "Second color", "Secondary"),
        "Second color");
      const secondHex = labeled(make("input", "css-color__swatch"),
        "Second custom");
      for (const one of [firstHex, secondHex]) {
        one.type = "color";
        one.value = "#ffffff";
      }
      const pick = (select, hex, fallback) => (select.value === "__custom" ?
        hex.value : select.value || fallback);
      return pickerShell(prop, label,
        [kind, angle, first, firstHex, second, secondHex], () => {
          const a = pick(first, firstHex, "var(--primary)");
          const b = pick(second, secondHex, "var(--secondary)");
          return kind.value === "radial" ?
            `radial-gradient(circle, ${a}, ${b})` :
            `linear-gradient(${angle.value || "135deg"}, ${a}, ${b})`;
        });
    };

    /**
     * Transform picker: move, scale and rotate.
     * @param {!Object} control Control definition.
     * @return {!HTMLElement} Picker.
     */
    const transformControl = ({ prop, label }) => {
      const value = decls()[prop] || "";
      const read = (pattern, fallback) =>
        (pattern.exec(value) || [])[1] || fallback;
      const x = labeled(numberField(read(/translate\((-?[\d.]+)rem/, "0"),
        0.125), "Right (rem)");
      const y = labeled(numberField(read(/translate\([^,]+,\s*(-?[\d.]+)rem/,
        "0"), 0.125), "Down (rem)");
      const scale = labeled(numberField(read(/scale\(([\d.]+)\)/, "1"),
        0.05), "Scale");
      const rotate = labeled(numberField(read(/rotate\((-?[\d.]+)deg/, "0"),
        1), "Rotate (deg)");
      return pickerShell(prop, label, [x, y, scale, rotate], () => [
        Number(x.value) || Number(y.value) ?
          `translate(${Number(x.value) || 0}rem, ${Number(y.value) || 0}rem)` :
          "",
        Number(scale.value) && Number(scale.value) !== 1 ?
          `scale(${Number(scale.value)})` : "",
        Number(rotate.value) ? `rotate(${Number(rotate.value)}deg)` : "",
      ].filter(Boolean).join(" "));
    };

    /**
     * Transition picker: property, duration and easing.
     * @param {!Object} control Control definition.
     * @return {!HTMLElement} Picker.
     */
    const transitionControl = ({ prop, label }) => {
      const [what, time, ease] = (decls()[prop] || "").split(/\s+/);
      const property = labeled(selectOf(cssOptions("color",
        "background-color", "transform", "opacity", "box-shadow",
        "border-color"), "What changes", "all"), "What changes");
      const duration = labeled(selectOf(cssOptions("0.15s", "0.2s", "0.5s",
        "0.8s", "1s"), "How long", "0.3s"), "How long");
      const easing = labeled(selectOf(cssOptions("ease-in", "ease-out",
        "ease-in-out", "linear"), "Easing", "ease"), "Easing");
      property.value = what && what !== "all" ? what : "";
      duration.value = time && time !== "0.3s" ? time : "";
      easing.value = ease && ease !== "ease" ? ease : "";
      return pickerShell(prop, label, [property, duration, easing], () =>
        `${property.value || "all"} ${duration.value || "0.3s"} ` +
        `${easing.value || "ease"}`);
    };

    /**
     * One-click hover effects: writes the hover look into the Hover state
     * and a smooth transition into the normal state, for this screen size.
     * @return {!HTMLElement} Control.
     */
    const hoverControl = () => {
      const EASE = "transform 0.3s ease, box-shadow 0.3s ease";
      const EFFECTS = {
        lift: { transform: "translateY(-0.25rem)" },
        grow: { transform: "scale(1.03)" },
        shadow: { "box-shadow": "0 1rem 2rem rgba(0, 0, 0, 0.15)" },
      };
      const ours = Object.values(EFFECTS)
        .flatMap((decl) => Object.entries(decl));
      const hoverKey = `${size}|hover`;
      const baseKey = `${size}|none`;
      const now = api.read()[hoverKey] || {};
      const current = Object.keys(EFFECTS).find((name) =>
        Object.entries(EFFECTS[name]).every(([prop, value]) =>
          now[prop] === value)) || "";
      const wrap = make("div", "css-seg");
      wrap.style.setProperty("--cols", "4");
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", "Hover effect");
      wrap.append(...[["", "None"], ["lift", "Lift"], ["grow", "Grow"],
        ["shadow", "Shadow"]].map(([name, text]) => {
        const choice = button("css-seg__btn", text);
        choice.setAttribute("aria-pressed", String(name === current));
        choice.title = name ? `${text} when the mouse is over it` :
          "No hover effect";
        choice.addEventListener("click", () => {
          const all = api.read();
          const hover = Object.fromEntries(Object.entries(all[hoverKey] || {})
            .filter(([prop, value]) => !ours.some(([p, v]) =>
              p === prop && v === value)));
          const base = Object.fromEntries(Object.entries(all[baseKey] || {})
            .filter(([prop, value]) => !(prop === "transition" &&
              value === EASE)));
          api.write(cleanCss({
            ...all,
            [baseKey]: name ? { ...base, transition: EASE } : base,
            [hoverKey]: name ? { ...hover, ...EFFECTS[name] } : hover,
          }));
          build();
          api.announce(name ? `${text} on hover` : "Hover effect removed");
        });
        return choice;
      }));
      return wrap;
    };

    /**
     * Free CSS for anything the controls do not cover.
     * @return {!HTMLElement} Control.
     */
    const customControl = () => {
      const wrap = make("div", "css-stack");
      const label = make("label", "css-field__label",
        "Every style for this size and state, one per line");
      const area = make("textarea", "css-code");
      area.id = `css-field-${++seq}`;
      label.htmlFor = area.id;
      area.rows = 6;
      area.spellcheck = false;
      area.placeholder = "backdrop-filter: blur(8px);\n" +
        "scroll-margin-top: 6rem;";
      area.value = Object.entries(decls())
        .map(([prop, value]) => `${prop}: ${value};`).join("\n");
      area.addEventListener("change", () => {
        const lines = area.value.split(/[;\n]/).map((line) => line.trim())
          .filter(Boolean);
        const pairs = lines.map((line) => {
          const at = line.indexOf(":");
          return at > 0 ?
            [line.slice(0, at).trim().toLowerCase(),
              line.slice(at + 1).trim()] :
            ["", ""];
        });
        const good = pairs.filter(([prop, value]) => isCssPair(prop, value));
        const { [key()]: old, ...others } = api.read();
        api.write(cleanCss(good.length ?
          { ...others, [key()]: Object.fromEntries(good) } : others));
        if (good.length < lines.length) {
          api.announce(`${lines.length - good.length} line(s) skipped. ` +
            "Use the form property: value.");
        }
        build();
      });
      wrap.append(label, area);
      return wrap;
    };

    /**
     * Builds one control.
     * @param {!Object} control Control definition.
     * @param {!CSSStyleDeclaration} computed Computed style of the piece.
     * @return {!HTMLElement} Control row.
     */
    const controlFor = (control, computed) => {
      const props = controlProps(control);
      switch (control.type) {
        case "unit":
          return field(control.label, unitControl(control, computed), props);
        case "select": {
          const from = inherited(control.prop);
          const live = hintFor(control.prop, computed);
          const base = sectionValue(control.prop);
          const select = selectOf(control.options, control.label,
            from ? `${from} (inherited)` :
              base ? `${base} (section CSS)` :
                live ? `Default (${live})` : "Default");
          select.value = decls()[control.prop] || "";
          select.addEventListener("change", () => {
            setProp(control.prop, select.value);
            if (control.prop === "position") {
              build();
            }
          });
          return field(control.label, select, props);
        }
        case "segmented":
          return field(control.label, segmentedControl(control), props);
        case "presets":
          return field(control.label, presetControl(control, computed),
            props);
        case "color":
          return field(control.label, colorControl(control, computed), props);
        case "range":
          return field(control.label, rangeControl(control), props);
        case "photo":
          return field(control.label, photoControl(control), props);
        case "box":
          return boxControl(computed);
        case "inset":
          return insetControl(computed);
        case "shadow":
          return shadowControl(control);
        case "gradient":
          return gradientControl(control);
        case "transform":
          return transformControl(control);
        case "transition":
          return transitionControl(control);
        case "custom":
          return customControl();
        case "hover":
          return field(control.label, hoverControl(), ["transition"]);
        default:
          return make("p", "css-hint", "");
      }
    };

    /**
     * A dropdown of a group's options (such as each effect) that shows
     * only the controls for the chosen one. Options already set get a dot.
     * @param {!Object} group Group definition with pickable.
     * @param {!Array<!Object>} shown Controls that apply to this piece.
     * @param {!CSSStyleDeclaration} computed Computed style.
     * @return {!Array<!HTMLElement>} Dropdown row, then the controls.
     */
    function pickerFor(group, shown, computed) {
      const names = [...new Set(shown.map(({ pick }) => pick))];
      const isSet = (name) => {
        const props = shown.filter(({ pick }) => pick === name)
          .flatMap((control) => (control.type === "hover" ?
            ["transition"] : controlProps(control)));
        return props.some((prop) => decls()[prop]);
      };
      const chosen = names.includes(picked.get(group.id)) ?
        picked.get(group.id) : names.find(isSet) || names[0];
      const select = make("select", "css-input css-pick");
      select.setAttribute("aria-label", `Choose ${group.title.toLowerCase()}`);
      select.append(...names.map((name) => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = isSet(name) ? `${name}  ●` : name;
        return option;
      }));
      select.value = chosen;
      select.addEventListener("change", () => {
        picked.set(group.id, select.value);
        build();
        const next = slots[group.id] &&
          slots[group.id].querySelector(".css-pick");
        if (next) {
          next.focus();
        }
      });
      const row = field(group.title === "Effects" ? "Effect" : group.title,
        select, []);
      return [row, ...shown.filter(({ pick }) => pick === chosen)
        .map((control) => controlFor(control, computed))];
    }

    /**
     * Rebuilds every group for the selected piece, size and state.
     * @return {void}
     */
    function build() {
      const target = api.context();
      for (const el of root.querySelectorAll("[data-piece-only]")) {
        el.hidden = !target;
      }
      for (const el of root.querySelectorAll("[data-piece-empty]")) {
        el.hidden = Boolean(target);
      }
      for (const slot of Object.values(slots)) {
        slot.replaceChildren();
      }
      fromSection = target ? sectionCssFor(target.el, size, state) : new Map();
      if (!target) {
        markAll();
        return;
      }
      const computed = getComputedStyle(target.el);
      for (const group of CSS_GROUPS) {
        const slot = slots[SLOT_OF[group.id] || group.id];
        if (!slot || (group.when && !group.when(target.ctx))) {
          continue;
        }
        if (SLOT_OF[group.id]) {
          slot.append(make("p", "design-topic__label", group.title));
        }
        const shown = group.controls
          .filter((control) => !control.when || control.when(target.ctx));
        if (group.pickable) {
          slot.append(...pickerFor(group, shown, computed));
          continue;
        }
        slot.append(...shown.filter(({ more }) => !more)
          .map((control) => controlFor(control, computed)));
        const extra = shown.filter(({ more }) => more);
        if (extra.length) {
          const fold = make("details", "css-more");
          const summary = make("summary", "css-more__summary",
            `More ${group.title.toLowerCase()} options`);
          const body = make("div", "css-more__body");
          fold.open = openMore.has(group.id);
          fold.addEventListener("toggle", () => {
            if (fold.open) {
              openMore.add(group.id);
            } else {
              openMore.delete(group.id);
            }
          });
          body.append(...extra.map((control) => controlFor(control,
            computed)));
          fold.append(summary, body);
          slot.append(fold);
        }
      }
      markAll();
    }

    head.className = "css-head";
    badges.className = "css-head__badges";
    stateSelect.className = "css-input";
    stateSelect.id = "css-state";
    stateSelect.append(...CSS_STATES.map(({ id, label }) => {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = label;
      return option;
    }));
    stateSelect.addEventListener("change", () => {
      state = stateSelect.value;
      build();
    });
    const stateRow = make("div", "css-field");
    const stateLabel = make("label", "css-field__label", "State");
    stateLabel.htmlFor = stateSelect.id;
    stateRow.append(stateLabel, stateSelect);
    clear.className = "css-btn";
    clear.type = "button";
    clear.textContent = "Clear this size and state";
    clear.addEventListener("click", () => {
      const { [key()]: old, ...others } = api.read();
      api.write(cleanCss(others));
      build();
      api.announce("Styles cleared");
    });
    head.append(stateRow);
    root.querySelector("[data-css-head]").append(head);
    build();

    return {
      refresh: build,
      setSize(next) {
        if (next !== size && SIZE_ORDER.includes(next)) {
          size = next;
          build();
        }
      },
    };
  }

  /* ================================
     SECTION CSS LOOKUP
     ================================ */

  let sectionBlocks = null;

  /**
   * Parses the export CSS (base and every section block) once, keeping
   * each block's banner name. Built from export data, so tool chrome
   * rules are never included.
   * @return {!Array<{name: string, rules: !Array<!CSSRule>}>} Blocks.
   */
  function readSectionBlocks() {
    const data = window.SECTION_FINDER_EXPORT;
    if (sectionBlocks || !data) {
      return sectionBlocks || [];
    }
    const parts = data.base.split(CSS_BANNER).slice(1);
    const base = parts
      .filter((part, index) => index % 2 === 0)
      .map((name, index) => ({ name: name.trim(),
        css: parts[index * 2 + 1] || "" }));
    sectionBlocks = [...base, ...Object.entries(data.blocks)
      .map(([name, { css }]) => ({ name, css }))]
      .map(({ name, css }) => {
        const sheet = new CSSStyleSheet();
        try {
          sheet.replaceSync(css);
        } catch (error) {
          return null;
        }
        return { name, rules: [...sheet.cssRules] };
      })
      .filter(Boolean);
    return sectionBlocks;
  }

  /**
   * Rough selector specificity, enough to order section rules.
   * @param {string} selector One selector.
   * @return {number} Weight: ids, then classes, then types.
   */
  function selectorWeight(selector) {
    const ids = (selector.match(/#[\w-]+/g) || []).length;
    const classes = (selector.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+/g) ||
      []).length;
    const types = (selector.match(/(?:^|[\s>+~(])[a-z][\w-]*/gi) ||
      []).length;
    return ids * 10000 + classes * 100 + types;
  }

  /**
   * Whether a media query applies at a preview width. Only min-width and
   * max-width count; any other feature (reduced motion, hover) is off.
   * @param {string} text Media text.
   * @param {number} width Width in px.
   * @return {boolean} True when it applies.
   */
  function mediaApplies(text, width) {
    const rest = text
      .replace(/\((?:min|max)-width:\s*[\d.]+(?:em|rem|px)\)/g, "")
      .replace(/\b(?:and|screen|all|only)\b|\s/g, "");
    if (rest) {
      return false;
    }
    return [...text.matchAll(/\((min|max)-width:\s*([\d.]+)(em|rem|px)\)/g)]
      .every(([, kind, amount, unit]) => {
        const px = Number(amount) * (unit === "px" ? 1 : 16);
        return kind === "min" ? width >= px : width <= px;
      });
  }

  /**
   * Finds the value each property gets from the section CSS for a piece,
   * at a screen size and state, following specificity and source order.
   * Pseudo-elements and other states are skipped.
   * @param {!Element} el Selected piece.
   * @param {string} size "desktop", "tablet" or "mobile".
   * @param {string} state "none", "hover", "focus" or "active".
   * @return {!Map<string, {value: string, selector: string,
   *     block: string}>} By property name.
   */
  function sectionCssFor(el, size, state) {
    const width = { desktop: 1280, tablet: 1024, mobile: 575 }[size] || 1280;
    const pseudo = { hover: ":hover", focus: ":focus-visible",
      active: ":active" }[state] || "";
    const found = [];
    let order = 0;

    /**
     * Collects matching style rules, walking into media blocks.
     * @param {!CSSRule} rule Parsed rule.
     * @param {string} block Block name.
     * @return {void}
     */
    const walk = (rule, block) => {
      if (rule instanceof CSSMediaRule) {
        if (mediaApplies(rule.media.mediaText, width)) {
          [...rule.cssRules].forEach((child) => walk(child, block));
        }
        return;
      }
      if (!(rule instanceof CSSStyleRule)) {
        return;
      }
      order += 1;
      rule.selectorText.split(/,(?![^(]*\))/)
        .map((part) => part.trim())
        .filter((part) => !part.startsWith("*") && !part.includes("::"))
        .forEach((part) => {
          const states = part.match(CSS_STATE_PSEUDO) || [];
          if (states.some((one) => one !== pseudo)) {
            return;
          }
          const bare = part.replace(CSS_STATE_PSEUDO, "").trim();
          try {
            if (bare && el.matches(bare)) {
              found.push({ rule, block, selector: part, order,
                weight: selectorWeight(part) });
            }
          } catch (error) {
            return;
          }
        });
    };

    readSectionBlocks().forEach(({ name, rules }) =>
      rules.forEach((rule) => walk(rule, name)));
    found.sort((a, b) => a.weight - b.weight || a.order - b.order);
    const values = new Map();
    for (const { rule, block, selector } of found) {
      for (const prop of [...rule.style, ...CSS_SHORTHANDS]) {
        const value = rule.style.getPropertyValue(prop).trim();
        if (value) {
          values.set(prop, { value, selector, block });
        }
      }
    }
    return values;
  }

  /**
   * Style tab: click any text or area in a section and color just that
   * piece, or give it a solid or gradient background.
   * @param {!HTMLElement} builder The builder root.
   * @param {!HTMLElement} panel The Style tab panel.
   * @return {{setPicking: function(boolean): void,
   *     specLines: function(!HTMLElement): !Array<string>,
   *     exportPlan: function(!Array<!HTMLElement>): {classes: !Map,
   *         css: !Map}}} Handles.
   */
  function initStyle(builder, panel, images = null) {
    const output = document.createElement("style");
    const nodes = new Map();
    const keys = new WeakMap();
    const itemOf = new Map();
    const selectedText = panel.querySelector("[data-style-selected]");
    const textGroup = panel.querySelector("[data-style-text-group]");
    const bgGroup = panel.querySelector("[data-style-bg-group]");
    const boxSelect = panel.querySelector("[data-style-box]");
    const gradient = panel.querySelector("[data-style-gradient]");
    const gradientFields = panel.querySelector("[data-style-gradient-fields]");
    const angleSelect = panel.querySelector("[data-style-angle]");
    const spaceGroup = panel.querySelector("[data-style-space-group]");
    const layoutSelect = panel.querySelector("[data-style-layout]");
    const gapRange = panel.querySelector("[data-style-gap]");
    const gapValue = panel.querySelector("[data-style-gap-value]");
    const colsSelect = panel.querySelector("[data-style-cols]");
    const padRange = panel.querySelector("[data-style-pad]");
    const padValue = panel.querySelector("[data-style-pad-value]");
    const legacyOrder = new Map();
    let records = {};
    let selected = null;
    let boxKey = null;
    let layoutKey = null;
    let picking = false;
    let globals = readGlobalStyles();
    let scopeChoice = "one";
    const scopeBox = panel.querySelector("[data-style-scope]");
    const TITLES_SELECTOR = `.builder__main :is(${SECTION_TITLES})`;

    for (const item of builder.querySelectorAll(".catalog-item")) {
      const section = item.lastElementChild;
      const all = [section, ...section.querySelectorAll("*")]
        .filter((el) => !el.closest("[data-card-tools]"));
      legacyOrder.set(item.id, all.map((el) => el.dataset.uid));
      for (const el of all.filter((node) => node.dataset.uid)) {
        const key = `${item.id}:${el.dataset.uid}`;
        nodes.set(key, el);
        keys.set(el, key);
        itemOf.set(key, item);
      }
    }
    migrateLegacy(LEGACY_STYLE_KEY, STYLE_KEY, (saved) => Object.fromEntries(
      Object.entries(saved)
        .map(([key, record]) => {
          const [id, index] = key.split(":");
          const uid = (legacyOrder.get(id) || [])[Number(index)];
          return [uid ? `${id}:${uid}` : "", record];
        })
        .filter(([key]) => key)));
    records = Object.fromEntries(Object.entries(readStyles())
      .filter(([key, { fp }]) => nodes.has(key) &&
        (!fp || fp === fingerprint(nodes.get(key)))));
    output.dataset.styleOutput = "";
    document.head.append(output);

    /**
     * Writes every record as a CSS rule and tags its element.
     * @return {void}
     */
    const render = () => {
      for (const el of builder.querySelectorAll("[data-style-key]")) {
        if (!records[el.dataset.styleKey]) {
          el.removeAttribute("data-style-key");
        }
      }
      for (const [key, el] of nodes) {
        el.toggleAttribute("data-style-hidden",
          Boolean((records[key] || {}).hidden));
      }
      output.textContent = [
        globals.titles ? styleRule(TITLES_SELECTOR, globals.titles) : "",
        ...Object.entries(records)
          .map(([key, record]) => {
            nodes.get(key).dataset.styleKey = key;
            return styleRule(`[data-style-key="${key}"][data-style-key]`,
              record);
          }),
      ]
        .filter(Boolean)
        .join("\n\n");
      builder.dispatchEvent(new CustomEvent("sectionfinder:restyle"));
    };

    /**
     * Whether a piece is a section title (not a hero or banner title).
     * @param {?string} key Element key.
     * @return {boolean} True for a section title.
     */
    const isSectionTitle = (key) => {
      const el = key && nodes.get(key);
      return Boolean(el && el.matches(SECTION_TITLES) &&
        !HERO_GROUPS.includes(itemOf.get(key).dataset.group) &&
        itemOf.get(key).dataset.group !== "cta");
    };

    /**
     * Whether text color and All CSS changes go to every section title.
     * @return {boolean} True for the All section titles scope.
     */
    const forTitles = () => scopeChoice === "titles" &&
      isSectionTitle(selected);

    /**
     * Saves a change to the style shared by every section title.
     * @param {!Object} changes New values; empty values clear.
     * @return {void}
     */
    const setTitles = (changes) => {
      const merged = { ...(globals.titles || {}), ...changes };
      const clean = Object.fromEntries(Object.entries(merged)
        .filter(([, value]) => value));
      globals = Object.keys(clean).length ? { titles: clean } : {};
      try {
        storeItem(GLOBAL_STYLE_KEY, JSON.stringify(globals));
      } catch (error) {
        return;
      }
      render();
      refreshPanel();
    };

    /**
     * Describes an element for the panel and the build spec.
     * @param {string} key Element key.
     * @return {string} Short description.
     */
    const describe = (key) => {
      const el = nodes.get(key);
      const item = itemOf.get(key);
      if (el === item.lastElementChild) {
        return "Whole section";
      }
      const text = normalizeText(el.textContent);
      return text ?
        `"${text.length > 40 ? `${text.slice(0, 40)}...` : text}"` :
        `${el.tagName.toLowerCase()}.${el.classList[0] || ""}`;
    };

    /**
     * Lists the boxes a background can go on: the clicked element's
     * ancestors that already have a background or border, plus the section.
     * @param {string} key Selected element key.
     * @return {!Array<string>} Box keys, nearest first.
     */
    const boxesFor = (key) => {
      const root = itemOf.get(key).lastElementChild;
      const chain = [];
      for (let el = nodes.get(key); el && el !== root; el = el.parentElement) {
        const css = getComputedStyle(el);
        const filled = !/rgba\(0, 0, 0, 0\)|transparent/
          .test(css.backgroundColor) || css.backgroundImage !== "none" ||
          parseFloat(css.borderTopWidth) > 0;
        if (filled && !el.matches("img, [data-edit]")) {
          chain.push(keys.get(el));
        }
      }
      return [...chain, keys.get(root)];
    };

    /**
     * Lists the layouts around the clicked element: grid or flex boxes
     * that hold two or more items, nearest first.
     * @param {string} key Selected element key.
     * @return {!Array<string>} Layout keys.
     */
    const layoutsFor = (key) => {
      const root = itemOf.get(key).lastElementChild;
      const chain = [];
      for (let el = nodes.get(key); el; el = el.parentElement) {
        const { display } = getComputedStyle(el);
        const kids = [...el.children]
          .filter((kid) => !kid.matches("[data-card-tools]"));
        if (/grid|flex/.test(display) && kids.length > 1 && keys.get(el)) {
          chain.push(keys.get(el));
        }
        if (el === root) {
          break;
        }
      }
      return chain;
    };

    /**
     * Tells whether a layout shows exactly two columns right now.
     * @param {string} key Layout key.
     * @return {boolean} True for a two-column grid.
     */
    const isTwoColumn = (key) => {
      const css = getComputedStyle(nodes.get(key));
      return /grid/.test(css.display) &&
        css.gridTemplateColumns.trim().split(/\s+/).length === 2;
    };

    /**
     * Names a box for the Apply to list.
     * @param {string} key Box key.
     * @return {string} Label.
     */
    const boxLabel = (key) => {
      const el = nodes.get(key);
      if (el === itemOf.get(key).lastElementChild) {
        return "Whole section";
      }
      const name = (el.classList[0] || el.tagName.toLowerCase())
        .split("__").pop().split("--")[0].replace(/-/g, " ");
      return `${name.charAt(0).toUpperCase()}${name.slice(1)} box`;
    };

    /**
     * Stores changes for one element, dropping empty values.
     * @param {string} key Element key.
     * @param {!Object} changes New values; empty strings clear.
     * @return {void}
     */
    const setRecord = (key, changes) => {
      const merged = { ...(records[key] || {}), ...changes };
      const clean = Object.fromEntries(Object.entries(merged)
        .filter(([name, value]) => value && name !== "fp"));
      const { [key]: removed, ...others } = records;

      if (!clean.bg) {
        delete clean.bg2;
        delete clean.angle;
      }
      records = Object.keys(clean).length ?
        { ...others, [key]: { ...clean, fp: fingerprint(nodes.get(key)) } } :
        others;
      saveStyles(records);
      render();
      refreshPanel();
    };

    /**
     * Marks the matching swatch as pressed in one row.
     * @param {string} part "color", "bg" or "bg2".
     * @param {string} value Current value, or "" for none.
     * @return {void}
     */
    const pressSwatch = (part, value) => {
      for (const swatch of panel.querySelectorAll(
        `[data-style-swatches="${part}"] [data-value]`)) {
        swatch.setAttribute("aria-pressed",
          String(swatch.dataset.value === value));
      }
    };

    /**
     * Hides the Accent swatch when "No accent color" is on in Colors.
     * A swatch already in use stays visible so it can be changed.
     * @return {void}
     */
    function syncAccentSwatches() {
      const noAccent = document.documentElement.style
        .getPropertyValue("--accent").trim() === "var(--secondary)";
      for (const swatch of panel.querySelectorAll(
        '[data-value="var(--accent)"]')) {
        swatch.hidden = noAccent &&
          swatch.getAttribute("aria-pressed") !== "true";
      }
    }

    /**
     * Syncs the panel with the selected element and box.
     * @return {void}
     */
    function refreshPanel() {
      const textRecord = forTitles() ?
        globals.titles || {} :
        records[selected] || {};
      const boxRecord = records[boxKey] || {};

      scopeBox.hidden = !isSectionTitle(selected);
      for (const button of scopeBox.querySelectorAll("[data-scope-choice]")) {
        button.setAttribute("aria-pressed",
          String(button.dataset.scopeChoice === scopeChoice));
      }

      textGroup.disabled = !selected;
      bgGroup.disabled = !selected;
      pressSwatch("color", textRecord.color || "");
      pressSwatch("bg", boxRecord.bg || "");
      pressSwatch("bg2", boxRecord.bg2 || "");
      syncAccentSwatches();
      gradient.checked = Boolean(boxRecord.bg2);
      gradientFields.hidden = !boxRecord.bg2;
      angleSelect.value = boxRecord.angle || "135deg";
      if (selected) {
        panel.querySelector('[data-style-custom="color"]').value =
          computedHex(getComputedStyle(nodes.get(selected)).color);
      }
      if (boxKey) {
        const fill = getComputedStyle(nodes.get(boxKey)).backgroundColor;
        panel.querySelector('[data-style-custom="bg"]').value =
          /rgba\(0, 0, 0, 0\)/.test(fill) ? "#ffffff" : computedHex(fill);
      }
      refreshSpacing();
    }

    /**
     * Syncs the Spacing controls with the chosen layout and section.
     * @return {void}
     */
    function refreshSpacing() {
      const rootKey = selected &&
        keys.get(itemOf.get(selected).lastElementChild);
      const layoutRecord = records[layoutKey] || {};
      const rootRecord = records[rootKey] || {};
      const toRem = (px) => Math.round(parseFloat(px) / 16 * 4) / 4;

      spaceGroup.disabled = !selected;
      gapRange.disabled = !layoutKey;
      colsSelect.disabled = !layoutKey ||
        (!layoutRecord.cols && !isTwoColumn(layoutKey));
      if (layoutKey) {
        const css = getComputedStyle(nodes.get(layoutKey));
        gapRange.value = layoutRecord.gap ||
          String(toRem(css.columnGap === "normal" ? 0 : css.columnGap) ||
            toRem(css.rowGap === "normal" ? 0 : css.rowGap));
      }
      gapValue.textContent = layoutRecord.gap ?
        `${layoutRecord.gap}rem` :
        "Default";
      colsSelect.value = layoutRecord.cols || "";
      if (rootKey) {
        padRange.value = rootRecord.pad || String(toRem(
          getComputedStyle(nodes.get(rootKey)).paddingTop));
      }
      padValue.textContent = rootRecord.pad ?
        `${rootRecord.pad}rem` :
        "Default";
    }

    /**
     * Highlights the selected element and its background box.
     * @return {void}
     */
    const highlight = () => {
      for (const el of builder.querySelectorAll(
        ".is-style-selected, .is-style-box")) {
        el.classList.remove("is-style-selected", "is-style-box");
      }
      if (selected) {
        nodes.get(selected).classList.add("is-style-selected");
      }
      if (boxKey && boxKey !== selected) {
        nodes.get(boxKey).classList.add("is-style-box");
      }
    };

    /**
     * Selects an element and lists the boxes behind it.
     * @param {string} key Element key.
     * @return {void}
     */
    const select = (key) => {
      const item = itemOf.get(key);
      const boxes = boxesFor(key);

      const layouts = layoutsFor(key);

      selected = key;
      boxKey = boxes[0];
      layoutKey = layouts[0] || null;
      layoutSelect.replaceChildren(...layouts.map((layout) => {
        const option = document.createElement("option");
        option.value = layout;
        option.textContent = boxLabel(layout).replace(/ box$/, " layout");
        return option;
      }));
      layoutSelect.disabled = layouts.length === 0;
      selectedText.textContent = `${item.dataset.code} ${describe(key)}`;
      boxSelect.replaceChildren(...boxes.map((box) => {
        const option = document.createElement("option");
        option.value = box;
        option.textContent = boxLabel(box);
        return option;
      }));
      boxSelect.value = boxKey;
      boxSelect.closest(".style-panel__field").hidden = boxes.length < 2;
      highlight();
      refreshPanel();
      css.refresh();
      builder.dispatchEvent(new CustomEvent("sectionfinder:select",
        { detail: { el: nodes.get(key), label: selectedText.textContent } }));
      announceStatus(`Selected ${item.dataset.code} ${describe(key)}`);
    };

    const css = initCssPanel(panel, {
      context() {
        const el = selected && nodes.get(selected);
        if (!el) {
          return null;
        }
        const own = getComputedStyle(el);
        const parent = el.parentElement ?
          getComputedStyle(el.parentElement).display : "block";
        return {
          el,
          ctx: {
            display: own.display,
            parentDisplay: parent,
            position: own.position,
            isImage: el.matches("img"),
          },
        };
      },
      read() {
        return (forTitles() ? (globals.titles || {}).css :
          (records[selected] || {}).css) || {};
      },
      write(next) {
        if (forTitles()) {
          setTitles({ css: next || "" });
        } else if (selected) {
          setRecord(selected, { css: next || "" });
        }
      },
      announce: announceStatus,
      pickPhoto: (request) => Boolean(images && images.pickPhoto(request)),
    });

    for (const row of panel.querySelectorAll("[data-style-swatches]")) {
      const { styleSwatches: part } = row.dataset;
      const first = part === "color" ? [["", "Auto"]] :
        part === "bg" ? [["", "None"]] : [];
      row.replaceChildren(...[...first, ...SWATCHES].map(([value, name]) => {
        const button = document.createElement("button");
        const chip = document.createElement("span");
        const label = document.createElement("span");
        button.type = "button";
        button.className = "style-panel__swatch";
        button.dataset.value = value;
        button.setAttribute("aria-pressed", "false");
        chip.className = value ?
          "style-panel__chip" :
          "style-panel__chip style-panel__chip--none";
        chip.setAttribute("aria-hidden", "true");
        if (value) {
          chip.style.background = value;
        }
        label.textContent = name;
        button.append(chip, label);
        return button;
      }));
    }

    panel.addEventListener("click", (event) => {
      const swatch = event.target.closest("[data-style-swatches] [data-value]");
      const reset = event.target.closest("[data-style-reset]");

      const scopeButton = event.target.closest("[data-scope-choice]");
      if (scopeButton) {
        scopeChoice = scopeButton.dataset.scopeChoice;
        refreshPanel();
        css.refresh();
        announceStatus(scopeChoice === "titles" ?
          "Changes now go to every section title" :
          "Changes now go to this title only");
        return;
      }
      if (swatch && selected) {
        const { styleSwatches: part } = swatch.closest(
          "[data-style-swatches]").dataset;
        if (part === "color" && forTitles()) {
          setTitles({ color: swatch.dataset.value });
          return;
        }
        setRecord(part === "color" ? selected : boxKey,
          { [part]: swatch.dataset.value });
      } else if (reset && selected && forTitles() &&
          reset.dataset.styleReset === "item") {
        setTitles({ color: "", css: "" });
        css.refresh();
        announceStatus("Section title styles reset");
      } else if (reset && selected) {
        const item = itemOf.get(selected);
        records = reset.dataset.styleReset === "section" ?
          Object.fromEntries(Object.entries(records)
            .filter(([key]) => itemOf.get(key) !== item)) :
          Object.fromEntries(Object.entries(records)
            .filter(([key]) => key !== selected && key !== boxKey &&
              key !== layoutKey));
        saveStyles(records);
        render();
        refreshPanel();
        css.refresh();
        announceStatus("Styles reset");
      }
    });

    panel.addEventListener("input", ({ target }) => {
      const { styleCustom: part } = target.dataset;
      if (part === "color" && selected && forTitles()) {
        setTitles({ color: target.value.toLowerCase() });
      } else if (part && selected) {
        setRecord(part === "color" ? selected : boxKey,
          { [part]: target.value.toLowerCase() });
      }
    });


    boxSelect.addEventListener("change", () => {
      boxKey = boxSelect.value;
      highlight();
      refreshPanel();
    });

    layoutSelect.addEventListener("change", () => {
      layoutKey = layoutSelect.value;
      nodes.get(layoutKey).classList.add("is-style-box");
      refreshSpacing();
    });
    layoutSelect.addEventListener("blur", highlight);
    gapRange.addEventListener("input", () => {
      if (layoutKey) {
        setRecord(layoutKey, { gap: gapRange.value });
      }
    });
    colsSelect.addEventListener("change", () => {
      if (layoutKey) {
        setRecord(layoutKey, { cols: colsSelect.value });
      }
    });
    padRange.addEventListener("input", () => {
      if (selected) {
        setRecord(keys.get(itemOf.get(selected).lastElementChild),
          { pad: padRange.value });
      }
    });
    panel.querySelector("[data-style-space-reset]").addEventListener(
      "click", () => {
        if (!selected) {
          return;
        }
        if (layoutKey) {
          setRecord(layoutKey, { gap: "", cols: "" });
        }
        setRecord(keys.get(itemOf.get(selected).lastElementChild),
          { pad: "" });
        announceStatus("Spacing reset");
      });

    gradient.addEventListener("change", () => {
      if (!boxKey) {
        return;
      }
      const record = records[boxKey] || {};
      setRecord(boxKey, gradient.checked ? {
        bg: record.bg || "var(--primary)",
        bg2: record.bg2 || "var(--secondary)",
        angle: record.angle || "135deg",
      } : { bg2: "", angle: "" });
    });

    angleSelect.addEventListener("change", () => {
      if (boxKey) {
        setRecord(boxKey, { angle: angleSelect.value });
      }
    });

    const trash = document.createElement("button");
    const trashIcon = document.createElement("span");
    let trashKey = null;

    trashIcon.className = "material-symbols-outlined";
    trashIcon.setAttribute("aria-hidden", "true");
    trash.className = "link-chip remove-chip";
    trash.type = "button";
    trash.hidden = true;
    trash.append(trashIcon);
    document.body.append(trash);

    /**
     * Finds the removable piece under an event target in Edit Text.
     * @param {?EventTarget} target Event target.
     * @return {?string} Element key, or null.
     */
    const removableKey = (target) => {
      if (!(target instanceof Element) ||
          !builder.classList.contains("is-editing") ||
          target.closest(".catalog-item__bar, [data-card-tools]")) {
        return null;
      }
      const piece = target.closest(`${STYLE_PIECES}, img`);
      const key = piece && keys.get(piece);
      return key && piece !== itemOf.get(key).lastElementChild ? key : null;
    };

    /**
     * Shows the remove chip just right of a piece's top edge.
     * @param {string} key Element key.
     * @return {void}
     */
    const showTrash = (key) => {
      const { right, top } = nodes.get(key).getBoundingClientRect();
      const maxLeft = document.documentElement.clientWidth - 40;
      const hidden = Boolean((records[key] || {}).hidden);
      trashKey = key;
      trashIcon.textContent = hidden ? "undo" : "delete";
      trash.setAttribute("aria-label", hidden ?
        `Put back ${describe(key)}` :
        `Remove ${describe(key)}`);
      trash.title = hidden ? "Put back" : "Remove";
      trash.hidden = false;
      trash.style.left = `${Math.min(maxLeft, right + 6)}px`;
      trash.style.top = `${Math.max(8, top)}px`;
    };

    for (const type of ["pointerdown", "focusin"]) {
      builder.addEventListener(type, (event) => {
        const key = removableKey(event.target);
        if (key) {
          showTrash(key);
        }
      });
    }

    document.addEventListener("pointerdown", (event) => {
      if (trash.contains(event.target) || removableKey(event.target)) {
        return;
      }
      trash.hidden = true;
    });

    window.addEventListener("scroll", () => {
      trash.hidden = true;
    }, { passive: true });

    trash.addEventListener("click", () => {
      if (!trashKey) {
        return;
      }
      const hidden = !(records[trashKey] || {}).hidden;
      setRecord(trashKey, { hidden });
      showTrash(trashKey);
      announceStatus(hidden ? "Piece removed" : "Piece put back");
    });

    builder.addEventListener("click", (event) => {
      const section = picking &&
        event.target.closest(".catalog-item > :last-child");
      if (!section || event.target.closest(CAT_TAB)) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const target = event.target.closest(BUTTON_PIECES) ||
        event.target.closest("[data-edit]") || event.target;
      select(keys.get(target) || keys.get(section));
    }, true);

    new MutationObserver(() => {
      render();
      syncAccentSwatches();
    }).observe(document.documentElement,
      { attributes: true, attributeFilter: ["style"] });

    builder.addEventListener("sectionfinder:device", ({ detail }) => {
      css.setSize(detail.size);
    });

    render();
    refreshPanel();

    return {
      setPicking(on) {
        picking = on;
        builder.classList.toggle("is-picking-style", on);
      },
      selectElement(el) {
        const key = keys.get(el);
        if (key) {
          select(key);
        }
        return Boolean(key);
      },
      selectedElement() {
        return selected ? nodes.get(selected) || null : null;
      },
      /**
       * Removes a piece (or puts it back), like the Edit Text trash chip.
       * @param {!Element} el Piece.
       * @return {?boolean} New hidden state, or null when not removable.
       */
      toggleHidden(el) {
        const key = keys.get(el);
        if (!key || el === itemOf.get(key).lastElementChild) {
          return null;
        }
        const hidden = !(records[key] || {}).hidden;
        setRecord(key, { hidden });
        return hidden;
      },
      exportGlobal() {
        return globals.titles ?
          styleRule(`main :is(${SECTION_TITLES})`, globals.titles) :
          "";
      },
      globalLines() {
        const { color, css: all } = globals.titles || {};
        const parts = [color ? `text ${color}` : "", ...cssSpec(all)]
          .filter(Boolean);
        return parts.length ?
          [`All section titles (SECTION TITLES): ${parts.join(", ")}`] :
          [];
      },
      specLines(item) {
        return Object.entries(records)
          .filter(([key]) => itemOf.get(key) === item)
          .map(([key, record]) => {
            const { color, bg, bg2, angle, hidden, gap, cols, pad, css: all } =
              record;
            if (hidden) {
              return `   Remove ${describe(key)}`;
            }
            const el = nodes.get(key);
            const target = el === itemOf.get(key).lastElementChild ?
              "Whole section" : `.${el.classList[0] || "part"}`;
            const parts = [
              color ? `text ${color}` : "",
              bg2 ? `background linear-gradient(${angle || "135deg"}, ` +
                `${bg}, ${bg2})` : bg ? `background ${bg}` : "",
              gap ? `gap ${gap}rem` : "",
              cols ? `columns ${cols} on desktop` : "",
              pad ? `padding-block ${pad}rem` : "",
              ...cssSpec(all),
            ].filter(Boolean);
            const name = gap || cols || pad ? target : describe(key);
            return `   Style ${name}: ${parts.join(", ")}`;
          });
      },
      exportPlan(items) {
        const classes = new Map();
        const css = new Map();
        let count = 0;

        for (const item of items) {
          const root = item.lastElementChild;
          const block = root.classList[0];
          const rules = Object.keys(records)
            .filter((key) => itemOf.get(key) === item &&
              !records[key].hidden &&
              styleRule("x", records[key]) !== "")
            .sort((a, b) => (nodes.get(a).compareDocumentPosition(
              nodes.get(b)) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
            .map((key) => {
              const el = nodes.get(key);
              const own = [...el.classList].find((name) =>
                !name.startsWith("is-")) || `${block}__part`;
              const name = `${el === root ? block : own}--custom-${++count}`;
              const selector = el === root ?
                `.${block}.${name}` :
                `.${block} .${name}`;
              classes.set(key, name);
              return styleRule(selector, records[key]);
            });
          if (rules.length) {
            css.set(item.id, rules.join("\n\n"));
          }
        }
        return { classes, css };
      },
    };
  }

  /* ================================
     BUILDER
     ================================ */

  /**
   * Wires section picking, the homepage preview and copy actions.
   * @param {!HTMLElement} builder The builder root.
   * @param {function(): !Array<string>} themeSummary Theme lines for the
   *     build spec.
   * @param {function(!HTMLElement): !Array<string>} textLines Text changes
   *     for one item.
   * @return {{showView: function(string): void}} View switch handle.
   */
  function initBuilder(builder, themeSummary, textLines) {
    const items = [...builder.querySelectorAll(".catalog-item")];
    const byId = new Map(items.map((item) => [item.id, item]));
    const layouts = {
      home: builder.querySelector('[data-layout="home"]'),
      page: builder.querySelector('[data-layout="page"]'),
    };
    const empties = {
      home: builder.querySelector('[data-layout-empty="home"]'),
      page: builder.querySelector('[data-layout-empty="page"]'),
    };
    for (const item of items) {
      item.dataset.scope =
        item.closest(".catalog-panel").dataset.scope || "home";
    }
    const stored = Object.fromEntries(Object.entries(PICK_KEYS)
      .map(([name, key]) => [name, readPicks(key).filter((id) =>
        byId.has(id) && byId.get(id).dataset.scope === name)]));
    let scope = "home";
    let picks = stored.home;
    let layout = layouts.home;
    let empty = empties.home;

    /**
     * Switches between the homepage list and the interior page list.
     * @param {string} next "home" or "page".
     * @return {void}
     */
    const setScope = (next) => {
      if (next === scope) {
        return;
      }
      stored[scope] = picks;
      scope = next;
      picks = stored[next];
      layout = layouts[next];
      empty = empties[next];
      builder.dataset.scope = next;
      sync();
    };

    /**
     * Returns the readable code and name of an item.
     * @param {!HTMLElement} item Catalog item.
     * @return {string} Label such as "H1 Overlay, centered text".
     */
    const labelOf = ({ dataset: { code, name } }) => `${code} ${name}`;

    const announce = announceStatus;

    /**
     * Nudges ScrollOut to re-measure after panels change.
     * @return {void}
     */
    const refreshReveal = () => {
      window.dispatchEvent(new Event("resize"));
      window.dispatchEvent(new Event("scroll"));
    };

    /**
     * Updates checkboxes, highlight states, counts and storage.
     * @return {void}
     */
    const sync = () => {
      for (const item of items) {
        const picked = picks.includes(item.id);
        item.classList.toggle("is-picked", picked);
        item.querySelector(".catalog-item__check").checked = picked;
      }
      for (const badge of builder.querySelectorAll("[data-count]")) {
        const { count: group } = badge.dataset;
        const all = { ...stored, [scope]: picks };
        const totals = {
          layout: all.home.length,
          "page-layout": all.page.length,
          active: picks.length,
        };
        const total = group in totals ?
          totals[group] :
          [...all.home, ...all.page]
            .filter((id) => byId.get(id).dataset.group === group).length;
        badge.textContent = String(total);
        badge.parentElement.classList.toggle("is-filled", total > 0);
      }
      savePicks(PICK_KEYS[scope], picks);
      builder.dispatchEvent(new CustomEvent("sectionfinder:picks"));
    };

    /**
     * Returns every item to its group panel in original order.
     * @return {void}
     */
    const restoreItems = () => {
      for (const item of items) {
        builder
          .querySelector(`#panel-${item.dataset.group}`)
          .append(item);
      }
    };

    /**
     * Moves picked items into the homepage preview in page order.
     * @return {void}
     */
    const renderLayout = () => {
      picks.forEach((id, index) => {
        const item = byId.get(id);
        layout.append(item);
        item.querySelector('[data-move="up"]').disabled = index === 0;
        item.querySelector('[data-move="down"]').disabled =
          index === picks.length - 1;
      });
      empty.hidden = picks.length > 0;
    };

    /**
     * Whether the homepage preview is showing.
     * @return {boolean} True in preview mode.
     */
    const isLayout = () => builder.classList.contains("is-layout");

    /**
     * Rebuilds the preview after picks change.
     * @return {void}
     */
    const refreshLayout = () => {
      if (isLayout()) {
        restoreItems();
        renderLayout();
      }
      refreshReveal();
    };

    /**
     * Switches between a group panel and the homepage preview.
     * @param {string} panelId The id of the panel being shown.
     * @return {void}
     */
    const showView = (panelId) => {
      const layoutView = panelId === "panel-layout" ||
        panelId === "panel-page-layout";
      const panel = document.getElementById(panelId);
      if (panel && panel.dataset.scope) {
        setScope(panel.dataset.scope);
      } else if (panel) {
        setScope("home");
      }
      builder.classList.toggle("is-layout", layoutView);
      restoreItems();
      if (layoutView) {
        renderLayout();
      }
      window.scrollTo(0, 0);
      refreshReveal();
      builder.dispatchEvent(new CustomEvent("sectionfinder:view"));
    };

    /**
     * Adds or removes an item from the picks.
     * @param {!HTMLElement} item Catalog item.
     * @param {boolean} checked New checked state.
     * @return {void}
     */
    const togglePick = (item, checked) => {
      if ("saved" in item.dataset) {
        if (checked) {
          useSaved(item, Number.MAX_SAFE_INTEGER);
        }
        return;
      }
      const { group } = item.dataset;
      setScope(item.dataset.scope);
      const hadFocus = item.contains(document.activeElement);
      const position = picks.indexOf(item.id);

      if (!checked) {
        picks = picks.filter((id) => id !== item.id);
      } else if (SINGLE_PICK_GROUPS.includes(group)) {
        picks = [
          item.id,
          ...picks.filter((id) => byId.get(id).dataset.group !== group),
        ];
      } else if (position === -1) {
        picks = [...picks, item.id];
      }
      sync();
      refreshLayout();
      if (hadFocus && !checked && isLayout()) {
        const nextId = picks[Math.min(position, picks.length - 1)];
        const next = nextId ?
          byId.get(nextId).querySelector(".catalog-item__check") :
          empty;
        next.focus();
      }
      announce(
        `${labelOf(item)} ${checked ? "added to" : "removed from"} ` +
        (scope === "page" ? "your page" : "your homepage")
      );
    };

    /**
     * Moves a picked item one step up or down in page order.
     * @param {!HTMLElement} item Catalog item.
     * @param {string} direction Either "up" or "down".
     * @return {void}
     */
    const movePick = (item, direction) => {
      const from = picks.indexOf(item.id);
      const to = direction === "up" ? from - 1 : from + 1;

      if (from < 0 || to < 0 || to >= picks.length) {
        return;
      }
      const next = [...picks];
      [next[from], next[to]] = [next[to], next[from]];
      picks = next;
      sync();
      renderLayout();

      const opposite = direction === "up" ? "down" : "up";
      const button = item.querySelector(`[data-move="${direction}"]`);
      const fallback = item.querySelector(`[data-move="${opposite}"]`);
      (button.disabled ? fallback : button).focus();
      item.scrollIntoView({ block: "nearest" });
      announce(`${labelOf(item)} moved to position ${to + 1}`);
    };

    /**
     * Drag to reorder in Your Homepage. Grabbing a handle folds every
     * section down to its bar, so the whole page order fits on screen.
     * Escape cancels. The arrow buttons remain the keyboard path.
     * @return {void}
     */
    const initDrag = () => {
      let drag = null;

      for (const item of items) {
        const handle = document.createElement("span");
        const icon = document.createElement("span");
        handle.className = "catalog-item__grab";
        handle.setAttribute("aria-hidden", "true");
        handle.title = "Drag to reorder";
        icon.className = "material-symbols-outlined";
        icon.textContent = "drag_indicator";
        handle.append(icon);
        item.querySelector(".catalog-item__bar").prepend(handle);
      }

      /**
       * Ends a drag, keeping or undoing the new order.
       * @param {boolean} keep Whether to keep the new order.
       * @return {void}
       */
      const finish = (keep) => {
        if (!drag) {
          return;
        }
        const { item, start } = drag;
        drag = null;
        for (const el of layout.querySelectorAll(
          ".catalog-item__peek, .catalog-item__group")) {
          el.remove();
        }
        builder.classList.remove("is-sorting");
        item.classList.remove("is-dragging");
        picks = keep ?
          [...layout.querySelectorAll(":scope > .catalog-item")]
            .map((el) => el.id) :
          start;
        sync();
        renderLayout();
        refreshReveal();
        item.scrollIntoView({ block: "start" });
        announce(keep ?
          `${labelOf(item)} moved to position ${picks.indexOf(item.id) + 1}` :
          "Move cancelled");
      };

      /**
       * While sorting, gives every folded bar a small live thumbnail of
       * its section and its group name, so sections are easy to tell apart.
       * @return {void}
       */
      const addPeeks = () => {
        const peeks = [...layout.querySelectorAll(":scope > .catalog-item")]
          .map((el) => {
            const label = el.querySelector(".catalog-item__pick");
            const peek = document.createElement("span");
            const stage = document.createElement("span");
            const group = document.createElement("span");
            peek.className = "catalog-item__peek";
            peek.setAttribute("aria-hidden", "true");
            stage.className = "library__stage catalog-item__peek-stage";
            stage.append(thumbCopy(el));
            peek.append(stage);
            group.className = "catalog-item__group";
            group.textContent = el.dataset.groupName;
            label.querySelector(".catalog-item__code").before(peek);
            label.append(group);
            return peek;
          });
        for (const peek of peeks) {
          peek.firstElementChild.style.transform =
            `scale(${peek.clientWidth / THUMB_STAGE_WIDTH})`;
        }
      };

      const lists = Object.values(layouts);
      lists.forEach((list) => list.addEventListener("pointerdown", (event) => {
        const handle = event.target.closest(".catalog-item__grab");
        if (!handle || event.button !== 0 || !isLayout()) {
          return;
        }
        event.preventDefault();
        const item = handle.closest(".catalog-item");
        drag = { item, start: [...picks] };
        builder.classList.add("is-sorting");
        item.classList.add("is-dragging");
        addPeeks();
        const { top } = item.getBoundingClientRect();
        window.scrollBy(0, top - event.clientY + 16);
        handle.setPointerCapture(event.pointerId);
      }));

      lists.forEach((list) => list.addEventListener("pointermove", (event) => {
        if (!drag) {
          return;
        }
        const others = [...layout.querySelectorAll(":scope > .catalog-item")]
          .filter((el) => el !== drag.item);
        const before = others.find((el) => {
          const { top, height } = el.getBoundingClientRect();
          return event.clientY < top + height / 2;
        });
        if (before) {
          if (drag.item.nextElementSibling !== before) {
            layout.insertBefore(drag.item, before);
          }
        } else if (layout.lastElementChild !== drag.item) {
          layout.append(drag.item);
        }
      }));

      lists.forEach((list) => {
        list.addEventListener("pointerup", () => finish(true));
        list.addEventListener("pointercancel", () => finish(false));
      });
      document.addEventListener("keydown", (event) => {
        if (drag && event.key === "Escape") {
          finish(false);
        }
      });
    };

    initDrag();

    /**
     * Builds the text spec Claude uses to assemble the homepage.
     * @return {string} Numbered list of picked sections.
     */
    const buildSpec = () => {
      const lines = picks.flatMap((id, index) => {
        const item = byId.get(id);
        const { code, groupName, name, base, exportCode } = item.dataset;
        const copyOf = base && !CUSTOM_BASES.includes(base) ?
          ` (copy of ${exportCode})` : "";
        return [
          `${index + 1}. ${code} ${groupName}: ${name}${copyOf}`,
          ...textLines(item),
        ];
      });
      return [
        scope === "page" ?
          "Interior page build spec (section-finder)" :
          "Homepage build spec (section-finder)",
        `Project: ${readProject().name}`,
        ...(scope === "page" && activePage() ?
          [`Page: ${activePage().name} (${activePage().slug}.html)`] : []),
        "",
        "Sections in order:",
        ...lines,
        "",
        ...themeSummary(),
        "",
      ].join("\n");
    };

    /**
     * Runs a sidebar or preview toolbar action.
     * @param {!HTMLElement} button The clicked action button.
     * @return {!Promise<void>} Resolves when the action is done.
     */
    /**
     * Builds a homepage: one random section from each group in
     * AUTO_LAYOUT_GROUPS, never two split layouts in a row.
     * @return {!Array<string>} Item ids in page order.
     */
    const autoLayout = () => AUTO_LAYOUT_GROUPS
      .map((group) => items.filter(({ dataset }) =>
        dataset.scope === "home" && dataset.group === group &&
        !("saved" in dataset) && !("mine" in dataset)))
      .filter((options) => options.length > 0)
      .reduce((chosen, options) => {
        const isSplit = (item) => /split/i.test(item.dataset.name);
        const last = chosen[chosen.length - 1];
        const varied = last && isSplit(last) ?
          options.filter((item) => !isSplit(item)) :
          options;
        const pool = varied.length ? varied : options;
        return [...chosen, pool[Math.floor(Math.random() * pool.length)]];
      }, [])
      .map(({ id }) => id);

    const runAction = async (button) => {
      const { action } = button.dataset;

      if (!["clear", "copy-spec", "copy-html", "auto-layout"]
        .includes(action)) {
        return;
      }

      if (action === "auto-layout") {
        const home = scope === "home" ? picks : stored.home;
        if (home.length && !window.confirm(
          "Replace your homepage picks with a new auto layout?")) {
          return;
        }
        setScope("home");
        picks = autoLayout();
        sync();
        refreshLayout();
        document.getElementById("mode-sections")?.click();
        builder.querySelector('[data-action="view-page"]')?.click();
        announce(`Auto layout picked ${picks.length} sections: ` +
          picks.map((id) => byId.get(id).dataset.code).join(", "));
        return;
      }

      if (action === "clear") {
        const where = scope === "page" ? "interior page" : "homepage";
        if (!picks.length) {
          flashButton(button, "No sections yet");
          announce(`Your ${where} has no sections to remove`);
          return;
        }
        if (!window.confirm(`Remove all ${picks.length} sections from your ` +
          `${where}? Their text, photos and other edits go with them. ` +
          "Colors, fonts and buttons stay. Undo brings them back.")) {
          return;
        }
        const cleared = picks;
        picks = [];
        sync();
        clearSectionEdits(cleared);
        try {
          window.sessionStorage.setItem(UNDO_NOTE_KEY, scope === "page" ?
            "Interior page picks and their edits cleared" :
            "Homepage picks and their edits cleared");
        } finally {
          reloadKeepingView();
        }
        return;
      }
      if (!picks.length) {
        flashButton(button, "Pick a section first");
        announce("Pick at least one section first");
        return;
      }

      switch (action) {
        case "copy-spec":
          await copyWithFeedback(button, buildSpec(), "Spec Copied",
            "Build spec copied");
          break;
        case "copy-html":
          await copyWithFeedback(button,
            picks.map((id) => getSectionMarkup(byId.get(id))).join("\n"),
            "HTML Copied", scope === "page" ?
              "Interior page sections HTML copied" :
              "Homepage sections HTML copied");
          break;
        default:
          break;
      }
    };

    /**
     * Copies one section's HTML.
     * @param {!HTMLElement} button The item's copy button.
     * @return {!Promise<void>} Resolves after feedback is shown.
     */
    const copySection = async (button) => {
      const item = button.closest(".catalog-item");
      await copyWithFeedback(button, getSectionMarkup(item), "Copied",
        `Copied HTML for ${labelOf(item)}`);
    };

    builder.addEventListener("change", (event) => {
      const { target } = event;
      if (target.matches(".catalog-item__check")) {
        togglePick(target.closest(".catalog-item"), target.checked);
      }
    });

    builder.addEventListener("click", (event) => {
      const move = event.target.closest("[data-move]");
      const copy = event.target.closest(".catalog-item__copy");
      const action = event.target.closest("[data-action]");

      if (move) {
        movePick(move.closest(".catalog-item"), move.dataset.move);
      } else if (copy) {
        copySection(copy);
      } else if (action) {
        runAction(action);
      }
    });

    sync();

    /**
     * Returns the picked items in page order.
     * @return {!Array<!HTMLElement>} Picked catalog items.
     */
    const pickedItems = () => picks.map((id) => byId.get(id));

    /**
     * Adds an item, or moves a picked one, to a place in page order. A hero
     * always stays first.
     * @param {!HTMLElement} item Catalog item.
     * @param {number} index Target position (clamped).
     * @return {void}
     */
    const insertPick = (item, index) => {
      if ("saved" in item.dataset) {
        useSaved(item, index);
        return;
      }
      setScope(item.dataset.scope);
      const { group } = item.dataset;
      const single = SINGLE_PICK_GROUPS.includes(group);
      const rest = picks.filter((id) => id !== item.id &&
        !(single && byId.get(id).dataset.group === group));
      const isHero = (id) =>
        SINGLE_PICK_GROUPS.includes(byId.get(id).dataset.group);
      const floor = rest.length && isHero(rest[0]) ? 1 : 0;
      const at = single ? 0 : Math.max(floor, Math.min(rest.length, index));
      const wasPicked = picks.includes(item.id);
      picks = [...rest.slice(0, at), item.id, ...rest.slice(at)];
      sync();
      if (isLayout()) {
        restoreItems();
        renderLayout();
      }
      refreshReveal();
      announce(wasPicked ?
        `${labelOf(item)} moved to position ${picks.indexOf(item.id) + 1}` :
        `${labelOf(item)} added to ` +
          (scope === "page" ? "your page" : "your homepage"));
    };

    return {
      showView,
      pickedItems,
      insertPick,
      removePick: (item) => togglePick(item, false),
      scopeOf: () => scope,
    };
  }

  /* ================================
     PAGE EXPORT
     ================================ */

  /**
   * Escapes text for use inside HTML.
   * @param {string} text Raw text.
   * @return {string} Escaped text.
   */
  function escapeHtml(text) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
    return text.replace(/[&<>"]/g, (char) => entities[char]);
  }

  /**
   * Builds a numbered or named CSS banner comment.
   * @param {string} title Banner text.
   * @return {string} Banner comment.
   */
  function cssBanner(title) {
    const rule = "================================";
    return `/* ${rule}\n   ${title}\n   ${rule} */`;
  }

  /**
   * Removes a markup block's catalog indent and applies a new one.
   * @param {string} markup Serialized element.
   * @param {string} pad Indent to add to every line.
   * @return {string} Re-indented markup.
   */
  function reindent(markup, pad) {
    const lines = markup.split("\n");
    const last = lines[lines.length - 1];
    const base = last.length - last.trimStart().length;

    return lines
      .map((line, index) => {
        const own = line.length - line.trimStart().length;
        return index === 0 ? line : line.slice(Math.min(base, own));
      })
      .map((line) => (line ? `${pad}${line}` : line))
      .join("\n");
  }

  /**
   * Swaps an element for a new one with another tag, keeping attributes
   * and children.
   * @param {!Element} el Element to replace.
   * @param {string} tag New tag name.
   * @return {void}
   */
  function renameTag(el, tag) {
    const next = document.createElement(tag);
    for (const { name, value } of el.attributes) {
      next.setAttribute(name, value);
    }
    next.append(...el.childNodes);
    el.replaceWith(next);
  }

  /**
   * Financing provider picker on IF1. Each checked provider shows its row;
   * unchecked rows stay hidden and cleanSection leaves them out of exports.
   * Checking the first provider also picks IF1.
   * @param {!HTMLElement} builder The builder root.
   * @return {{specLines: function(!HTMLElement): !Array<string>}} Handles.
   */
  function initProviders(builder) {
    const picker = builder.querySelector("[data-provider-picker]");

    if (!picker) {
      return { specLines: () => [] };
    }

    const item = picker.closest(".catalog-item");
    const rows = [...item.lastElementChild
      .querySelectorAll("[data-provider]")];
    const known = rows.map((row) => row.dataset.provider);
    const boxes = [...picker.querySelectorAll("[data-provider-check]")];
    const empty = picker.querySelector("[data-provider-empty]");

    /**
     * Reads the saved provider ids, keeping only known ones in page order.
     * @return {!Array<string>} Checked provider ids.
     */
    const read = () => {
      try {
        const saved = JSON.parse(
          window.localStorage.getItem(PROVIDERS_KEY));
        return Array.isArray(saved) ?
          known.filter((id) => saved.includes(id)) :
          [];
      } catch (error) {
        return [];
      }
    };

    let chosen = read();

    /**
     * Shows checked rows, hides the rest and syncs the checkboxes.
     * @return {void}
     */
    const render = () => {
      rows.forEach((row) => {
        row.hidden = !chosen.includes(row.dataset.provider);
      });
      boxes.forEach((box) => {
        box.checked = chosen.includes(box.value);
      });
      if (empty) {
        empty.hidden = chosen.length > 0;
      }
    };

    picker.addEventListener("change", ({ target }) => {
      if (!target.matches("[data-provider-check]")) {
        return;
      }
      chosen = known.filter((id) => (id === target.value ?
        target.checked :
        chosen.includes(id)));
      storeItem(PROVIDERS_KEY, JSON.stringify(chosen));
      render();
      const pick = item.querySelector(".catalog-item__check");
      if (target.checked && pick && !pick.checked) {
        pick.click();
      }
      announceStatus(`${target.dataset.name} ` +
        `${target.checked ? "added to" : "removed from"} the page`);
    });

    render();

    return {
      specLines(target) {
        if (target !== item) {
          return [];
        }
        const names = rows
          .filter((row) => !row.hidden)
          .map((row) => row.querySelector(".fin-rows__name")
            .textContent.trim());
        return names.length ? [`   Providers: ${names.join(", ")}`] : [];
      },
    };
  }

  /**
   * Writes every saved build setting as backup JSON. Export Page's Save all
   * puts it in the project folder as BACKUP_FILE.
   * @return {string} Backup file contents.
   */
  function buildBackup() {
    return JSON.stringify({
      app: "section-finder",
      version: 1,
      savedAt: new Date().toISOString(),
      data: snapshotBuild(),
      saved: readSaved(),
    }, null, 2);
  }

  /**
   * Restore (project bar) loads a backup file written by Save all,
   * replacing the current project's build. Loaded values go through the
   * same read and validate functions as normal storage.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initBackup(builder) {
    const input = builder.querySelector("[data-build-file]");
    const keys = buildKeys();

    /**
     * Loads a build file, replacing the current build, then reloads.
     * @param {!File} file The chosen file.
     * @return {!Promise<void>} Resolves when done or rejected.
     */
    const openBuild = async (file) => {
      try {
        if (file.size > 10 * 1024 * 1024) {
          throw new Error("too large");
        }
        const parsed = JSON.parse(await file.text());
        const { app, data, saved } = isPlainObject(parsed) ? parsed : {};
        if (app !== "section-finder" || !isPlainObject(data)) {
          throw new Error("not a build file");
        }
        if (!window.confirm(`Replace this project's sections and edits ` +
            `with "${file.name}"? Click + first to restore into a new ` +
            "project instead.")) {
          return;
        }
        for (const key of keys) {
          const value = data[key];
          if (typeof value === "string" && value.length <= 4000000) {
            window.localStorage.setItem(key, value);
          } else {
            window.localStorage.removeItem(key);
          }
        }
        mergeSaved(Array.isArray(saved) ? JSON.stringify(saved) : "[]");
        clearHistory();
        window.location.reload();
      } catch (error) {
        announceStatus("That file could not be opened as a backup.");
        window.alert(`"${file.name}" is not a Template Foundry backup. ` +
          "Pick the website-builder.json file in a project folder.");
      }
    };

    document.addEventListener("click", (event) => {
      if (!event.target.closest('[data-action="open-build"]')) {
        return;
      }
      input.value = "";
      input.click();
    });

    input.addEventListener("change", () => {
      if (input.files.length) {
        openBuild(input.files[0]);
      }
    });
  }

  /* ================================
     PROJECTS
     ================================ */

  /**
   * Reads the saved project list. The active project's build lives in the
   * normal storage keys; every other project keeps a copy in its `data`.
   * @return {{active: string, list: !Array<{id: string, name: string,
   *     data: !Object<string, string>}>}} Projects.
   */
  function readProjects() {
    const keys = buildKeys();
    try {
      const saved = JSON.parse(window.localStorage.getItem(PROJECTS_KEY));
      const entries = isPlainObject(saved) && Array.isArray(saved.list) ?
        saved.list : [];
      const list = entries
        .filter((entry) => isPlainObject(entry) &&
          typeof entry.id === "string" && PROJECT_ID_PATTERN.test(entry.id) &&
          typeof entry.name === "string")
        .slice(0, PROJECTS_LIMIT)
        .map(({ id, name, data }) => ({
          id,
          name: name.slice(0, 80),
          data: isPlainObject(data) ?
            Object.fromEntries(Object.entries(data).filter(([key, value]) =>
              keys.includes(key) && typeof value === "string" &&
              value.length <= 4000000)) :
            {},
        }));
      const active = list.some((entry) => entry.id === saved.active) ?
        saved.active : "";
      return { active, list };
    } catch (error) {
      return { active: "", list: [] };
    }
  }

  /**
   * Copies every saved build value out of storage.
   * @return {!Object<string, string>} Values by storage key.
   */
  function snapshotBuild() {
    return Object.fromEntries(buildKeys()
      .map((key) => [key, readRaw(key)])
      .filter(([, value]) => value !== null));
  }

  /**
   * Writes a build into storage, removing any key it does not have.
   * Throws when storage is full or blocked.
   * @param {!Object<string, string>} data Values by storage key.
   * @return {void}
   */
  function loadBuild(data) {
    for (const key of buildKeys()) {
      if (typeof data[key] === "string") {
        window.localStorage.setItem(key, data[key]);
      } else {
        window.localStorage.removeItem(key);
      }
    }
  }

  /**
   * Project dropdown in the toolbar. Each project is a whole build (both
   * pick lists, theme, text, images and so on). Switching saves the
   * current build into the list, loads the chosen one, and reloads.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initProjects(builder) {
    const select = builder.querySelector("[data-project-select]");
    const removeButton = builder.querySelector(
      '[data-action="project-delete"]');
    if (!select || !removeButton) {
      return;
    }
    const projects = readProjects();

    if (!projects.active) {
      const id = `p${Date.now().toString(36)}`;
      projects.list = [...projects.list.slice(0, PROJECTS_LIMIT - 1),
        { id, name: readProject().name || "Project 1", data: {} }];
      projects.active = id;
      try {
        window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
      } catch (error) {
        showSaveState(false);
      }
    }
    const { active } = projects;

    /**
     * Fills the dropdown from the project list.
     * @return {void}
     */
    const render = () => {
      select.replaceChildren(...projects.list.map(({ id, name }) =>
        new Option(name, id, false, id === active)));
      removeButton.disabled = projects.list.length < 2;
    };

    /**
     * The project list with the current build saved into the active entry.
     * @return {!Array<!Object>} Projects.
     */
    const withCurrent = () => projects.list.map((entry) =>
      entry.id === active ? { ...entry, data: snapshotBuild() } : entry);

    /**
     * Stores the list, loads one project's build, and reloads. Puts
     * everything back if storage is full.
     * @param {!Array<!Object>} list Project list to store.
     * @param {string} id Project to open.
     * @return {void}
     */
    const open = (list, id) => {
      const before = readRaw(PROJECTS_KEY);
      const current = snapshotBuild();
      const { data } = list.find((entry) => entry.id === id);
      try {
        window.localStorage.setItem(PROJECTS_KEY,
          JSON.stringify({ active, list }));
        loadBuild(data);
        window.localStorage.setItem(PROJECTS_KEY, JSON.stringify({
          active: id,
          list: list.map((entry) =>
            entry.id === id ? { ...entry, data: {} } : entry),
        }));
      } catch (error) {
        try {
          loadBuild(current);
          if (before !== null) {
            window.localStorage.setItem(PROJECTS_KEY, before);
          }
        } catch (restoreError) {
          showSaveState(false);
        }
        select.value = active;
        showSaveState(false);
        announceStatus("Storage is full. Delete a project to make room.");
        return;
      }
      clearHistory();
      window.location.reload();
    };

    /**
     * Asks for a project name.
     * @param {string} message Prompt text.
     * @param {string} value Starting value.
     * @return {string} Trimmed name, or "" when cancelled.
     */
    const askName = (message, value) =>
      (window.prompt(message, value) || "").trim().slice(0, 80);

    select.addEventListener("change", () => {
      if (select.value !== active) {
        open(withCurrent(), select.value);
      }
    });

    builder.addEventListener("click", (event) => {
      const button = event.target.closest('[data-action^="project-"]');
      if (!button || button.disabled) {
        return;
      }
      const entry = projects.list.find((item) => item.id === active);

      switch (button.dataset.action) {
        case "project-new": {
          if (projects.list.length >= PROJECTS_LIMIT) {
            window.alert(`You can keep up to ${PROJECTS_LIMIT} projects. ` +
              "Delete one first.");
            return;
          }
          const name = askName("Name the new project:",
            `Project ${projects.list.length + 1}`);
          if (!name) {
            return;
          }
          const id = `p${Date.now().toString(36)}`;
          open([...withCurrent(), {
            id,
            name,
            data: { [PROJECT_KEY]: JSON.stringify({ name, slug: "" }) },
          }], id);
          break;
        }
        case "project-rename": {
          const name = askName("Rename this project:", entry.name);
          if (!name || name === entry.name) {
            return;
          }
          entry.name = name;
          try {
            window.localStorage.setItem(PROJECTS_KEY,
              JSON.stringify(projects));
            window.localStorage.setItem(PROJECT_KEY,
              JSON.stringify({ ...readProject(), name }));
            showSaveState(true);
          } catch (error) {
            showSaveState(false);
          }
          render();
          announceStatus(`Project renamed to ${name}`);
          break;
        }
        case "project-delete": {
          if (!window.confirm(`Delete "${entry.name}" and all its changes? ` +
              "This can't be undone. Save all keeps a backup in its folder.")) {
            return;
          }
          const list = projects.list.filter((item) => item.id !== active);
          open(list, list[0].id);
          break;
        }
        default:
          break;
      }
    });

    render();
  }

  /* ================================
     STARTERS
     ================================ */

  /**
   * Lists the starter layouts and applies one: saves its picks, clears
   * edits on the replaced and new sections, then reloads on that list.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initStarters(builder) {
    const dialog = builder.querySelector("[data-starters-dialog]");
    const starters = STARTERS
      .map((starter) => ({
        ...starter,
        items: starter.ids
          .map((id) => document.getElementById(id))
          .filter((item) => item?.dataset.scope === starter.scope),
      }))
      .filter(({ items }) => items.length > 0);

    for (const [index, { scope, name, note, items }] of starters.entries()) {
      const row = document.createElement("li");
      const body = document.createElement("span");
      const title = document.createElement("span");
      const desc = document.createElement("span");
      const codes = document.createElement("span");
      const use = document.createElement("button");

      row.className = "starters__item";
      body.className = "starters__text";
      title.className = "starters__name";
      title.textContent = name;
      desc.className = "starters__note";
      desc.textContent = note;
      codes.className = "starters__codes";
      codes.textContent = items.map(({ dataset }) => dataset.code)
        .join(" · ");
      body.append(title, desc, codes);
      use.className = "export__copy";
      use.type = "button";
      use.dataset.starter = String(index);
      use.textContent = "Use";
      use.setAttribute("aria-label", `Use the ${name} starter`);
      row.append(body, use);
      dialog.querySelector(`[data-starters-list="${scope}"]`).append(row);
    }

    /**
     * Saves one starter's picks and reloads on Your Homepage or Your Page.
     * @param {{scope: string, name: string,
     *     items: !Array<!HTMLElement>}} starter The chosen starter.
     * @return {void}
     */
    const apply = ({ scope, name, items }) => {
      const key = PICK_KEYS[scope];
      const before = readPicks(key);
      const ids = items.map(({ id }) => id);
      const where = scope === "page" ? "interior page" : "homepage";
      if (before.length && !window.confirm(`Replace your ${where} picks ` +
        `with the ${name} starter? Edits on those sections are cleared. ` +
        "Undo brings them back.")) {
        return;
      }
      savePicks(key, ids);
      clearSectionEdits([...new Set([...before, ...ids])]);
      const inspector = builder.querySelector("[data-inspector]");
      try {
        window.sessionStorage.setItem(UNDO_NOTE_KEY, `${name} starter picked`);
        window.sessionStorage.setItem(VIEW_KEY, JSON.stringify({
          tab: scope === "page" ? "tab-page-layout" : "tab-layout",
          mode: scope === "page" ? "mode-pages" : "mode-sections",
          inspector: inspector ? inspector.dataset.mode || "" : "",
          scroll: 0,
        }));
      } finally {
        window.location.reload();
      }
    };

    document.addEventListener("click", (event) => {
      if (event.target.closest('[data-action="starters"]')) {
        dialog.showModal();
      }
    });

    dialog.addEventListener("click", (event) => {
      const use = event.target.closest("[data-starter]");
      if (use) {
        apply(starters[Number(use.dataset.starter)]);
      } else if (event.target.closest("[data-starters-close]")) {
        dialog.close();
      }
    });
  }

  /**
   * Marks the shared GitHub copy (empty photo list with shared: true) so
   * owner-only pieces such as the NMG slug and build spec stay hidden.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initSharedCopy(builder) {
    builder.classList.toggle("is-shared",
      window.SECTION_FINDER_IMAGES?.shared === true);
  }

  /**
   * Wires the Start here guide. It opens from the sidebar button, and once
   * by itself on a browser's first visit.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initGuide(builder) {
    const dialog = builder.querySelector("[data-guide-dialog]");
    if (!dialog) {
      return;
    }

    /**
     * Marks the guide as seen so it does not open by itself again. Not a
     * build key, so it skips storeItem and the undo history.
     * @return {void}
     */
    const markSeen = () => {
      try {
        window.localStorage.setItem(GUIDE_KEY, "1");
      } catch (error) {
        // Storage blocked: the guide opens again next visit.
      }
    };

    document.addEventListener("click", (event) => {
      if (event.target.closest('[data-action="guide"]')) {
        dialog.showModal();
      }
    });

    dialog.addEventListener("click", (event) => {
      if (event.target.closest("[data-guide-close]")) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", markSeen);

    let seen = false;
    try {
      seen = window.localStorage.getItem(GUIDE_KEY) === "1";
    } catch (error) {
      seen = false;
    }
    if (!seen && !document.querySelector("dialog[open]")) {
      dialog.showModal();
    }
  }

  /**
   * Wires the Export Page dialog that copies a complete index.html,
   * styles.css and script.js for the picked sections.
   * @param {!HTMLElement} builder The builder root.
   * @param {{exportValues: function(): !Object<string, string>,
   *     fontNames: function(): !Array<string>}} theme Theme handles.
   * @param {function(): !Array<!HTMLElement>} pickedItems Picks in order.
   * @param {{exportPlan: function(!Array<!HTMLElement>): {classes: !Map,
   *     css: !Map}}} style Style tab handles.
   * @param {{exportCss: function(!HTMLElement): string}} cards Card handles.
   * @param {{exportCss: function(!HTMLElement): string}} images Image
   *     handles.
   * @param {function(): string} scopeOf Returns "home" or "page".
   * @param {{exportCss: function(!HTMLElement): string}} arrange Arrange
   *     handles.
   * @return {void}
   */
  function initExport(builder, theme, pickedItems, style, cards, images,
      scopeOf, arrange) {
    const dialog = builder.querySelector("[data-export-dialog]");
    const status = dialog.querySelector("[data-export-status]");
    const warning = dialog.querySelector("[data-export-warning]");
    const fields = [...dialog.querySelectorAll("[data-project]")];
    const data = window.SECTION_FINDER_EXPORT;

    /**
     * Announces a message inside the dialog, where focus is trapped.
     * @param {string} message Text to announce.
     * @return {void}
     */
    const say = (message) => {
      status.textContent = message;
    };

    /**
     * Shows a warning when export data is missing or older than the CSS.
     * @return {void}
     */
    const checkData = () => {
      const stamp = getComputedStyle(document.documentElement)
        .getPropertyValue("--export-stamp").trim();
      if (!data) {
        warning.textContent = "export-data.js is missing. Ask Claude to " +
          "run tools/build-export.ps1.";
      } else if (stamp !== data.stamp) {
        warning.textContent = "Export data is out of date with styles.css. " +
          "Ask Claude to run tools/build-export.ps1.";
      }
      warning.hidden = Boolean(data) && stamp === data.stamp;
    };

    /**
     * Reloads export-data.js and compares its version with the one this tab
     * opened with. A changed version means styles.css, script.js or
     * index.html changed on disk, so this tab would copy outdated code.
     * @return {!Promise<boolean>} True when this tab matches the files.
     */
    const isCurrent = () => new Promise((resolve) => {
      const loaded = window.SECTION_FINDER_EXPORT;
      const probe = document.createElement("script");
      const finish = (current) => {
        window.SECTION_FINDER_EXPORT = loaded;
        probe.remove();
        resolve(current);
      };

      probe.addEventListener("load", () => {
        const fresh = window.SECTION_FINDER_EXPORT;
        finish(!data || !fresh || fresh === loaded ||
          fresh.version === data.version);
      }, { once: true });
      probe.addEventListener("error", () => finish(true), { once: true });
      probe.src = `export-data.js?check=${Date.now()}`;
      document.head.append(probe);
    });

    /**
     * Shows the reload warning when this tab is older than the tool files.
     * @return {!Promise<boolean>} True when this tab matches the files.
     */
    const checkFresh = async () => {
      const current = await isCurrent();
      if (!current) {
        warning.textContent = "Template Foundry was updated since this tab " +
          "opened. Press Ctrl + F5 to reload, then copy again. Your picks " +
          "and changes are kept.";
        warning.hidden = false;
      }
      return current;
    };

    /**
     * Gives each blank section a unique block class and comment title from
     * its name. A name already used as a class in the export CSS gets a
     * number.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @return {!Map<string, {slug: string, title: string}>} By item id.
     */
    const blankBlocks = (items) => {
      const taken = new Set();
      const known = data ? [data.base, ...Object.values(data.blocks)
        .map(({ css }) => css)].join("\n") : "";
      const inCss = (slug) =>
        new RegExp(`\\.${slug}(?![a-z0-9]|-[a-z0-9])`).test(known);
      return new Map(items
        .filter(({ dataset }) => "mine" in dataset &&
          CUSTOM_BASES.includes(dataset.base))
        .map((item) => {
          const words = item.dataset.name.toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
          const stem = /^[a-z]/.test(words) ? words :
            `section${words ? `-${words}` : ""}`;
          let slug = stem;
          let count = 2;
          while (taken.has(slug) || inCss(slug)) {
            slug = `${stem}-${count}`;
            count += 1;
          }
          taken.add(slug);
          const title = item.dataset.name.replace(/[^A-Za-z0-9&' ]+/g, " ")
            .replace(/\s+/g, " ").trim().toUpperCase() || "SECTION";
          return [item.id, { slug, title }];
        }));
    };

    /**
     * Swaps the blank section block class (and its elements and modifiers)
     * for a new block name in a cleaned clone.
     * @param {!Element} root Section clone.
     * @param {string} slug New block name.
     * @return {void}
     */
    const renameBlock = (root, slug) => {
      for (const el of [root, ...root.querySelectorAll("[class]")]) {
        [...el.classList]
          .filter((name) => BLANK_CLASS.test(name))
          .forEach((name) => el.classList.replace(name,
            `${slug}${name.slice(BLANK_BLOCK.length)}`));
      }
    };

    /**
     * Numbers the picked sections and returns their cleaned markup.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @param {string} projectName Name for a hidden h1 when no hero.
     * @return {{markup: string, numbers: !Map<string, number>}} Section
     *     markup and the number given to each block name.
     */
    const buildSections = (items, projectName) => {
      const { classes } = style.exportPlan(items);
      const blanks = blankBlocks(items);
      const numbers = new Map();
      const hasHero = items.some(({ dataset }) =>
        HERO_GROUPS.includes(dataset.group));
      const parts = items.map((item) => {
        const { label, clone } = cleanSection(item, classes);
        const match = label.match(/^\s*\d+\.\s+(.+?)\s*$/);
        const blank = blanks.get(item.id);
        let comment = label.trim();

        if (blank) {
          renameBlock(clone, blank.slug);
          numbers.set(item.id, numbers.size + 1);
          comment = `${numbers.size}. ${blank.title}`;
        } else if (match) {
          numbers.set(match[1].toUpperCase(), numbers.size + 1);
          comment = `${numbers.size}. ${match[1]}`;
        }
        if (HERO_GROUPS.includes(item.dataset.group)) {
          const title = clone.querySelector("h2");
          if (title) {
            renameTag(title, "h1");
          }
        }
        return `    <!-- ${comment} -->\n${reindent(clone.outerHTML, "    ")}`;
      });

      if (!hasHero) {
        const name = escapeHtml(projectName || "Home");
        parts.unshift(`    <h1 class="visually-hidden">${name}</h1>`);
      }
      return { markup: parts.join("\n\n"), numbers };
    };

    /**
     * Builds the Google Fonts stylesheet URL for the chosen fonts.
     * @return {string} Stylesheet URL.
     */
    const fontsUrl = () => {
      const families = [...new Set(theme.fontNames())]
        .map((name) => FONTS.find((font) => font.name === name))
        .filter(Boolean)
        .map(({ name, weights }) =>
          `family=${name.replace(/\s+/g, "+")}:wght@${weights}`);
      return `https://fonts.googleapis.com/css2?${families.join("&")}` +
        "&display=swap";
    };

    /**
     * Checks the exported markup for skipped heading levels, extra h1s
     * and added photos with no alt text.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @return {!Array<string>} Issues, empty when the page passes.
     */
    const auditPage = (items) => {
      const { markup } = buildSections(items, readProject().name);
      const doc = new DOMParser().parseFromString(`<main>${markup}</main>`,
        "text/html");
      const short = (text) => {
        const clean = normalizeText(text || "");
        return clean.length > 40 ? `${clean.slice(0, 40)}...` : clean;
      };
      const headings = [...doc.querySelectorAll("h1, h2, h3, h4, h5, h6")];
      const { issues } = headings.reduce(({ issues: list, previous }, el) => {
        const level = Number(el.tagName.slice(1));
        const text = short(el.textContent);
        if (level === 1 && previous) {
          list.push(`Extra h1 "${text}". A page gets one h1.`);
        } else if (level > previous + 1) {
          list.push(`"${text}" is an h${level} after ` +
            `${previous ? `an h${previous}` : "the top of the page"}. ` +
            "Heading levels skip.");
        }
        return { issues: list, previous: level };
      }, { issues: [], previous: 0 });
      const noAlt = [...doc.querySelectorAll(
        ".add-image__media, .add-split__img")]
        .filter((img) => !(img.getAttribute("alt") || "").trim());
      if (noAlt.length) {
        issues.push(`${noAlt.length} added ` +
          `${noAlt.length === 1 ? "photo has" : "photos have"} no alt ` +
          "text. Add it in the Images tab unless the photo is decoration.");
      }
      return issues;
    };

    /**
     * Lists the accessibility check results in the Export dialog.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @return {void}
     */
    const showAudit = (items) => {
      const list = dialog.querySelector("[data-export-audit-list]");
      const issues = auditPage(items);
      const rows = (issues.length ? issues :
        ["No heading or alt text issues found."]).map((text) => {
        const li = document.createElement("li");
        li.className = issues.length ? "export__audit-item" :
          "export__audit-item export__audit-item--pass";
        li.textContent = text;
        return li;
      });
      list.replaceChildren(...rows);
    };

    /**
     * Builds the complete index.html.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @return {string} HTML document.
     */
    const buildHtml = (items) => {
      const { name, slug } = readProject();
      const { markup } = buildSections(items, name);
      const scrollLib = document.querySelector('script[src*="scroll-out"]');
      const inline = [...document.scripts].filter((script) => !script.src);
      const scrollInit = inline.find((script) =>
        script.textContent.includes("ScrollOut("));
      const nmg = inline.find((script) =>
        script.textContent.includes("ORG_SLUG"));
      const nmgMarkup = nmg.outerHTML.replace(
        /const ORG_SLUG = "[^"]*";/, `const ORG_SLUG = "${slug}";`);
      const icons = "https://fonts.googleapis.com/css2?family=" +
        "Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0";

      return [
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '  <meta charset="UTF-8">',
        '  <meta name="viewport" ' +
          'content="width=device-width, initial-scale=1.0">',
        `  <title>${escapeHtml(name ||
          (scopeOf() === "page" ? "Interior page" : "Homepage"))}</title>`,
        '  <link rel="preconnect" href="https://fonts.googleapis.com">',
        '  <link rel="preconnect" href="https://fonts.gstatic.com" ' +
          "crossorigin>",
        `  <link href="${icons}" rel="stylesheet">`,
        `  <link href="${fontsUrl()}" rel="stylesheet">`,
        `  <link rel="stylesheet" href="${fileNames.css}">`,
        "</head>",
        "<body>",
        "",
        '  <a class="skip-link" href="#main-content">' +
          "Skip to main content</a>",
        "",
        '  <main id="main-content">',
        markup,
        "  </main>",
        "",
        "  <!--Component JS-->",
        `  <script src="${fileNames.js}"></script>`,
        "",
        "  <!--ScrollOut-->",
        `  ${scrollLib.outerHTML}`,
        `  ${scrollInit.outerHTML}`,
        "",
        "  <!--NMG Placeholders-->",
        `  ${nmgMarkup}`,
        "",
        "</body>",
        "</html>",
        "",
      ].join("\n");
    };

    /**
     * Builds styles.css: base rules with the theme applied, then only the
     * blocks the picked sections use, numbered to match the HTML.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @return {string} Stylesheet text.
     */
    const buildCss = (items) => {
      const { numbers } = buildSections(items, "");
      const { css: customCss } = style.exportPlan(items);
      const blanks = blankBlocks(items);
      const emitted = new Set();
      const values = Object.entries(theme.exportValues());
      const base = values.reduce((text, [key, value]) => text.replace(
        new RegExp(`(\\n\\s*${key}:)[^;]*;`), (_, prefix) =>
          `${prefix} ${value};`), data.base);
      const blocks = items.flatMap((item) => {
        const section = item.lastElementChild;
        const hasAdded = section.classList.contains("has-add-bg") ||
          Boolean(section.querySelector('[data-uid^="n"]'));
        const blank = blanks.get(item.id);
        const names = [...(hasAdded ? [ADDED_BLOCK] : []),
          ...(blank ? [] :
            data.sections[item.dataset.exportCode || item.dataset.code] ||
            [])]
          .filter((name) => data.blocks[name] && !emitted.has(name) &&
            emitted.add(name));
        const custom = [cards.exportCss(item), images.exportCss(item),
          arrange.exportCss(item), customCss.get(item.id)]
          .filter(Boolean)
          .join("\n\n");
        if (blank) {
          const own = [data.blocks[BLANK_CSS]?.css, custom]
            .filter(Boolean)
            .join("\n\n")
            .replace(BLANK_SELECTOR, `.${blank.slug}`);
          const title = `${numbers.get(item.id)}. ${blank.title}`;
          return [
            ...names.map((name) =>
              `${cssBanner(name)}\n\n${data.blocks[name].css}\n`),
            `${cssBanner(title)}\n\n${own}\n`,
          ];
        }
        return names.map((name, index) => {
          const { numbered, css } = data.blocks[name];
          const number = numbered ? numbers.get(name) : null;
          const title = number ? `${number}. ${name}` : name;
          const extra = custom && index === names.length - 1 ?
            `\n${custom}\n` :
            "";
          return `${cssBanner(title)}\n\n${css}\n${extra}`;
        });
      });
      const titles = style.exportGlobal();

      return [base, ...blocks,
        ...(titles ? [`${cssBanner("SECTION TITLES")}\n\n${titles}\n`] : [])]
        .join("\n");
    };

    /**
     * Builds script.js with only the components the picked sections use.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @return {string} Script text.
     */
    const buildJs = (items) => {
      const components = [
        {
          hook: "[data-faq]",
          name: "initFaqAccordion",
          source: initFaqAccordion.toString().replace(EDITABLE_GUARD, ""),
          doc: [
            "Initializes an accessible FAQ accordion.",
            "@param {!HTMLElement} root Container holding the FAQ items.",
            "@param {{triggerSelector: (string|undefined),",
            "    closeOthers: (boolean|undefined)}=} config Options.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-process]",
          name: "initProcessLine",
          source: initProcessLine.toString(),
          doc: [
            "Fills the process line and number circles as the steps scroll by.",
            "@param {!HTMLElement} root The step list with data-process.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-reviews-slider]",
          name: "initReviewsSlider",
          source: initReviewsSlider.toString().replace(EDITABLE_GUARD, ""),
          doc: [
            "One-review-per-slide carousel with autoplay, dots, arrow keys,",
            "swipe and a pause toggle.",
            "@param {!HTMLElement} root Carousel with data-reviews-slider.",
            "@param {{interval: (number|undefined),",
            "    swipe: (number|undefined)}=} config Options.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-reviews-cover]",
          name: "initReviewsCover",
          source: initReviewsCover.toString().replace(EDITABLE_GUARD, ""),
          doc: [
            "Coverflow review carousel: the current card sits in front, its",
            "neighbors show dimmed behind it. Prev and next buttons, arrow",
            "keys, swipe and a click on a side card change slides.",
            "@param {!HTMLElement} root Carousel with data-reviews-cover.",
            "@param {{swipe: (number|undefined)}=} config Options.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-stagger]",
          name: "initStagger",
          source: initStagger.toString(),
          doc: [
            "Gives each revealing child a rising delay so cards fade in one",
            "after another.",
            "@param {!HTMLElement} root Group with data-stagger.",
            "@param {{step: (number|undefined)}=} config Delay step.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-hero-zoom]",
          name: "initHeroZoom",
          source: initHeroZoom.toString(),
          doc: [
            "Eases the hero photo from a slight zoom to rest once it loads.",
            "@param {!HTMLElement} root Hero with data-hero-zoom.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-services-hover]",
          name: "initServicesHover",
          source: initServicesHover.toString(),
          doc: [
            "Highlights the hovered or focused service and shows its photo.",
            "@param {!HTMLElement} root Section with data-services-hover.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-cat-tabs]",
          name: "initCatTabs",
          source: initCatTabs.toString(),
          doc: [
            "Builds one tab per data-tabs-panel from its data-tabs-name title,",
            "then wires click, arrow key, Home and End navigation.",
            "@param {!HTMLElement} root Section with data-cat-tabs.",
            "@return {{refresh: function(): void, destroy: function(): void}}",
            "    Label refresh and cleanup handles.",
          ],
        },
        {
          hook: "[data-brand-slider]",
          name: "initBrandSlider",
          source: initBrandSlider.toString(),
          doc: [
            "Duplicates the logos so the track loops without a gap, and wires",
            "the pause toggle. Skipped when the visitor prefers reduced motion.",
            "@param {!HTMLElement} root Section with data-brand-slider.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
        {
          hook: "[data-parallax]",
          name: "initParallax",
          source: initParallax.toString(),
          doc: [
            "Moves the background photo slower than the page while the",
            "section scrolls past. Skipped when the visitor prefers reduced",
            "motion.",
            "@param {!HTMLElement} root Section with data-parallax.",
            "@return {{destroy: function(): void}} Cleanup handle.",
          ],
        },
      ].filter(({ hook }) => items.some((item) => {
        const section = item.lastElementChild;
        return section.matches(hook) || section.querySelector(hook);
      }));
      const faq = components.flatMap(({ source, doc }) => [
        "  /**",
        ...doc.map((line) => `   * ${line}`),
        "   */",
        `  ${source}`,
        "",
      ]);
      const boot = components.flatMap(({ hook, name }) => [
        "    document",
        `      .querySelectorAll("${hook}")`,
        `      .forEach((root) => ${name}(root));`,
      ]);

      return [
        "(function () {",
        '  "use strict";',
        "",
        ...faq,
        "  /**",
        "   * Boots all page components.",
        "   * @return {void}",
        "   */",
        "  function initializeApp() {",
        ...boot,
        "  }",
        "",
        '  if (document.readyState === "complete") {',
        "    initializeApp();",
        "  } else {",
        '    window.addEventListener("load", initializeApp, { once: true });',
        "  }",
        "})();",
        "",
      ].join("\n");
    };

    const builders = { html: buildHtml, css: buildCss, js: buildJs };
    const HOME_FILES = {
      html: "index.html",
      css: "styles.css",
      js: "script.js",
    };

    /**
     * Names interior page files after the picked page hero's title.
     * @return {{html: string, css: string, js: string}} File names.
     */
    const pageFiles = () => {
      const page = activePage();
      if (page) {
        return { html: `${page.slug}.html`, css: `${page.slug}.css`,
          js: `${page.slug}.js` };
      }
      const title = pickedItems()
        .map((item) => item.querySelector(".page-hero__title"))
        .find(Boolean);
      const slug = (title ? title.textContent : "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "page";
      return { html: `${slug}.html`, css: `${slug}.css`, js: `${slug}.js` };
    };
    let fileNames = HOME_FILES;

    /**
     * Copies one export file.
     * @param {!HTMLElement} button The clicked Copy button.
     * @return {!Promise<void>} Resolves after feedback is shown.
     */
    const copyFile = async (button) => {
      const kind = button.dataset.export;
      const items = pickedItems();

      if (!items.length) {
        flashButton(button, "Pick a section first");
        say("Pick at least one section first");
        return;
      }
      if (!data) {
        flashButton(button, "Export data missing");
        say("Export data is missing");
        return;
      }
      if (!(await checkFresh())) {
        flashButton(button, "Reload first");
        say("Template Foundry was updated. Press Ctrl + F5, then copy again.");
        return;
      }
      await copyWithFeedback(button, builders[kind](items), "Copied",
        `${fileNames[kind]} copied`);
    };

    const folderName = dialog.querySelector("[data-folder-name]");
    const folderDesc = dialog.querySelector("[data-folder-desc]");
    const folderSave = dialog.querySelector("[data-folder-save]");
    const folderChoose = dialog.querySelector("[data-folder-choose]");
    const canPickFolder = typeof window.showDirectoryPicker === "function" &&
      typeof window.FileSystemDirectoryHandle === "function" &&
      Boolean(window.indexedDB);
    const confirmedFolders = new Set();
    let folder = null;

    /**
     * Runs one request on the saved folder store. Folder handles cannot go
     * in localStorage, so they live in IndexedDB.
     * @param {string} mode "readonly" or "readwrite".
     * @param {function(!IDBObjectStore): !IDBRequest} act Request to run.
     * @return {!Promise<*>} The request result.
     */
    const folderRequest = (mode, act) => new Promise((resolve, reject) => {
      const open = window.indexedDB.open(FOLDER_DB, 1);
      open.addEventListener("upgradeneeded", () => {
        open.result.createObjectStore(FOLDER_STORE);
      });
      open.addEventListener("error", () => reject(open.error));
      open.addEventListener("success", () => {
        const db = open.result;
        const tx = db.transaction(FOLDER_STORE, mode);
        const request = act(tx.objectStore(FOLDER_STORE));
        tx.addEventListener("complete", () => {
          db.close();
          resolve(request.result);
        });
        tx.addEventListener("abort", () => {
          db.close();
          reject(tx.error);
        });
      });
    });

    /**
     * Key for the active builder project's folder.
     * @return {string} Project id, or "default" before any project exists.
     */
    const folderKey = () => readProjects().active || "default";

    /**
     * Shows the chosen folder and the files Save will write.
     * @return {void}
     */
    const showFolder = () => {
      if (!canPickFolder) {
        folderName.textContent = "Not available in this browser";
        folderDesc.textContent = "Open Template Foundry in Edge or Chrome " +
          "to save into a folder. Copy still works.";
        folderSave.hidden = true;
        folderChoose.hidden = true;
        return;
      }
      const files = Object.values(fileNames).join(", ");
      folderSave.hidden = !folder;
      folderName.textContent = folder ? folder.name : "No folder chosen";
      folderDesc.textContent = folder ?
        `Save writes ${files} here and replaces the old ones, plus a ` +
          `${BACKUP_FILE} backup of this project.` :
        "Choose the project folder once. Save then writes all three " +
          "files into it.";
      folderChoose.textContent = folder ? "Change folder" : "Choose folder";
      if (folder) {
        folderSave.setAttribute("aria-label",
          `Save ${files} to ${folder.name}`);
      }
    };

    /**
     * Loads the folder saved for the active builder project.
     * @return {!Promise<void>} Resolves after the folder row updates.
     */
    const loadFolder = async () => {
      if (canPickFolder) {
        try {
          const saved = await folderRequest("readonly",
            (store) => store.get(folderKey()));
          folder = saved instanceof window.FileSystemDirectoryHandle ?
            saved : null;
        } catch (error) {
          folder = null;
        }
      }
      showFolder();
    };

    /**
     * Opens the folder picker and remembers the choice for this project.
     * @return {!Promise<void>} Resolves after the choice is saved.
     */
    const chooseFolder = async () => {
      try {
        folder = await window.showDirectoryPicker(
          { id: "website-builder-export", mode: "readwrite" });
      } catch (error) {
        if (error.name !== "AbortError") {
          say("That folder cannot be used. Choose another one.");
        }
        return;
      }
      confirmedFolders.delete(folderKey());
      showFolder();
      try {
        await folderRequest("readwrite",
          (store) => store.put(folder, folderKey()));
        say(`${folder.name} chosen`);
      } catch (error) {
        say(`${folder.name} chosen for now. This browser could not ` +
          "remember it.");
      }
    };

    /**
     * Writes every export file into the chosen folder, replacing old ones.
     * Asks before the first replace in each session.
     * @param {!HTMLElement} button The Save all button.
     * @return {!Promise<void>} Resolves after feedback is shown.
     */
    const saveToFolder = async (button) => {
      const items = pickedItems();
      const options = { mode: "readwrite" };

      if (!items.length) {
        flashButton(button, "Pick a section first");
        say("Pick at least one section first");
        return;
      }
      try {
        const allowed = await folder.queryPermission(options) === "granted" ||
          await folder.requestPermission(options) === "granted";
        if (!allowed) {
          flashButton(button, "No access");
          say(`Access to ${folder.name} was not allowed`);
          return;
        }
      } catch (error) {
        flashButton(button, "Folder missing");
        say(`${folder.name} was moved or deleted. Choose it again.`);
        return;
      }
      if (!data) {
        flashButton(button, "Export data missing");
        say("Export data is missing");
        return;
      }
      if (!(await checkFresh())) {
        flashButton(button, "Reload first");
        say("Template Foundry was updated. Press Ctrl + F5, then save again.");
        return;
      }

      const files = Object.entries(fileNames);
      const existing = (await Promise.all(files.map(async ([, name]) => {
        try {
          await folder.getFileHandle(name);
          return name;
        } catch (error) {
          return "";
        }
      }))).filter(Boolean);
      const key = folderKey();
      if (existing.length && !confirmedFolders.has(key) &&
        !window.confirm(`Replace ${existing.join(", ")} in ${folder.name}?`)) {
        return;
      }
      confirmedFolders.add(key);

      const writes = [
        ...files.map(([kind, name]) => [name, builders[kind](items)]),
        [BACKUP_FILE, buildBackup()],
      ];
      try {
        await Promise.all(writes.map(async ([name, contents]) => {
          const handle = await folder.getFileHandle(name, { create: true });
          const writable = await handle.createWritable();
          await writable.write(contents);
          await writable.close();
        }));
      } catch (error) {
        flashButton(button, "Save failed");
        say(`Could not save to ${folder.name}. Check the folder and try ` +
          "again.");
        return;
      }
      flashButton(button, "Saved");
      say(`${writes.map(([name]) => name).join(", ")} saved to ` +
        `${folder.name}`);
    };

    const project = readProject();
    for (const field of fields) {
      field.value = project[field.dataset.project];
    }

    dialog.addEventListener("input", ({ target }) => {
      if (!target.matches("[data-project]")) {
        return;
      }
      if (target.dataset.project === "slug") {
        const clean = target.value.toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");
        if (clean !== target.value) {
          target.value = clean;
        }
      }
      saveProject(Object.fromEntries(fields.map((field) =>
        [field.dataset.project, field.value.slice(0, 80)])));
    });

    dialog.addEventListener("click", (event) => {
      const copy = event.target.closest("[data-export]");
      if (event.target.closest("[data-folder-choose]")) {
        chooseFolder();
      } else if (event.target.closest("[data-folder-save]") && folder) {
        saveToFolder(folderSave);
      } else if (copy) {
        copyFile(copy);
      } else if (event.target.closest("[data-export-close]")) {
        dialog.close();
      }
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest('[data-action="export"]')) {
        checkData();
        checkFresh();
        say("");
        const page = scopeOf() === "page";
        fileNames = page ? pageFiles() : HOME_FILES;
        dialog.querySelector("#export-title").textContent = page ?
          `Copy your ${fileNames.html.replace(/\.html$/, "")} page files` :
          "Copy your homepage files";
        for (const [kind, file] of Object.entries(fileNames)) {
          dialog.querySelector(`[data-file-name="${kind}"]`)
            .textContent = file;
          dialog.querySelector(`[data-export="${kind}"]`)
            .setAttribute("aria-label", `Copy ${file}`);
        }
        showFolder();
        loadFolder();
        if (data) {
          showAudit(pickedItems());
        }
        dialog.showModal();
      }
    });

    const device = builder.querySelector("[data-device-dialog]");
    const frame = device.querySelector("[data-device-frame]");

    /**
     * Builds the export as one document for Phone View: CSS and JS inline,
     * a base URL so local photos resolve, and placeholders drawn locally
     * (the page's image policy blocks placeholdit, and srcdoc inherits it).
     * Links and forms are blocked so the frame never leaves the page.
     * @param {!Array<!HTMLElement>} items Picked items in order.
     * @return {string} HTML document.
     */
    const buildPreview = (items) => {
      fileNames = scopeOf() === "page" ? pageFiles() : HOME_FILES;
      const js = buildJs(items).replace(/<\/script/gi, "<\\/script");
      const blockLinks = [
        "  <style>a[href] { cursor: default; }</style>",
        "  <script>",
        '    document.addEventListener("click", (event) => {',
        '      if (event.target.closest("a[href]")) {',
        "        event.preventDefault();",
        "      }",
        "    }, true);",
        '    document.addEventListener("submit", (event) => {',
        "      event.preventDefault();",
        "    }, true);",
        "  </script>",
      ].join("\n");
      return buildHtml(items)
        .replace("<head>", () =>
          `<head>\n  <base href="${escapeHtml(document.baseURI)}">\n` +
          blockLinks)
        .replace(`<link rel="stylesheet" href="${fileNames.css}">`, () =>
          `<style>\n${buildCss(items)}\n</style>`)
        .replace(`<script src="${fileNames.js}"></script>`, () =>
          `<script>\n${js}\n</script>`)
        .replace(PLACEHOLDER_URLS, (url) => localPlaceholder(url));
    };

    document.addEventListener("click", (event) => {
      const button = event.target.closest('[data-action="device-view"]');
      if (!button) {
        return;
      }
      const items = pickedItems();
      if (!items.length || !data) {
        flashButton(button, items.length ? "Export data missing" :
          "Pick a section first");
        announceStatus(items.length ? "Export data is missing" :
          "Pick at least one section first");
        return;
      }
      frame.srcdoc = buildPreview(items);
      device.showModal();
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest('[data-action="live-preview"]');
      if (!button) {
        return;
      }
      const items = pickedItems();
      if (!items.length || !data) {
        flashButton(button, items.length ? "Export data missing" :
          "Pick a section first");
        announceStatus(items.length ? "Export data is missing" :
          "Pick at least one section first");
        return;
      }
      const blob = new Blob([buildPreview(items)], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const tab = window.open(url, "_blank");
      if (!tab) {
        flashButton(button, "Allow pop-ups");
        announceStatus("The browser blocked the new tab. Allow pop-ups.");
      }
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    });

    device.addEventListener("click", (event) => {
      const size = event.target.closest("[data-device-width]");
      if (size) {
        for (const option of device.querySelectorAll("[data-device-width]")) {
          option.setAttribute("aria-pressed", String(option === size));
        }
        device.style.setProperty("--device-width",
          `${size.dataset.deviceWidth}px`);
      } else if (event.target.closest("[data-device-close]")) {
        device.close();
      }
    });

    device.addEventListener("close", () => {
      frame.removeAttribute("srcdoc");
    });

    const canvasView = builder.querySelector("[data-canvas-device-view]");
    const canvasFrame = builder.querySelector("[data-canvas-device-frame]");
    const canvasNote = builder.querySelector("[data-canvas-device-note]");
    const deviceButtons = [
      ...builder.querySelectorAll("[data-canvas-device]")];

    /**
     * Switches the canvas between the editable desktop page and a live
     * preview frame at tablet or phone width.
     * @param {string} size "desktop" or a pixel width.
     * @return {void}
     */
    const setCanvasDevice = (size) => {
      const items = pickedItems();
      const desktop = size === "desktop" || !items.length || !data;
      for (const button of deviceButtons) {
        button.setAttribute("aria-pressed", String(desktop ?
          button.dataset.canvasDevice === "desktop" :
          button.dataset.canvasDevice === size));
      }
      builder.classList.toggle("is-device", !desktop);
      canvasView.hidden = desktop;
      if (desktop) {
        canvasFrame.removeAttribute("srcdoc");
        if (size !== "desktop") {
          announceStatus(items.length ? "Export data is missing" :
            "Add a section first");
        }
        return;
      }
      const label = size === "768" ? "Tablet" : "Mobile";
      canvasView.style.setProperty("--device-width", `${size}px`);
      canvasNote.textContent =
        `${label} preview, ${size}px. Preview only: switch to Desktop to edit.`;
      canvasFrame.srcdoc = buildPreview(items);
      window.scrollTo(0, 0);
      announceStatus(`${label} preview`);
    };
    let restyleTimer = 0;

    builder.addEventListener("click", (event) => {
      const button = event.target.closest("[data-canvas-device]");
      if (button) {
        setCanvasDevice(button.dataset.canvasDevice);
        const { canvasDevice: size } = button.dataset;
        builder.dispatchEvent(new CustomEvent("sectionfinder:device", {
          detail: { size: size === "768" ? "tablet" :
            size === "390" ? "mobile" : "desktop" },
        }));
      }
    });

    builder.addEventListener("sectionfinder:restyle", () => {
      if (!builder.classList.contains("is-device")) {
        return;
      }
      window.clearTimeout(restyleTimer);
      restyleTimer = window.setTimeout(() => {
        const items = pickedItems();
        let top = 0;
        try {
          top = canvasFrame.contentWindow.scrollY;
        } catch (error) {
          top = 0;
        }
        canvasFrame.addEventListener("load", () => {
          try {
            canvasFrame.contentWindow.scrollTo(0, top);
          } catch (error) {
            return;
          }
        }, { once: true });
        canvasFrame.srcdoc = buildPreview(items);
      }, 400);
    });

    builder.addEventListener("sectionfinder:view", () => {
      if (builder.classList.contains("is-device")) {
        setCanvasDevice("desktop");
        builder.dispatchEvent(new CustomEvent("sectionfinder:device",
          { detail: { size: "desktop" } }));
      }
    });
  }

  /**
   * Boots all page components.
   * @return {void}
   */
  /**
   * Keeps section bars and scrolled-to items just below the sticky toolbar
   * by sharing its height as --toolbar-offset.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initStickyToolbar(builder) {
    const toolbar = builder.querySelector(".builder__toolbar");
    if (!toolbar) {
      return;
    }

    /**
     * Writes the toolbar height, or zero when it is not sticky.
     * @return {void}
     */
    const sync = () => {
      const sticky = getComputedStyle(toolbar).position === "sticky";
      const height = sticky ? toolbar.getBoundingClientRect().height : 0;
      builder.style.setProperty("--toolbar-offset", `${Math.round(height)}px`);
    };

    new ResizeObserver(sync).observe(toolbar);
    window.addEventListener("resize", sync, { passive: true });
    sync();
  }

  /* ================================
     INSPECTOR
     ================================ */

  /**
   * Right-hand design panel, always open: Design (theme groups), Images and
   * Style tabs. Images and Style turn on click picking, which turns off Edit
   * Text and Arrange; turning either of those on returns to Design, so only
   * one click mode runs at once.
   * @param {!HTMLElement} builder The builder root.
   * @param {{setPicking: function(boolean): void}} images Images handle.
   * @param {{setPicking: function(boolean): void}} style Style handle.
   * @return {{setMode: function(string): void, mode: function(): string}}
   *     Mode setter and getter.
   */
  function initInspector(builder, images, style) {
    const panel = builder.querySelector("[data-inspector]");
    const tabs = [...panel.querySelectorAll("[data-inspector-tab]")];
    let mode = "design";

    /**
     * Click picking: Images picks photos; Design picks pieces to style,
     * except while Edit Text or Arrange is on.
     * @return {void}
     */
    const syncPicking = () => {
      const busy = builder.classList.contains("is-editing") ||
        builder.classList.contains("is-arranging");
      images.setPicking(mode === "images");
      style.setPicking(mode === "design" && !busy);
    };
    new MutationObserver(syncPicking).observe(builder,
      { attributes: true, attributeFilter: ["class"] });

    /**
     * Shows one tab's view and turns picking on for Images and Style.
     * @param {string} next "design", "images" or "style".
     * @return {void}
     */
    const setMode = (next) => {
      const wanted = next === "style" ? "design" : next;
      const tab = tabs.find(({ dataset }) => dataset.inspectorTab === wanted) ||
        tabs[0];
      mode = tab.dataset.inspectorTab;
      for (const item of tabs) {
        const on = item === tab;
        item.setAttribute("aria-selected", String(on));
        item.tabIndex = on ? 0 : -1;
        document.getElementById(item.getAttribute("aria-controls")).hidden =
          !on;
      }
      syncPicking();
      panel.dataset.mode = mode === "design" ? "" : mode;
      if (mode !== "design") {
        for (const [state, action] of [["is-editing", "edit-text"],
          ["is-arranging", "arrange"]]) {
          if (builder.classList.contains(state)) {
            builder.querySelector(`[data-action="${action}"]`).click();
          }
        }
      }
    };

    const toggle = panel.querySelector("[data-inspector-toggle]");

    /**
     * Opens or minimizes the bottom drawer on narrow screens. Minimized,
     * only the toggle and tabs show, so the page has room.
     * @param {boolean} open Whether the drawer shows its panels.
     * @return {void}
     */
    const setDrawer = (open) => {
      builder.classList.toggle("is-drawer-min", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.firstElementChild.textContent = open ?
        "expand_more" : "expand_less";
      toggle.querySelector("[data-inspector-toggle-label]").textContent =
        open ? "Hide panel" : "Show panel";
    };

    setDrawer(!window.matchMedia("(max-width: 64em)").matches);
    toggle.addEventListener("click", () =>
      setDrawer(builder.classList.contains("is-drawer-min")));

    panel.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-inspector-tab]");
      if (tab) {
        setMode(tab.dataset.inspectorTab);
        setDrawer(true);
      }
      if (event.target.closest("[data-design-collapse]")) {
        for (const group of panel.querySelectorAll(".design-group[open]")) {
          group.open = false;
        }
      }
    });

    panel.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(event.target.closest("[data-inspector-tab]"));
      const last = tabs.length - 1;
      let next = -1;

      if (index < 0) {
        return;
      }
      switch (event.key) {
        case "ArrowRight":
          next = index === last ? 0 : index + 1;
          break;
        case "ArrowLeft":
          next = index === 0 ? last : index - 1;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = last;
          break;
        default:
          return;
      }
      event.preventDefault();
      tabs[next].focus();
      setMode(tabs[next].dataset.inspectorTab);
    });

    builder.addEventListener("click", (event) => {
      if (mode !== "design" && event.target.closest(
        '[data-action="edit-text"], [data-action="arrange"]') &&
          (builder.classList.contains("is-editing") ||
            builder.classList.contains("is-arranging"))) {
        setMode("design");
      }
    });

    builder.classList.add("has-inspector");
    syncPicking();
    return { setMode, mode: () => (mode === "design" ? "style" : mode) };
  }

  /* ================================
     PANEL COLLAPSE
     ================================ */

  /**
   * Collapses the left (Homepage and Pages) and right (Design) panels above
   * 64em from arrow tabs on their inner edges, so the page gets the room.
   * State is a viewer preference, kept out of builds and undo.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initPanelCollapse(builder) {
    const buttons = [...builder.querySelectorAll("[data-panel-collapse]")];
    const names = { left: "left", right: "Design" };
    let saved = {};

    try {
      saved = JSON.parse(window.localStorage.getItem(PANELS_KEY)) || {};
    } catch (error) {
      saved = {};
    }

    /**
     * Collapses or expands one side.
     * @param {!HTMLButtonElement} button The side's collapse button.
     * @param {boolean} collapsed Whether the side is hidden.
     * @return {void}
     */
    const setSide = (button, collapsed) => {
      const { panelCollapse: side } = button.dataset;
      builder.classList.toggle(`is-${side}-min`, collapsed);
      button.setAttribute("aria-expanded", String(!collapsed));
      button.setAttribute("aria-label",
        `${collapsed ? "Expand" : "Collapse"} ${names[side]} panel`);
      button.title = collapsed ? "Expand panel" : "Collapse panel";
      button.firstElementChild.textContent =
        (side === "left") === collapsed ? "chevron_right" : "chevron_left";
    };

    for (const button of buttons) {
      setSide(button, saved[button.dataset.panelCollapse] === true);
      button.addEventListener("click", () => {
        const { panelCollapse: side } = button.dataset;
        const collapsed = !builder.classList.contains(`is-${side}-min`);
        setSide(button, collapsed);
        saved = { ...saved, [side]: collapsed };
        try {
          window.localStorage.setItem(PANELS_KEY, JSON.stringify(saved));
        } catch (error) {
          // Blocked storage: the state lasts until reload.
        }
      });
    }
  }

  /**
   * Toolbar Undo and Redo, plus Ctrl+Z, Ctrl+Shift+Z and Ctrl+Y outside
   * text fields. A step writes the saved values back and reloads the view,
   * so every module rebuilds from them.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initHistory(builder) {
    const undoButton = builder.querySelector('[data-action="undo"]');
    const redoButton = builder.querySelector('[data-action="redo"]');

    /**
     * Enables each button only when it has a step to take.
     * @return {void}
     */
    const sync = () => {
      const { past, future } = readHistory();
      undoButton.disabled = past.length === 0;
      redoButton.disabled = future.length === 0;
    };

    /**
     * Names the parts of the build a step touched.
     * @param {!Object} changes Step changes by storage key.
     * @return {string} Readable list, such as "text, cards".
     */
    const describe = (changes) => [...new Set(Object.keys(changes)
      .map((key) => HISTORY_LABELS[key] || "settings"))].join(", ");

    /**
     * Undoes or redoes one step, then reloads in place.
     * @param {string} direction "undo" or "redo".
     * @return {void}
     */
    const step = (direction) => {
      const { past, future } = readHistory();
      const undo = direction === "undo";
      const from = undo ? past : future;
      const entry = from.pop();

      if (!entry) {
        return;
      }
      try {
        for (const [key, { before, after }] of
          Object.entries(entry.changes)) {
          const value = undo ? before : after;
          if (value === null) {
            window.localStorage.removeItem(key);
          } else {
            window.localStorage.setItem(key, value);
          }
        }
      } catch (error) {
        showSaveState(false);
        return;
      }
      writeHistory(undo ?
        { past, future: [...future, entry] } :
        { past: [...past, entry], future });
      try {
        window.sessionStorage.setItem(UNDO_NOTE_KEY,
          `${undo ? "Undid" : "Redid"}: ${describe(entry.changes)}`);
      } finally {
        reloadKeepingView();
      }
    };

    builder.addEventListener("click", (event) => {
      const button = event.target.closest(
        '[data-action="undo"], [data-action="redo"]');
      if (button && !button.disabled) {
        step(button.dataset.action);
      }
    });

    document.addEventListener("keydown", (event) => {
      const { target } = event;
      const key = event.key.toLowerCase();
      const typing = target instanceof Element &&
        (target.isContentEditable ||
          target.matches("input, textarea, select"));
      if (!(event.ctrlKey || event.metaKey) || typing ||
          document.querySelector("dialog[open]") ||
          (key !== "z" && key !== "y")) {
        return;
      }
      event.preventDefault();
      step(key === "y" || event.shiftKey ? "redo" : "undo");
    });

    window.addEventListener("storage", sync);
    builder.addEventListener("click", () => window.setTimeout(sync, 0));
    builder.addEventListener("input", () => window.setTimeout(sync, 0));
    builder.addEventListener("change", () => window.setTimeout(sync, 0));

    try {
      const note = window.sessionStorage.getItem(UNDO_NOTE_KEY);
      window.sessionStorage.removeItem(UNDO_NOTE_KEY);
      const status = builder.querySelector("[data-save-status]");
      if (note && status) {
        status.textContent = note;
        announceStatus(note);
      }
    } catch (error) {
      showSaveState(true);
    }

    window.setTimeout(() => {
      historyState.on = true;
      sync();
    }, HISTORY_START_DELAY);
    sync();
  }

  /* ================================
     LEFT PANEL TABS
     ================================ */

  /**
   * Left panel tabs: Sections, Navigator and Page.
   * @param {!HTMLElement} builder The builder root.
   * @param {function(string): void} onChange Called with the tab name.
   * @return {{show: function(string): void}} Tab handle.
   */
  function initLeftTabs(builder, onChange) {
    const root = builder.querySelector(".left-tabs");
    const tabs = [...root.querySelectorAll("[data-left-tab]")];
    const handle = initTabs(root, {
      onChange: (panelId) => {
        const tab = tabs.find((el) =>
          el.getAttribute("aria-controls") === panelId);
        onChange(tab ? tab.dataset.leftTab : "");
      },
    });
    return {
      show(name) {
        const tab = tabs.find(({ dataset }) => dataset.leftTab === name);
        if (tab) {
          handle.activate(tab);
        }
      },
    };
  }

  /* ================================
     SECTION LIBRARY
     ================================ */

  const SECTION_MIME = "text/x-section-id";
  const THUMB_STAGE_WIDTH = 1280;
  const THUMB_MAX_HEIGHT = 200;
  const THUMB_STRIP = ["id", "data-uid", "data-style-key", "data-slot",
    "data-edit", "contenteditable", "tabindex", "aria-labelledby",
    "aria-describedby", "aria-controls", "data-image-pos"];

  /**
   * Copies a section for a library thumbnail: no ids, keys or edit hooks,
   * reveal finished, and inert so nothing inside takes focus.
   * @param {!HTMLElement} item Catalog item.
   * @return {!HTMLElement} Clean copy of the section.
   */
  function thumbCopy(item) {
    const copy = item.lastElementChild.cloneNode(true);
    for (const el of copy.querySelectorAll(
      "[data-card-tools], .card-tools, .list-add, [data-brand-clone]")) {
      el.remove();
    }
    for (const el of [copy, ...copy.querySelectorAll("*")]) {
      for (const name of THUMB_STRIP) {
        el.removeAttribute(name);
      }
      if (el.hasAttribute("data-scroll")) {
        el.setAttribute("data-scroll", "in");
      }
      el.classList.remove("is-style-selected", "is-style-box",
        "is-image-selected", "is-arrange-selected", "is-nav-selected",
        "is-nav-hover");
    }
    copy.setAttribute("aria-hidden", "true");
    copy.inert = true;
    return copy;
  }

  /**
   * Sections tab: every section as a live thumbnail, grouped, with Add and
   * Remove buttons. Thumbnails drag onto the page canvas or the Navigator.
   * @param {!HTMLElement} builder The builder root.
   * @param {{insertPick: function(!HTMLElement, number): void,
   *     removePick: function(!HTMLElement): void,
   *     scrollToItem: function(!HTMLElement): void}} handles Builder hooks.
   * @return {void}
   */
  function initLibrary(builder,
    { insertPick, removePick, scrollToItem, showScope }) {
    const items = [...builder.querySelectorAll(".catalog-item")];
    const byId = new Map(items.map((item) => [item.id, item]));
    const buttons = new Map();
    const counts = new Map();

    /**
     * Whether an item is on the page now.
     * @param {!HTMLElement} item Catalog item.
     * @return {boolean} True when picked.
     */
    const isPicked = (item) => item.classList.contains("is-picked");

    /**
     * Builds one section card.
     * @param {!HTMLElement} item Catalog item.
     * @return {!HTMLLIElement} Card.
     */
    const cardFor = (item) => {
      const card = document.createElement("li");
      const thumb = document.createElement("div");
      const meta = document.createElement("p");
      const code = document.createElement("span");
      const name = document.createElement("span");
      const button = document.createElement("button");
      card.className = "library__item";
      card.draggable = true;
      card.dataset.libraryItem = item.id;
      card.title = "Drag onto your page, or click Add";
      thumb.className = "library__thumb";
      thumb.setAttribute("aria-hidden", "true");
      meta.className = "library__meta";
      code.className = "library__code";
      code.textContent = item.dataset.code;
      name.className = "library__name";
      name.textContent = item.dataset.name;
      button.className = "library__add";
      button.type = "button";
      button.dataset.libraryAdd = item.id;
      buttons.set(item.id, button);
      meta.append(code, name);
      card.append(thumb, meta, button);
      if ("saved" in item.dataset) {
        const remove = document.createElement("button");
        const glyph = document.createElement("span");
        remove.className = "library__delete";
        remove.type = "button";
        remove.dataset.libraryDelete = item.id;
        remove.setAttribute("aria-label",
          `Delete ${item.dataset.code} ${item.dataset.name}`);
        remove.title = "Delete this section";
        glyph.className = "material-symbols-outlined";
        glyph.setAttribute("aria-hidden", "true");
        glyph.textContent = "delete";
        remove.append(glyph);
        card.append(remove);
      }
      return card;
    };

    /**
     * Draws fresh thumbnails for every card inside a group.
     * @param {!HTMLElement} group Open group.
     * @return {void}
     */
    const fillThumbs = (group) => {
      const thumbs = [...group.querySelectorAll(".library__thumb")];
      for (const thumb of thumbs) {
        const stage = document.createElement("div");
        const { libraryItem: id } =
          thumb.closest("[data-library-item]").dataset;
        stage.className = "library__stage";
        stage.append(thumbCopy(byId.get(id)));
        thumb.replaceChildren(stage);
      }
      window.requestAnimationFrame(() => {
        for (const thumb of thumbs) {
          const stage = thumb.firstElementChild;
          const scale = thumb.clientWidth / THUMB_STAGE_WIDTH;
          stage.style.transform = `scale(${scale})`;
          thumb.style.height = `${Math.min(THUMB_MAX_HEIGHT,
            Math.ceil(stage.offsetHeight * scale))}px`;
        }
      });
    };

    /**
     * Builds one collapsible group of section cards.
     * @param {string} group Group key.
     * @param {!Array<!HTMLElement>} members Items in the group.
     * @return {!HTMLDetailsElement} Group.
     */
    const groupFor = (group, members) => {
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      const name = document.createElement("span");
      const count = document.createElement("span");
      const list = document.createElement("ul");
      details.className = "library__group";
      details.dataset.libraryGroup = group;
      summary.className = "library__summary";
      name.className = "library__group-name";
      name.textContent = members[0].dataset.groupName;
      count.className = "library__count";
      counts.set(group, count);
      list.className = "library__list";
      list.setAttribute("aria-label", `${members[0].dataset.groupName} sections`);
      summary.append(name, count);
      details.append(summary);
      if (SINGLE_PICK_GROUPS.includes(group)) {
        const hint = document.createElement("p");
        hint.className = "library__hint";
        hint.textContent = "One per page. Adding another replaces it.";
        details.append(hint);
      }
      list.append(...members.map(cardFor));
      details.append(list);
      details.addEventListener("toggle", () => {
        if (details.open) {
          fillThumbs(details);
        }
      });
      return details;
    };

    for (const root of builder.querySelectorAll("[data-library]")) {
      const members = items.filter(({ dataset }) =>
        dataset.scope === root.dataset.library && !("mine" in dataset));
      const groups = [...new Set(members.map(({ dataset }) =>
        dataset.group))];
      root.replaceChildren(...groups.map((group) => groupFor(group,
        members.filter(({ dataset }) => dataset.group === group))));
    }

    /**
     * Updates Add and Remove buttons and group counts.
     * @return {void}
     */
    const syncState = () => {
      for (const [id, button] of buttons) {
        const item = byId.get(id);
        const on = isPicked(item);
        const verb = on ? "Remove" : "Add";
        button.textContent = verb;
        button.classList.toggle("library__add--on", on);
        button.setAttribute("aria-label",
          `${verb} ${item.dataset.code} ${item.dataset.name}`);
        button.closest(".library__item").classList.toggle("is-on-page", on);
      }
      for (const [group, count] of counts) {
        const total = items.filter((item) =>
          item.dataset.group === group && isPicked(item)).length;
        count.textContent = total ? `${total} on page` : "";
      }
    };

    /**
     * Returns to the editable desktop canvas when a device preview shows.
     * @return {void}
     */
    const toDesktop = () => {
      if (builder.classList.contains("is-device")) {
        builder.querySelector('[data-canvas-device="desktop"]')?.click();
      }
    };

    builder.addEventListener("click", (event) => {
      const remove = event.target.closest("[data-library-delete]");
      const create = event.target.closest('[data-action="new-section"]');
      if (create) {
        toDesktop();
        newCustomSection(create.closest("#mode-panel-pages") ? "page" :
          "home", null);
        return;
      }
      if (remove) {
        const target = byId.get(remove.dataset.libraryDelete);
        if (target && "saved" in target.dataset && window.confirm(
          `Delete ${target.dataset.name} from your library? Copies ` +
            "already on your pages stay. This can't be undone.")) {
          deleteSaved(target.id);
        } else if (target && !("saved" in target.dataset) &&
            window.confirm(`Delete ${target.dataset.name}? It ` +
            "is removed from every page. This can't be undone.")) {
          deleteCustomSection(target.id);
        }
        return;
      }
      const button = event.target.closest("[data-library-add]");
      const thumb = !button && event.target.closest(".library__thumb");
      const card = thumb && thumb.closest("[data-library-item]");
      const item = byId.get(button ? button.dataset.libraryAdd :
        card ? card.dataset.libraryItem : "");
      if (!item) {
        return;
      }
      toDesktop();
      showScope(item.dataset.scope);
      if (isPicked(item) && button) {
        removePick(item);
        return;
      }
      if (!isPicked(item)) {
        insertPick(item, Number.MAX_SAFE_INTEGER);
      }
      window.requestAnimationFrame(() => scrollToItem(item));
    });

    builder.addEventListener("dragstart", (event) => {
      const card = event.target instanceof Element &&
        event.target.closest("[data-library-item]");
      if (!card) {
        return;
      }
      event.dataTransfer.setData(SECTION_MIME, card.dataset.libraryItem);
      event.dataTransfer.setData("text/plain", card.dataset.libraryItem);
      event.dataTransfer.effectAllowed = "copyMove";
      toDesktop();
      const dragged = byId.get(card.dataset.libraryItem);
      window.setTimeout(() => showScope(dragged.dataset.scope), 0);
    });

    /**
     * Removes every drop marker.
     * @return {void}
     */
    const clearMarks = () => {
      for (const el of builder.querySelectorAll(
        ".is-drop-before, .is-drop-after, .is-drop-target")) {
        el.classList.remove("is-drop-before", "is-drop-after",
          "is-drop-target");
      }
    };

    /**
     * Finds where a drop at a pointer height lands in a canvas list.
     * @param {!HTMLElement} zone Canvas panel.
     * @param {number} y Pointer clientY.
     * @return {{kids: !Array<!HTMLElement>, index: number}} Drop slot.
     */
    const slotAt = (zone, y) => {
      const kids = [...zone.querySelectorAll(
        "[data-layout] > .catalog-item")];
      const index = kids.findIndex((el) => {
        const { top, height } = el.getBoundingClientRect();
        return y < top + height / 2;
      });
      return { kids, index: index === -1 ? kids.length : index };
    };

    for (const zone of builder.querySelectorAll(".catalog-panel--layout")) {
      const scope = zone.dataset.scope || "home";
      zone.addEventListener("dragover", (event) => {
        if (!event.dataTransfer.types.includes(SECTION_MIME)) {
          return;
        }
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        const { kids, index } = slotAt(zone, event.clientY);
        clearMarks();
        zone.classList.add("is-drop-target");
        if (kids[index]) {
          kids[index].classList.add("is-drop-before");
        } else if (kids.length) {
          kids[kids.length - 1].classList.add("is-drop-after");
        }
      });
      zone.addEventListener("dragleave", (event) => {
        if (!zone.contains(event.relatedTarget)) {
          clearMarks();
        }
      });
      zone.addEventListener("drop", (event) => {
        const item = byId.get(event.dataTransfer.getData(SECTION_MIME));
        const { kids, index } = slotAt(zone, event.clientY);
        clearMarks();
        if (!item || item.dataset.scope !== scope) {
          return;
        }
        event.preventDefault();
        const from = kids.indexOf(item);
        insertPick(item, from !== -1 && from < index ? index - 1 : index);
        window.requestAnimationFrame(() => scrollToItem(item));
      });
    }

    builder.addEventListener("dragend", clearMarks);
    builder.addEventListener("sectionfinder:picks", syncState);
    syncState();
  }

  /* ================================
     NAVIGATOR
     ================================ */

  const NAV_SKIP = "[data-card-tools], .card-tools, .list-add, " +
    "[data-brand-clone], script, template, style, br";
  const NAV_ICONS = [
    ["h1, h2, h3, h4, h5, h6", "title"],
    ["p, blockquote", "notes"],
    ["img, picture", "image"],
    [".material-symbols-outlined", "emoji_symbols"],
    ["a, button", "smart_button"],
    ["ul, ol", "format_list_bulleted"],
    ["li", "label"],
    ["section, header, article, aside, figure", "web_asset"],
    ["span, strong, em, small", "text_fields"],
  ];
  const NAV_SNIPPET = 28;
  const NAV_OPEN_KEY = "section-finder-nav-open";
  const NAV_PIECE_MIME = "text/x-nav-piece";
  const NAV_BOXES = "div, section, ul, ol, li, article, aside, figure, " +
    "header, footer, blockquote, form, fieldset";
  const NAV_OPEN_PATTERN = /^[a-z0-9-]{1,80}\|[\w~]{1,40}$/;

  /**
   * Navigator tab: a tree of every section on the page and every piece
   * inside it. Clicking a row selects that piece in the Style tab; section
   * rows drag (or Alt+Arrow) to reorder.
   * @param {!HTMLElement} builder The builder root.
   * @param {{pickedItems: function(): !Array<!HTMLElement>,
   *     insertPick: function(!HTMLElement, number): void,
   *     removePick: function(!HTMLElement): void,
   *     cards: !Object,
   *     arrange: {movePiece: function(!HTMLElement, !HTMLElement,
   *     ?HTMLElement): boolean},
   *     style: {selectElement: function(!Element): boolean,
   *     toggleHidden: function(!Element): ?boolean},
   *     inspector: {setMode: function(string): void, mode: function():
   *     string}}} handles Builder hooks.
   * @return {{onShow: function(string): void}} Tab hook.
   */
  function initNavigator(builder,
    { pickedItems, insertPick, removePick, cards, arrange, style,
      inspector }) {
    const root = builder.querySelector("[data-navigator]");
    const view = root.closest(".left-view");
    const targets = new WeakMap();
    const tree = document.createElement("ul");
    let expanded = new Set();
    let dragPiece = null;

    try {
      const open = JSON.parse(window.sessionStorage.getItem(NAV_OPEN_KEY));
      window.sessionStorage.removeItem(NAV_OPEN_KEY);
      if (Array.isArray(open)) {
        expanded = new Set(open.filter((key) => typeof key === "string" &&
          NAV_OPEN_PATTERN.test(key)).slice(0, 200));
      }
    } catch (error) {
      expanded = new Set();
    }

    /**
     * Names a row for the open set: item id and piece uid.
     * @param {!Element} el Piece.
     * @return {string} Key such as "v-about-split|4".
     */
    const openKey = (el) =>
      `${el.closest(".catalog-item")?.id || ""}|${el.dataset.uid || ""}`;
    let selectedEl = null;
    let dirty = true;

    tree.className = "navigator__tree";
    tree.setAttribute("role", "tree");
    tree.setAttribute("aria-label", "Page structure");

    /**
     * Lists the children of a piece that the tree shows.
     * @param {!Element} el Piece.
     * @return {!Array<!Element>} Child pieces.
     */
    const kidsOf = (el) => [...el.children]
      .filter((kid) => !kid.matches(NAV_SKIP) &&
        !kid.hasAttribute("data-style-hidden"));

    /**
     * Names a piece by its first class, or its tag.
     * @param {!Element} el Piece.
     * @return {string} Name.
     */
    const nameOf = (el) => [...el.classList].find((name) =>
      !name.startsWith("is-")) || el.tagName.toLowerCase();

    /**
     * Short text preview for pieces without child elements.
     * @param {!Element} el Piece.
     * @return {string} Snippet, or an empty string.
     */
    const snippetOf = (el) => {
      if (el.matches("img")) {
        return el.getAttribute("alt") || "";
      }
      if (el.matches(".material-symbols-outlined") || el.children.length) {
        return "";
      }
      const text = normalizeText(el.textContent || "");
      return text.length > NAV_SNIPPET ?
        `${text.slice(0, NAV_SNIPPET)}...` : text;
    };

    /**
     * Builds one tree row.
     * @param {!Element} el Piece (or section) this row stands for.
     * @param {number} level Tree depth, 1 for sections.
     * @param {?HTMLElement} item Catalog item for section rows.
     * @return {!HTMLLIElement} Tree item.
     */
    const nodeFor = (el, level, item = null) => {
      const node = document.createElement("li");
      const row = document.createElement("div");
      const toggle = document.createElement("span");
      const icon = document.createElement("span");
      const name = document.createElement("span");
      const snippet = document.createElement("span");
      const remove = document.createElement("button");
      const removeIcon = document.createElement("span");
      const hasKids = kidsOf(el).length > 0;
      node.className = "navigator__node";
      node.setAttribute("role", "treeitem");
      node.setAttribute("aria-level", String(level));
      node.setAttribute("aria-selected", "false");
      node.tabIndex = -1;
      row.className = "navigator__row";
      row.style.setProperty("--level", String(level - 1));
      toggle.className = "navigator__toggle material-symbols-outlined";
      toggle.setAttribute("aria-hidden", "true");
      toggle.textContent = hasKids ? "chevron_right" : "";
      icon.className = "navigator__icon material-symbols-outlined";
      icon.setAttribute("aria-hidden", "true");
      name.className = "navigator__name";
      snippet.className = "navigator__snippet";
      if (item) {
        node.classList.add("navigator__node--section");
        node.draggable = true;
        node.dataset.navItem = item.id;
        icon.textContent = "view_agenda";
        name.textContent = `${item.dataset.code} ${item.dataset.name}`;
      } else {
        node.draggable = !el.matches(ARRANGE_SKIP);
        const match = NAV_ICONS.find(([selector]) => el.matches(selector));
        icon.textContent = match ? match[1] : "crop_square";
        name.textContent = nameOf(el);
        snippet.textContent = snippetOf(el);
      }
      if (hasKids) {
        node.setAttribute("aria-expanded", "false");
      }
      const label = item ? name.textContent :
        [name.textContent, snippet.textContent].filter(Boolean).join(" ");
      remove.className = "navigator__delete";
      remove.type = "button";
      remove.tabIndex = -1;
      remove.title = item ? "Remove from page" : "Delete";
      remove.setAttribute("aria-label", `${remove.title}: ${label}`);
      removeIcon.className = "material-symbols-outlined";
      removeIcon.setAttribute("aria-hidden", "true");
      removeIcon.textContent = "delete";
      remove.append(removeIcon);
      row.append(toggle, icon, name, snippet);
      if (!item && !el.matches(ARRANGE_SKIP)) {
        const wrap = document.createElement("button");
        const wrapIcon = document.createElement("span");
        wrap.className = "navigator__wrap";
        wrap.type = "button";
        wrap.tabIndex = -1;
        wrap.title = "Wrap in div (W)";
        wrap.setAttribute("aria-label", `Wrap in div: ${label}`);
        wrapIcon.className = "material-symbols-outlined";
        wrapIcon.setAttribute("aria-hidden", "true");
        wrapIcon.textContent = "select_all";
        wrap.append(wrapIcon);
        row.append(wrap);
      }
      row.append(remove);
      node.append(row);
      targets.set(node, el);
      if (expanded.has(openKey(el))) {
        setOpen(node, true);
      }
      return node;
    };

    /**
     * Opens or closes a row, building its children on first open.
     * @param {!HTMLLIElement} node Tree item.
     * @param {boolean} open New state.
     * @return {void}
     */
    function setOpen(node, open) {
      if (!node.hasAttribute("aria-expanded")) {
        return;
      }
      const el = targets.get(node);
      const level = Number(node.getAttribute("aria-level")) + 1;
      node.setAttribute("aria-expanded", String(open));
      node.querySelector(".navigator__toggle").textContent =
        open ? "expand_more" : "chevron_right";
      node.querySelector(":scope > ul")?.remove();
      if (open) {
        const group = document.createElement("ul");
        group.className = "navigator__group";
        group.setAttribute("role", "group");
        group.append(...kidsOf(el).map((kid) => nodeFor(kid, level)));
        node.append(group);
      }
      const key = openKey(el);
      expanded = new Set(open ? [...expanded, key] :
        [...expanded].filter((one) => one !== key));
    }

    /**
     * Rows in visual order.
     * @return {!Array<!HTMLLIElement>} Tree items.
     */
    const rows = () => [...tree.querySelectorAll('[role="treeitem"]')];

    /**
     * Makes one row the tab stop.
     * @param {!HTMLLIElement} node Tree item.
     * @return {void}
     */
    const focusRow = (node) => {
      for (const row of rows()) {
        row.tabIndex = row === node ? 0 : -1;
      }
      node.focus();
    };

    /**
     * Scrolls a piece into view below the sticky toolbar.
     * @param {!Element} el Piece.
     * @return {void}
     */
    const reveal = (el) => {
      const { top, bottom } = el.getBoundingClientRect();
      const offset = parseFloat(
        builder.style.getPropertyValue("--toolbar-offset")) || 0;
      if (top >= offset && bottom <= window.innerHeight) {
        return;
      }
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: top + window.scrollY - offset - 24,
        behavior: reduce ? "auto" : "smooth",
      });
    };

    /**
     * Selects a row: outlines its piece, scrolls to it and opens it in the
     * Style tab (unless the Images tab is open).
     * @param {!HTMLLIElement} node Tree item.
     * @return {void}
     */
    const select = (node) => {
      const el = targets.get(node);
      for (const row of tree.querySelectorAll('[aria-selected="true"]')) {
        row.setAttribute("aria-selected", "false");
      }
      node.setAttribute("aria-selected", "true");
      selectedEl?.classList.remove("is-nav-selected");
      selectedEl = el;
      el.classList.add("is-nav-selected");
      if (inspector.mode() !== "images") {
        inspector.setMode("style");
        style.selectElement(el);
      }
      reveal(el);
    };

    /**
     * Rebuilds the tree from the sections on the page.
     * @return {void}
     */
    const render = () => {
      const items = pickedItems();
      dirty = false;
      if (!items.length) {
        const empty = document.createElement("p");
        empty.className = "navigator__empty";
        empty.textContent = "No sections on this page yet. Add some from " +
          "the Sections tab.";
        root.replaceChildren(empty);
        return;
      }
      tree.replaceChildren(...items.map((item) =>
        nodeFor(item.lastElementChild, 1, item)));
      tree.firstElementChild.tabIndex = 0;
      root.replaceChildren(tree);
      const row = selectedEl &&
        rows().find((one) => targets.get(one) === selectedEl);
      if (row) {
        row.setAttribute("aria-selected", "true");
        for (const one of rows()) {
          one.tabIndex = one === row ? 0 : -1;
        }
        window.requestAnimationFrame(() => {
          let pane = root.parentElement;
          while (pane && pane.scrollHeight <= pane.clientHeight) {
            pane = pane.parentElement;
          }
          if (!pane || pane === document.documentElement ||
              pane === document.body) {
            return;
          }
          const box = pane.getBoundingClientRect();
          const { top, bottom } = row.firstElementChild
            .getBoundingClientRect();
          if (top < box.top || bottom > box.bottom) {
            pane.scrollTop += top - box.top - box.height / 2;
          }
        });
      }
    };

    /**
     * Follows a piece picked on the page: opens the rows above it and
     * marks its row, without taking focus from the page.
     * @param {!Element} el Picked piece.
     * @return {void}
     */
    const follow = (el) => {
      const item = el.closest(".catalog-item");
      if (!item || el === selectedEl) {
        return;
      }
      selectedEl?.classList.remove("is-nav-selected");
      selectedEl = el;
      for (let box = el.parentElement; box && item.contains(box) &&
        box !== item; box = box.parentElement) {
        expanded.add(openKey(box));
      }
      refresh();
    };

    /**
     * Rebuilds now when the tab shows, or later when it next opens.
     * @return {void}
     */
    const refresh = () => {
      if (view.hidden) {
        dirty = true;
      } else {
        render();
      }
    };

    /**
     * Moves a section row one step up or down.
     * @param {!HTMLLIElement} node Section row.
     * @param {number} step -1 or 1.
     * @return {void}
     */
    const moveSection = (node, step) => {
      const ids = pickedItems().map(({ id }) => id);
      const item = pickedItems().find(({ id }) => id === node.dataset.navItem);
      const index = ids.indexOf(node.dataset.navItem);
      if (!item || index + step < 0 || index + step >= ids.length) {
        return;
      }
      insertPick(item, index + step);
      tree.querySelector(`[data-nav-item="${CSS.escape(item.id)}"]`)
        ?.focus();
    };

    /**
     * Keeps open rows open across the reload some deletes need.
     * @return {void}
     */
    const rememberOpen = () => {
      try {
        window.sessionStorage.setItem(NAV_OPEN_KEY,
          JSON.stringify([...expanded]));
      } catch (error) {
        return;
      }
    };

    /**
     * Wraps a piece row in a new Div block (saved, then the page reloads).
     * @param {!HTMLLIElement} node Tree item.
     * @return {void}
     */
    const wrapRow = (node) => {
      const piece = targets.get(node);
      if (!piece || node.dataset.navItem) {
        return;
      }
      for (let box = piece.parentElement; box && box.dataset.uid !==
        undefined; box = box.parentElement) {
        expanded.add(openKey(box));
      }
      const wrap = arrange.wrapPiece(piece);
      if (!wrap) {
        announceStatus("That piece can't be wrapped");
        return;
      }
      const key = `${piece.closest(".catalog-item").id}|${wrap}`;
      expanded.add(key);
      rememberOpen();
      reloadKeepingView({ select: key });
    };

    /**
     * Deletes a row's section or piece. Sections leave the page. Added
     * pieces are removed; pieces with siblings are deleted like Arrange;
     * any other piece is hidden (or put back) like the Edit Text trash.
     * @param {!HTMLLIElement} node Tree item.
     * @return {void}
     */
    const deleteRow = (node) => {
      const el = targets.get(node);
      const label = node.querySelector(".navigator__name").textContent;
      const list = rows();
      const at = list.indexOf(node);
      const after = list[at + 1] || list[at - 1];
      if (node.dataset.navItem) {
        const item = pickedItems().find(({ id }) =>
          id === node.dataset.navItem);
        if (!item || ("mine" in item.dataset && !window.confirm(
          `Remove ${label}? Your own sections are deleted when they are ` +
            "on no page."))) {
          return;
        }
        removePick(item);
        render();
        rows()[0]?.focus();
        announceStatus(`${label} removed from the page`);
        return;
      }
      if (/^n\d+_0$/.test(el.dataset.uid || "") ||
          cards.canRemove(el)) {
        announceStatus(`Deleting ${label}`);
        selectedEl?.classList.remove("is-nav-selected");
        rememberOpen();
        if (!cards.removeAdded(el)) {
          cards.changePiece(el, "remove");
        }
        return;
      }
      if (style.toggleHidden(el) === null) {
        announceStatus(`${label} can't be deleted here`);
        return;
      }
      el.classList.remove("is-nav-selected", "is-nav-hover");
      render();
      const next = after && targets.get(after);
      const again = next && rows().find((row) => targets.get(row) === next);
      (again || rows()[0])?.focus();
      announceStatus(`${label} deleted`);
    };

    tree.addEventListener("click", (event) => {
      const node = event.target.closest('[role="treeitem"]');
      if (!node) {
        return;
      }
      if (event.target.closest(".navigator__delete")) {
        event.stopPropagation();
        deleteRow(node);
        return;
      }
      if (event.target.closest(".navigator__wrap")) {
        event.stopPropagation();
        wrapRow(node);
        return;
      }
      if (event.target.closest(".navigator__toggle")) {
        setOpen(node, node.getAttribute("aria-expanded") !== "true");
        focusRow(node);
        return;
      }
      focusRow(node);
      select(node);
    });

    tree.addEventListener("dblclick", (event) => {
      const node = event.target.closest('[role="treeitem"]');
      if (node) {
        setOpen(node, node.getAttribute("aria-expanded") !== "true");
      }
    });

    tree.addEventListener("keydown", (event) => {
      const node = event.target.closest('[role="treeitem"]');
      if (!node) {
        return;
      }
      const list = rows();
      const index = list.indexOf(node);
      const open = node.getAttribute("aria-expanded") === "true";
      let next = null;

      if (event.altKey && node.dataset.navItem &&
          (event.key === "ArrowUp" || event.key === "ArrowDown")) {
        event.preventDefault();
        moveSection(node, event.key === "ArrowUp" ? -1 : 1);
        return;
      }
      if (event.altKey && !node.dataset.navItem &&
          (event.key === "ArrowUp" || event.key === "ArrowDown")) {
        event.preventDefault();
        const piece = targets.get(node);
        const siblings = [...piece.parentElement.children]
          .filter((kid) => kid.dataset.uid !== undefined &&
            !kid.matches(NAV_SKIP));
        const at = siblings.indexOf(piece);
        const up = event.key === "ArrowUp";
        if (up ? at > 0 : at < siblings.length - 1) {
          placePiece(piece, piece.parentElement,
            up ? siblings[at - 1] : siblings[at + 2] || null);
        }
        return;
      }
      if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        deleteRow(node);
        return;
      }
      if ((event.key === "w" || event.key === "W") && !event.ctrlKey &&
          !event.metaKey && !event.altKey && !node.dataset.navItem) {
        event.preventDefault();
        wrapRow(node);
        return;
      }
      switch (event.key) {
        case "ArrowDown":
          next = list[index + 1];
          break;
        case "ArrowUp":
          next = list[index - 1];
          break;
        case "ArrowRight":
          if (node.hasAttribute("aria-expanded") && !open) {
            setOpen(node, true);
          } else if (open) {
            next = node.querySelector('[role="treeitem"]');
          }
          break;
        case "ArrowLeft":
          if (open) {
            setOpen(node, false);
          } else {
            next = node.parentElement.closest('[role="treeitem"]');
          }
          break;
        case "Home":
          next = list[0];
          break;
        case "End":
          next = list[list.length - 1];
          break;
        case "Enter":
        case " ":
          select(node);
          break;
        default:
          return;
      }
      event.preventDefault();
      if (next) {
        focusRow(next);
      }
    });

    tree.addEventListener("mouseover", (event) => {
      const node = event.target.closest('[role="treeitem"]');
      for (const el of builder.querySelectorAll(".is-nav-hover")) {
        el.classList.remove("is-nav-hover");
      }
      if (node) {
        targets.get(node).classList.add("is-nav-hover");
      }
    });

    tree.addEventListener("mouseleave", () => {
      for (const el of builder.querySelectorAll(".is-nav-hover")) {
        el.classList.remove("is-nav-hover");
      }
    });

    /**
     * Finds where a dragged piece would land on a row: in front of it,
     * after it, or inside it (middle of a box row, or a section row).
     * @param {!HTMLLIElement} node Row under the pointer.
     * @param {number} y Pointer clientY.
     * @return {?{node: !HTMLLIElement, where: string, parent: !HTMLElement,
     *     before: ?HTMLElement}} Drop spot, or null when not allowed.
     */
    const pieceSpot = (node, y) => {
      const piece = targets.get(dragPiece);
      const el = targets.get(node);
      const item = piece && piece.closest(".catalog-item");
      if (!piece || !el || el.closest(".catalog-item") !== item ||
          piece.contains(el)) {
        return null;
      }
      const { top, height } = node.firstElementChild.getBoundingClientRect();
      const ratio = (y - top) / height;
      const box = el.matches(NAV_BOXES);
      const section = el === item.lastElementChild;
      const where = section || (box && ratio > 0.2 && ratio < 0.8) ?
        "into" : ratio < 0.5 ? "before" : "after";
      if (section) {
        const first = [...el.children].find((kid) =>
          kid.dataset.uid !== undefined && kid !== piece) || null;
        return { node, where, parent: el, before: first };
      }
      if (where === "into") {
        return { node, where, parent: el, before: null };
      }
      const next = [...el.parentElement.children].slice(
        [...el.parentElement.children].indexOf(el) + 1)
        .find((kid) => kid.dataset.uid !== undefined && kid !== piece) ||
        null;
      return {
        node,
        where,
        parent: el.parentElement,
        before: where === "before" ? el : next,
      };
    };

    /**
     * Moves a piece and redraws the tree with it selected.
     * @param {!HTMLElement} piece Piece.
     * @param {!HTMLElement} parent New parent.
     * @param {?HTMLElement} before Sibling to land in front of, or null.
     * @return {void}
     */
    const placePiece = (piece, parent, before) => {
      if (!arrange.movePiece(piece, parent, before)) {
        announceStatus("That piece can't move there");
        return;
      }
      for (let box = parent; box && box.dataset.uid !== undefined;
        box = box.parentElement) {
        expanded.add(openKey(box));
      }
      render();
      const row = rows().find((one) => targets.get(one) === piece);
      if (row) {
        focusRow(row);
        select(row);
      }
      announceStatus(`Moved ${nameOf(piece)}`);
    };

    tree.addEventListener("dragstart", (event) => {
      const row = event.target instanceof Element &&
        event.target.closest('[role="treeitem"]');
      if (row && !row.dataset.navItem) {
        event.stopPropagation();
        dragPiece = row;
        event.dataTransfer.setData(NAV_PIECE_MIME, "1");
        event.dataTransfer.setData("text/plain", nameOf(targets.get(row)));
        event.dataTransfer.effectAllowed = "move";
        return;
      }
      const node = row;
      if (!node) {
        return;
      }
      event.stopPropagation();
      event.dataTransfer.setData(SECTION_MIME, node.dataset.navItem);
      event.dataTransfer.setData("text/plain", node.dataset.navItem);
      event.dataTransfer.effectAllowed = "move";
    });

    /**
     * Finds the drop slot among section rows at a pointer height.
     * @param {number} y Pointer clientY.
     * @return {{kids: !Array<!HTMLLIElement>, index: number}} Drop slot.
     */
    const slotAt = (y) => {
      const kids = [...tree.querySelectorAll(":scope > [data-nav-item]")];
      const index = kids.findIndex((node) => {
        const { top, height } = node.firstElementChild
          .getBoundingClientRect();
        return y < top + height / 2;
      });
      return { kids, index: index === -1 ? kids.length : index };
    };

    /**
     * Clears the row drop markers.
     * @return {void}
     */
    const clearMarks = () => {
      for (const node of tree.querySelectorAll(
        ".is-drop-before, .is-drop-after, .is-drop-into")) {
        node.classList.remove("is-drop-before", "is-drop-after",
          "is-drop-into");
      }
    };

    root.addEventListener("dragover", (event) => {
      if (dragPiece && event.dataTransfer.types.includes(NAV_PIECE_MIME)) {
        const node = event.target instanceof Element &&
          event.target.closest('[role="treeitem"]');
        const spot = node && pieceSpot(node, event.clientY);
        clearMarks();
        if (spot) {
          event.preventDefault();
          event.dataTransfer.dropEffect = "move";
          spot.node.classList.add(`is-drop-${spot.where}`);
        }
        return;
      }
      if (!event.dataTransfer.types.includes(SECTION_MIME) ||
          !tree.isConnected) {
        return;
      }
      event.preventDefault();
      const { kids, index } = slotAt(event.clientY);
      clearMarks();
      if (kids[index]) {
        kids[index].classList.add("is-drop-before");
      } else if (kids.length) {
        kids[kids.length - 1].classList.add("is-drop-after");
      }
    });

    root.addEventListener("dragleave", (event) => {
      if (!root.contains(event.relatedTarget)) {
        clearMarks();
      }
    });

    root.addEventListener("drop", (event) => {
      if (dragPiece) {
        const node = event.target instanceof Element &&
          event.target.closest('[role="treeitem"]');
        const spot = node && pieceSpot(node, event.clientY);
        const piece = targets.get(dragPiece);
        clearMarks();
        dragPiece = null;
        if (spot) {
          event.preventDefault();
          placePiece(piece, spot.parent, spot.before);
        }
        return;
      }
      const id = event.dataTransfer.getData(SECTION_MIME);
      const item = builder.querySelector(`.catalog-item#${CSS.escape(id)}`);
      const { kids, index } = slotAt(event.clientY);
      clearMarks();
      if (!item || item.dataset.scope !== (builder.dataset.scope || "home")) {
        return;
      }
      event.preventDefault();
      const from = kids.findIndex(({ dataset }) => dataset.navItem === id);
      insertPick(item, from !== -1 && from < index ? index - 1 : index);
    });

    root.addEventListener("dragend", () => {
      dragPiece = null;
      clearMarks();
    });
    builder.addEventListener("sectionfinder:picks", refresh);
    builder.addEventListener("sectionfinder:view", refresh);
    builder.addEventListener("sectionfinder:select", ({ detail }) => {
      if (detail && detail.el instanceof Element) {
        follow(detail.el);
      }
    });

    return {
      onShow(name) {
        if (name === "navigator" && dirty) {
          render();
        }
      },
    };
  }

  /* ================================
     MY SECTIONS (BLANK SECTIONS)
     ================================ */

  /**
   * Reads the blank sections the user created, keeping only valid ones.
   * @return {!Array<{id: string, scope: string, name: string}>} Sections.
   */
  function readCustom() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(CUSTOM_KEY));
      return Array.isArray(saved) ?
        saved.filter((record) => isPlainObject(record) &&
          /^my-\d{1,4}$/.test(record.id) &&
          (record.scope === "home" || record.scope === "page") &&
          typeof record.name === "string" && record.name.length <= 80 &&
          (record.base === undefined ||
            (typeof record.base === "string" &&
              BASE_ID_PATTERN.test(record.base))) &&
          (record.group === undefined ||
            (typeof record.group === "string" &&
              GROUP_PATTERN.test(record.group))))
          .slice(0, CUSTOM_LIMIT) :
        [];
    } catch (error) {
      return [];
    }
  }

  /**
   * Saves the blank section list.
   * @param {!Array<!Object>} list Sections.
   * @return {void}
   */
  function saveCustom(list) {
    try {
      storeItem(CUSTOM_KEY, JSON.stringify(list));
    } catch (error) {
      return;
    }
  }

  /**
   * Builds a catalog item for every saved blank section, so every other
   * module treats it like a prebuilt section. Runs before initCards.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initCustomSections(builder) {
    const template = document.querySelector("template[data-custom-section]");
    if (!template) {
      return;
    }
    const used = new Set([...Object.values(PICK_KEYS).flatMap(readPicks),
      ...readPages().list.flatMap(({ picks }) => picks)]);
    const all = readCustom();
    const kept = all.filter(({ id }) => used.has(id));
    if (kept.length < all.length) {
      saveCustom(kept);
      clearSectionEdits(all.filter(({ id }) => !used.has(id))
        .map(({ id }) => id));
    }
    kept.forEach(({ id, scope, name, base, group }, index) => {
      const blank = scope === "page" ? "page-custom" : "custom";
      const panel = group && builder.querySelector(`#panel-${group}`);
      const source = base && sourceOf(base);
      const node = source ? cloneItem(source, id) :
        template.content.firstElementChild.cloneNode(true);
      const code = `M${index + 1}`;
      node.id = id;
      node.dataset.group = panel ? group : blank;
      node.dataset.exportCode = !source || CUSTOM_BASES.includes(base) ?
        "M" : source.dataset.exportCode || source.dataset.code;
      node.dataset.base = source ? base : CUSTOM_TEMPLATE;
      node.dataset.mine = "";
      if (panel) {
        node.dataset.groupName = groupNameOf(panel);
      }
      labelItem(node, code, name);
      (panel || builder.querySelector(`#panel-${blank}`)).append(node);
    });
  }

  /**
   * Finds the markup a saved section is built from: a catalog item in
   * index.html, or a blank section template (CUSTOM_TEMPLATE is the
   * older one with a heading, CUSTOM_BARE an empty section).
   * @param {string} base Item id, CUSTOM_TEMPLATE or CUSTOM_BARE.
   * @return {?HTMLElement} Source catalog item, or null.
   */
  function sourceOf(base) {
    if (CUSTOM_BASES.includes(base)) {
      return document.querySelector(base === CUSTOM_BARE ?
        "template[data-custom-section-bare]" :
        "template[data-custom-section]")
        ?.content.firstElementChild || null;
    }
    const item = document.getElementById(base);
    return item && item.matches(".catalog-item") && !("mine" in item.dataset) &&
      !("saved" in item.dataset) ? item : null;
  }

  /**
   * Copies a catalog item under a new id. Ids inside get the new id as a
   * suffix (and labels, controls and for attributes follow), so a copy
   * and its source can share a page.
   * @param {!HTMLElement} source Catalog item.
   * @param {string} id New item id.
   * @return {!HTMLElement} The copy.
   */
  function cloneItem(source, id) {
    const node = source.cloneNode(true);
    const renamed = new Map();
    node.id = id;
    for (const el of node.querySelectorAll("[id]")) {
      renamed.set(el.id, `${el.id}-${id}`);
      el.id = `${el.id}-${id}`;
    }
    for (const attr of ["aria-labelledby", "aria-describedby",
      "aria-controls", "for"]) {
      for (const el of node.querySelectorAll(`[${attr}]`)) {
        el.setAttribute(attr, el.getAttribute(attr).split(/\s+/)
          .map((token) => renamed.get(token) || token).join(" "));
      }
    }
    for (const input of node.querySelectorAll(".catalog-item__check")) {
      input.checked = false;
    }
    return node;
  }

  /**
   * Sets a catalog item's code and name in its data and item bar.
   * @param {!HTMLElement} node Catalog item.
   * @param {string} code Short code.
   * @param {string} name Display name.
   * @return {void}
   */
  function labelItem(node, code, name) {
    node.dataset.code = code;
    node.dataset.name = name;
    node.querySelector(".catalog-item__code").textContent = code;
    node.querySelector(".catalog-item__label").textContent = name;
    for (const button of node.querySelectorAll("[data-move]")) {
      button.setAttribute("aria-label",
        `Move ${code} ${name} ${button.dataset.move}`);
    }
  }

  /**
   * Reads a group panel's display name.
   * @param {!HTMLElement} panel Catalog panel.
   * @return {string} Group name.
   */
  function groupNameOf(panel) {
    const first = panel.querySelector(".catalog-item:not([data-mine])");
    return first ? first.dataset.groupName :
      panel.querySelector(".catalog-panel__title")?.textContent.trim() || "";
  }

  /* ================================
     SAVED SECTIONS (MY LIBRARY)
     ================================ */

  /**
   * Parses and validates a saved section list.
   * @param {?string} text Stored JSON.
   * @return {!Array<{id: string, name: string, group: string, scope: string,
   *     base: string, data: !Object<string, !Object>}>} Saved sections.
   */
  function parseSaved(text) {
    try {
      const saved = JSON.parse(text);
      return Array.isArray(saved) ?
        saved.filter((record) => isPlainObject(record) &&
          SAVED_ID_PATTERN.test(record.id) &&
          typeof record.name === "string" && record.name.trim() &&
          record.name.length <= 80 &&
          typeof record.group === "string" &&
          GROUP_PATTERN.test(record.group) &&
          (record.scope === "home" || record.scope === "page") &&
          typeof record.base === "string" &&
          BASE_ID_PATTERN.test(record.base) &&
          isPlainObject(record.data))
          .map((record) => ({ ...record, data: Object.fromEntries(
            Object.entries(record.data).filter(([key, value]) =>
              [...ITEM_KEYS, STYLE_KEY].includes(key) &&
              (key === STYLE_KEY ? isPlainObject(value) :
                value !== null && value !== undefined))) }))
          .slice(0, SAVED_LIMIT) :
        [];
    } catch (error) {
      return [];
    }
  }

  /**
   * Reads the saved section library. It is shared by every project.
   * @return {!Array<!Object>} Saved sections.
   */
  function readSaved() {
    return parseSaved(readRaw(SAVED_KEY));
  }

  /**
   * Saves the section library. Returns false when it is too large.
   * @param {!Array<!Object>} list Saved sections.
   * @return {boolean} True when stored.
   */
  function saveSaved(list) {
    const text = JSON.stringify(list);
    if (text.length > SAVED_MAX_LENGTH * SAVED_LIMIT) {
      return false;
    }
    try {
      window.localStorage.setItem(SAVED_KEY, text);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Copies one section's saved edits, keyed without its id.
   * @param {string} id Item id.
   * @return {!Object<string, *>} Edits by storage key. Style entries are
   *     keyed by the part after "id:".
   */
  function copyItemData(id) {
    const data = {};
    for (const key of [...ITEM_KEYS, STYLE_KEY]) {
      let saved = null;
      try {
        saved = JSON.parse(readRaw(key));
      } catch (error) {
        saved = null;
      }
      if (!isPlainObject(saved)) {
        continue;
      }
      if (key !== STYLE_KEY) {
        if (id in saved) {
          data[key] = saved[id];
        }
        continue;
      }
      const prefix = `${id}:`;
      const mine = Object.entries(saved)
        .filter(([name]) => name.startsWith(prefix))
        .map(([name, value]) => [name.slice(prefix.length), value]);
      if (mine.length) {
        data[key] = Object.fromEntries(mine);
      }
    }
    return data;
  }

  /**
   * Turns id-free edits back into storage entries for one item.
   * @param {!Object<string, *>} data Edits from copyItemData.
   * @param {string} id Item id.
   * @return {!Object<string, !Object>} Entries by storage key.
   */
  function itemDataFor(data, id) {
    return Object.fromEntries(Object.entries(data).map(([key, value]) =>
      [key, key === STYLE_KEY ?
        Object.fromEntries(Object.entries(value).map(([name, entry]) =>
          [`${id}:${name}`, entry])) :
        { [id]: value }]));
  }

  /**
   * Writes entries straight to storage when they differ, without undo
   * history. Used to show saved sections' edits in the library.
   * @param {!Object<string, !Object>} entries Entries by storage key.
   * @return {void}
   */
  function seedItemData(entries) {
    for (const [key, values] of Object.entries(entries)) {
      let saved = null;
      try {
        saved = JSON.parse(readRaw(key));
      } catch (error) {
        saved = null;
      }
      const base = isPlainObject(saved) ? saved : {};
      const changed = Object.entries(values).some(([name, value]) =>
        JSON.stringify(base[name]) !== JSON.stringify(value));
      if (changed) {
        try {
          window.localStorage.setItem(key,
            JSON.stringify({ ...base, ...values }));
        } catch (error) {
          return;
        }
      }
    }
  }

  /**
   * Builds a catalog item for every saved section in its chosen group, so
   * the Sections library shows it. Adding one places a copy (an M item).
   * Runs before initCards.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initSavedSections(builder) {
    readSaved().forEach(({ id, name, group, base, data }, index) => {
      const panel = builder.querySelector(`#panel-${group}`);
      const source = sourceOf(base);
      if (!panel || !source) {
        return;
      }
      const node = cloneItem(source, id);
      node.dataset.group = group;
      node.dataset.groupName = groupNameOf(panel);
      node.dataset.exportCode = CUSTOM_BASES.includes(base) ? "M" :
        source.dataset.exportCode || source.dataset.code;
      node.dataset.base = base;
      node.dataset.saved = "";
      labelItem(node, `Saved ${index + 1}`, name);
      seedItemData(itemDataFor(data, id));
      panel.append(node);
    });
  }

  /**
   * Adds saved sections from a backup to the library, skipping ones it
   * already has and renumbering the rest.
   * @param {string} text Saved section list JSON from a backup.
   * @return {void}
   */
  function mergeSaved(text) {
    const list = readSaved();
    const sameAs = (a, b) => a.name === b.name && a.base === b.base &&
      a.group === b.group && JSON.stringify(a.data) === JSON.stringify(b.data);
    let number = Math.max(0, ...list.map(({ id }) => Number(id.slice(6))));
    const incoming = parseSaved(text)
      .filter((record) => !list.some((own) => sameAs(own, record)) &&
        JSON.stringify(record).length <= SAVED_MAX_LENGTH)
      .map((record) => {
        number += 1;
        return { ...record, id: `saved-${number}` };
      });
    if (incoming.length) {
      saveSaved([...list, ...incoming].slice(0, SAVED_LIMIT));
    }
  }

  /**
   * Places a copy of a saved section on the current page, then reloads
   * with it selected.
   * @param {!HTMLElement} item The saved section's catalog item.
   * @param {number} index Page position.
   * @return {void}
   */
  function useSaved(item, index) {
    const record = readSaved().find(({ id }) => id === item.id);
    const list = readCustom();
    if (!record) {
      return;
    }
    if (list.length >= CUSTOM_LIMIT) {
      announceStatus(`You can keep up to ${CUSTOM_LIMIT} of your own ` +
        "sections. Delete one first.");
      return;
    }
    const { name, base, group } = record;
    const scope = item.dataset.scope === "page" ? "page" : "home";
    const number = 1 + Math.max(0, ...list.map(({ id }) =>
      Number(id.slice(3))));
    const id = `my-${number}`;
    const key = PICK_KEYS[scope];
    const groupOf = (pick) => document.getElementById(pick)?.dataset.group;
    const picks = readPicks(key);
    const single = SINGLE_PICK_GROUPS.includes(group);
    const rest = single ?
      picks.filter((pick) => groupOf(pick) !== group) : picks;
    const heroFirst = rest.length &&
      SINGLE_PICK_GROUPS.includes(groupOf(rest[0]));
    const at = single ? 0 :
      Math.max(heroFirst ? 1 : 0, Math.min(index, rest.length));
    saveCustom([...list, { id, scope, name, base, group }]);
    putItemData(itemDataFor(record.data, id));
    savePicks(key, [...rest.slice(0, at), id, ...rest.slice(at)]);
    reloadKeepingView({
      select: `${id}|0`,
      mode: scope === "page" ? "mode-pages" : "mode-sections",
    });
  }

  /**
   * Removes a section from the saved library. Copies already placed on
   * pages stay.
   * @param {string} id Saved section id.
   * @return {void}
   */
  function deleteSaved(id) {
    saveSaved(readSaved().filter((record) => record.id !== id));
    clearSectionEdits([id]);
    reloadKeepingView();
  }

  /**
   * Save button on every section bar and the Save Section dialog. Saves
   * the section with all its edits to the library under a chosen group.
   * @param {!HTMLElement} builder The builder root.
   * @return {void}
   */
  function initSaveSection(builder) {
    const dialog = document.querySelector("[data-save-dialog]");
    if (!dialog) {
      return;
    }
    const form = dialog.querySelector("[data-save-form]");
    const nameInput = dialog.querySelector("[data-save-name]");
    const groupSelect = dialog.querySelector("[data-save-group]");
    const error = dialog.querySelector("[data-save-error]");
    const items = [...builder.querySelectorAll(".catalog-item")];
    let current = null;

    for (const item of items) {
      if ("saved" in item.dataset) {
        continue;
      }
      const button = document.createElement("button");
      button.className = "catalog-item__save";
      button.type = "button";
      button.textContent = "Save";
      button.title = "Save this section to your library";
      button.setAttribute("aria-label",
        `Save ${item.dataset.code} ${item.dataset.name} to your library`);
      item.querySelector(".catalog-item__copy").before(button);
    }

    /**
     * Lists the groups a section can be saved under, for one scope.
     * @param {string} scope "home" or "page".
     * @return {!Array<{group: string, name: string}>} Groups.
     */
    const groupsFor = (scope) => [...new Map(items
      .filter(({ dataset }) => dataset.scope === scope &&
        !("mine" in dataset) && !("saved" in dataset) &&
        dataset.group !== "custom" && dataset.group !== "page-custom")
      .map(({ dataset }) => [dataset.group, dataset.groupName]))]
      .map(([group, name]) => ({ group, name }));

    /**
     * Opens the dialog for one section.
     * @param {!HTMLElement} item Catalog item.
     * @return {void}
     */
    const open = (item) => {
      const scope = item.dataset.scope === "page" ? "page" : "home";
      const groups = groupsFor(scope);
      current = item;
      groupSelect.replaceChildren(...groups.map(({ group, name }) => {
        const option = document.createElement("option");
        option.value = group;
        option.textContent = name;
        return option;
      }));
      groupSelect.value = groups.some(({ group }) =>
        group === item.dataset.group) ? item.dataset.group :
        (groups.find(({ group }) => /about/.test(group)) || groups[0])
          ?.group || "";
      nameInput.value = item.dataset.name;
      nameInput.removeAttribute("aria-invalid");
      error.hidden = true;
      dialog.showModal();
      nameInput.select();
    };

    /**
     * Stores the open section in the library and reloads.
     * @return {void}
     */
    const save = () => {
      const name = nameInput.value.trim().slice(0, 80);
      const group = groupSelect.value;
      const list = readSaved();
      if (!name || !GROUP_PATTERN.test(group) || !current) {
        nameInput.setAttribute("aria-invalid", "true");
        error.textContent = "Give the section a name.";
        error.hidden = false;
        nameInput.focus();
        return;
      }
      if (list.length >= SAVED_LIMIT) {
        error.textContent = `Your library holds up to ${SAVED_LIMIT} ` +
          "sections. Delete one in the Sections tab first.";
        error.hidden = false;
        return;
      }
      const number = 1 + Math.max(0, ...list.map(({ id }) =>
        Number(id.slice(6))));
      const record = {
        id: `saved-${number}`,
        name,
        group,
        scope: current.dataset.scope === "page" ? "page" : "home",
        base: current.dataset.base || current.id,
        data: copyItemData(current.id),
      };
      if (JSON.stringify(record).length > SAVED_MAX_LENGTH ||
          !saveSaved([...list, record])) {
        error.textContent = "This section is too large to save, or " +
          "browser storage is full.";
        error.hidden = false;
        return;
      }
      dialog.close();
      reloadKeepingView({
        left: record.scope === "page" ? "page" : "sections",
        openGroup: group,
      });
    };

    builder.addEventListener("click", (event) => {
      const button = event.target.closest(".catalog-item__save");
      if (button) {
        open(button.closest(".catalog-item"));
      }
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      save();
    });
    for (const close of dialog.querySelectorAll("[data-save-close]")) {
      close.addEventListener("click", () => dialog.close());
    }
    dialog.addEventListener("close", () => {
      if (current && current.isConnected) {
        current.querySelector(".catalog-item__save")?.focus();
      }
      current = null;
    });
  }

  /**
   * Creates a blank section on the current page, then reloads with it
   * selected.
   * @param {string} scope "home" or "page".
   * @param {?number} index Page position, or null for the end.
   * @return {void}
   */
  function newCustomSection(scope, index) {
    const list = readCustom();
    if (list.length >= CUSTOM_LIMIT) {
      announceStatus(`You can keep up to ${CUSTOM_LIMIT} of your own ` +
        "sections. Delete one first.");
      return;
    }
    const number = 1 + Math.max(0, ...list.map(({ id }) =>
      Number(id.slice(3))));
    const id = `my-${number}`;
    const key = PICK_KEYS[scope];
    const picks = readPicks(key);
    const first = picks.length && document.getElementById(picks[0]);
    const heroFirst = Boolean(first &&
      SINGLE_PICK_GROUPS.includes(first.dataset.group));
    const at = index === null ? picks.length :
      Math.max(heroFirst ? 1 : 0, Math.min(index, picks.length));
    saveCustom([...list, { id, scope, name: `Blank section ${number}`,
      base: CUSTOM_BARE }]);
    savePicks(key, [...picks.slice(0, at), id, ...picks.slice(at)]);
    reloadKeepingView({
      select: `${id}|0`,
      mode: scope === "page" ? "mode-pages" : "mode-sections",
    });
  }

  /**
   * Deletes a blank section everywhere: the list, every page and its
   * saved edits.
   * @param {string} id Section id.
   * @return {void}
   */
  function deleteCustomSection(id) {
    const pages = readPages();
    saveCustom(readCustom().filter((record) => record.id !== id));
    for (const key of Object.values(PICK_KEYS)) {
      const picks = readPicks(key);
      if (picks.includes(id)) {
        savePicks(key, picks.filter((pick) => pick !== id));
      }
    }
    if (pages.list.length) {
      savePages({ ...pages, list: pages.list.map((page) => ({ ...page,
        picks: page.picks.filter((pick) => pick !== id) })) });
    }
    clearSectionEdits([id]);
    reloadKeepingView();
  }

  /* ================================
     PAGES
     ================================ */

  const ITEM_KEYS = [TEXT_KEY, LINKS_KEY, ICONS_KEY, IMAGES_KEY, CARDS_KEY,
    ARRANGE_KEY, ADD_KEY, MOVES_KEY, MOTION_KEY, ALIGN_KEY, WIDTH_KEY,
    MEASURE_KEY];
  const PAGE_SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

  /**
   * Turns a page name into a file name.
   * @param {string} name Page name.
   * @return {string} Slug such as "about-us".
   */
  function slugify(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "") || "page";
  }

  /**
   * Reads the interior page list. The active page keeps its picks and
   * edits in the normal keys; the others keep a copy in their entry.
   * @return {{active: string, list: !Array<{id: string, name: string,
   *     slug: string, picks: !Array<string>, data: !Object}>}} Pages.
   */
  function readPages() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(PAGES_KEY));
      if (!isPlainObject(saved) || !Array.isArray(saved.list)) {
        return { active: "", list: [] };
      }
      const list = saved.list
        .filter((page) => isPlainObject(page) &&
          /^p\d{1,4}$/.test(page.id) && typeof page.name === "string" &&
          page.name.trim() && page.name.length <= 80 &&
          typeof page.slug === "string" && PAGE_SLUG_PATTERN.test(page.slug) &&
          Array.isArray(page.picks) && page.picks.every((pick) =>
            typeof pick === "string" && /^[\w-]{1,80}$/.test(pick)))
        .slice(0, PAGES_LIMIT)
        .map(({ id, name, slug, picks, data }) => ({ id, name, slug, picks,
          data: isPlainObject(data) ? data : {} }));
      const active = list.some(({ id }) => id === saved.active) ?
        saved.active : (list[0] ? list[0].id : "");
      return { active, list };
    } catch (error) {
      return { active: "", list: [] };
    }
  }

  /**
   * Saves the interior page list.
   * @param {!Object} pages Pages.
   * @return {void}
   */
  function savePages(pages) {
    try {
      storeItem(PAGES_KEY, JSON.stringify(pages));
    } catch (error) {
      return;
    }
  }

  /**
   * Returns the interior page being edited.
   * @return {?{id: string, name: string, slug: string}} Page, or null.
   */
  function activePage() {
    const { active, list } = readPages();
    return list.find(({ id }) => id === active) || null;
  }

  /**
   * Moves the saved edits of some sections out of storage.
   * @param {!Array<string>} ids Item ids.
   * @return {!Object<string, !Object>} Taken entries by storage key.
   */
  function takeItemData(ids) {
    const data = {};
    for (const key of [...ITEM_KEYS, STYLE_KEY]) {
      let saved = null;
      try {
        saved = JSON.parse(readRaw(key));
      } catch (error) {
        saved = null;
      }
      if (!isPlainObject(saved)) {
        continue;
      }
      const owns = (name) =>
        ids.includes(key === STYLE_KEY ? name.split(":")[0] : name);
      const mine = Object.entries(saved).filter(([name]) => owns(name));
      if (mine.length) {
        data[key] = Object.fromEntries(mine);
        storeItem(key, JSON.stringify(Object.fromEntries(
          Object.entries(saved).filter(([name]) => !owns(name)))));
      }
    }
    return data;
  }

  /**
   * Puts saved section edits back into storage.
   * @param {!Object<string, !Object>} data Entries by storage key.
   * @return {void}
   */
  function putItemData(data) {
    for (const [key, entries] of Object.entries(data)) {
      if (![...ITEM_KEYS, STYLE_KEY].includes(key) ||
          !isPlainObject(entries)) {
        continue;
      }
      let saved = null;
      try {
        saved = JSON.parse(readRaw(key));
      } catch (error) {
        saved = null;
      }
      storeItem(key, JSON.stringify({
        ...(isPlainObject(saved) ? saved : {}), ...entries }));
    }
  }

  /**
   * Pages tab: Home plus a list of interior pages. Each interior page
   * keeps its own sections and edits; switching saves the current page
   * and loads the other one.
   * @param {!HTMLElement} builder The builder root.
   * @param {{modeTabs: {activate: function(!Element): void},
   *     scopeOf: function(): string}} handles Builder hooks.
   * @return {{sync: function(): void}} Refresh handle.
   */
  function initPages(builder, { modeTabs, scopeOf }) {
    const listEl = builder.querySelector("[data-pages-list]");
    const label = builder.querySelector("[data-editing-label]");
    let pages = readPages();

    if (!pages.list.length) {
      const hero = readPicks(PAGE_PICKS_KEY)
        .map((id) => document.getElementById(id))
        .find((item) => item && item.dataset.group === "page-hero");
      const title = hero && hero.querySelector(".page-hero__title");
      const name = title ? normalizeText(title.textContent) : "";
      pages = { active: "p1", list: [{ id: "p1",
        name: name.slice(0, 80) || "Interior page",
        slug: slugify(name || "page"), picks: [], data: {} }] };
      savePages(pages);
    }

    /**
     * Builds one page row.
     * @param {{id: string, name: string, file: string, icon: string,
     *     current: boolean, editable: boolean}} row Row data.
     * @return {!HTMLLIElement} Row.
     */
    const rowFor = ({ id, name, file, icon, current, editable }) => {
      const li = document.createElement("li");
      const open = document.createElement("button");
      const glyph = document.createElement("span");
      const title = document.createElement("span");
      const meta = document.createElement("span");
      li.className = "pages__row";
      open.className = "pages__item";
      open.type = "button";
      open.dataset.pageOpen = id;
      if (current) {
        open.setAttribute("aria-current", "page");
      }
      glyph.className = "material-symbols-outlined";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = icon;
      title.className = "pages__name";
      title.textContent = name;
      meta.className = "pages__file";
      meta.textContent = file;
      open.append(glyph, title, meta);
      li.append(open);
      if (editable) {
        for (const [action, text, symbol] of [["rename", "Rename", "edit"],
          ["delete", "Delete", "delete"]]) {
          const button = document.createElement("button");
          const mark = document.createElement("span");
          button.className = "pages__icon";
          button.type = "button";
          button.dataset[`page${action === "rename" ? "Rename" :
            "Delete"}`] = id;
          button.setAttribute("aria-label", `${text} ${name}`);
          button.title = `${text} page`;
          mark.className = "material-symbols-outlined";
          mark.setAttribute("aria-hidden", "true");
          mark.textContent = symbol;
          button.append(mark);
          li.append(button);
        }
      }
      return li;
    };

    /**
     * Redraws the list and the Editing label.
     * @return {void}
     */
    const sync = () => {
      const scope = scopeOf();
      const current = pages.list.find(({ id }) => id === pages.active);
      listEl.replaceChildren(
        rowFor({ id: "home", name: "Home", file: "index.html", icon: "home",
          current: scope !== "page", editable: false }),
        ...pages.list.map((page) => rowFor({ id: page.id, name: page.name,
          file: `${page.slug}.html`, icon: "description",
          current: scope === "page" && page.id === pages.active,
          editable: true })));
      label.textContent = scope === "page" && current ?
        `Editing: ${current.name} (${current.slug}.html)` :
        "Editing: Home (index.html)";
    };

    /**
     * Shows the homepage or the active interior page without a reload.
     * @param {boolean} page True for the interior page.
     * @return {void}
     */
    const showMode = (page) => {
      modeTabs.activate(builder.querySelector(page ? "#mode-pages" :
        "#mode-sections"));
      sync();
    };

    /**
     * Saves the open interior page and loads another one.
     * @param {string} id Page id.
     * @return {void}
     */
    const switchTo = (id) => {
      if (id === pages.active) {
        showMode(true);
        return;
      }
      const live = readPicks(PAGE_PICKS_KEY);
      const list = pages.list.map((page) => (page.id === pages.active ?
        { ...page, picks: live, data: takeItemData(live) } : page));
      const next = list.find((page) => page.id === id);
      if (!next) {
        return;
      }
      putItemData(next.data);
      savePicks(PAGE_PICKS_KEY, next.picks);
      savePages({ active: id, list: list.map((page) => (page.id === id ?
        { ...page, picks: [], data: {} } : page)) });
      clearHistory();
      reloadKeepingView({ mode: "mode-pages", left: "page", scroll: 0 });
    };

    /**
     * Asks for a page name.
     * @param {string} message Prompt text.
     * @param {string} value Start value.
     * @return {string} Trimmed name, or "" when cancelled.
     */
    const askName = (message, value) =>
      (window.prompt(message, value) || "").trim().slice(0, 80);

    /**
     * Makes a slug that no other page uses.
     * @param {string} name Page name.
     * @param {string} skip Page id to ignore.
     * @return {string} Slug.
     */
    const freeSlug = (name, skip) => {
      const base = slugify(name) === "index" ? "index-page" : slugify(name);
      const taken = new Set(pages.list.filter(({ id }) => id !== skip)
        .map(({ slug }) => slug));
      let slug = base;
      for (let n = 2; taken.has(slug); n++) {
        slug = `${base}-${n}`;
      }
      return slug;
    };

    builder.addEventListener("click", (event) => {
      const open = event.target.closest("[data-page-open]");
      const rename = event.target.closest("[data-page-rename]");
      const remove = event.target.closest("[data-page-delete]");
      const create = event.target.closest('[data-action="page-new"]');

      if (open) {
        if (open.dataset.pageOpen === "home") {
          showMode(false);
        } else {
          switchTo(open.dataset.pageOpen);
        }
      } else if (rename) {
        const page = pages.list.find(({ id }) =>
          id === rename.dataset.pageRename);
        const name = page && askName("Rename this page", page.name);
        if (name) {
          pages = { ...pages, list: pages.list.map((one) => (one === page ?
            { ...one, name, slug: freeSlug(name, one.id) } : one)) };
          savePages(pages);
          sync();
          announceStatus(`Page renamed to ${name}`);
        }
      } else if (remove) {
        const page = pages.list.find(({ id }) =>
          id === remove.dataset.pageDelete);
        if (!page || !window.confirm(`Delete the ${page.name} page? Its ` +
            "sections and edits are removed. This can't be undone.")) {
          return;
        }
        const rest = pages.list.filter((one) => one !== page);
        if (page.id !== pages.active) {
          pages = { ...pages, list: rest };
          savePages(pages);
          sync();
          announceStatus(`${page.name} deleted`);
          return;
        }
        takeItemData(readPicks(PAGE_PICKS_KEY));
        const next = rest[0];
        if (next) {
          putItemData(next.data);
        }
        savePicks(PAGE_PICKS_KEY, next ? next.picks : []);
        savePages({ active: next ? next.id : "", list: rest.map((one) =>
          (one === next ? { ...one, picks: [], data: {} } : one)) });
        clearHistory();
        reloadKeepingView({ mode: next ? "mode-pages" : "mode-sections",
          left: "page", scroll: 0 });
      } else if (create) {
        if (pages.list.length >= PAGES_LIMIT) {
          announceStatus(`Up to ${PAGES_LIMIT} pages per project.`);
          return;
        }
        const name = askName("Name the new page", "About Us");
        if (!name) {
          return;
        }
        const number = 1 + Math.max(0, ...pages.list.map(({ id }) =>
          Number(id.slice(1))));
        const id = `p${number}`;
        pages = { ...pages, list: [...pages.list, { id, name,
          slug: freeSlug(name, ""), picks: [], data: {} }] };
        savePages(pages);
        switchTo(id);
      }
    });

    builder.addEventListener("sectionfinder:view", sync);
    sync();
    return { sync };
  }

  /* ================================
     ADD PALETTE
     ================================ */

  /**
   * Add tab: webflow-style elements to click or drag onto the page. A
   * click adds after the selected piece, or inside it when it is a box;
   * a drag drops where the blue marker shows.
   * @param {!HTMLElement} builder The builder root.
   * @param {{cards: {addPiece: function(!Element, string, !Object): string,
   *     hasAddedBg: function(!Element): boolean},
   *     style: {selectedElement: function(): ?Element},
   *     inspector: {setMode: function(string): void, mode: function():
   *     string}, scopeOf: function(): string}} handles Builder hooks.
   * @return {{onShow: function(string): void}} Tab hook.
   */
  function initAddPalette(builder, { cards, style, inspector, scopeOf }) {
    const root = builder.querySelector("[data-palette]");
    const note = builder.querySelector("[data-add-target]");
    const names = new Map([["section", ["Section", "crop_landscape"]],
      ...ADD_TYPES.map(([type, label, icon]) => [type, [label, icon]])]);
    const SECTION_DRAG = "text/x-add-section";

    root.replaceChildren(...PALETTE.map(({ title, types }) => {
      const group = document.createElement("section");
      const heading = document.createElement("h2");
      const list = document.createElement("ul");
      group.className = "palette__group";
      group.setAttribute("aria-label", `${title} elements`);
      heading.className = "palette__title";
      heading.textContent = title;
      list.className = "palette__list";
      list.append(...types.map((type) => {
        const [label, icon] = names.get(type);
        const li = document.createElement("li");
        const tile = document.createElement("button");
        const glyph = document.createElement("span");
        const text = document.createElement("span");
        tile.className = "palette__tile";
        tile.type = "button";
        tile.draggable = true;
        tile.dataset.addType = type;
        tile.title = type === "section" ?
          "Add a blank section to this page" :
          `Add ${label}. Click, or drag onto the page.`;
        glyph.className = "material-symbols-outlined";
        glyph.setAttribute("aria-hidden", "true");
        glyph.textContent = icon;
        text.className = "palette__name";
        text.textContent = label;
        tile.append(glyph, text);
        li.append(tile);
        return li;
      }));
      group.append(heading, list);
      return group;
    }));

    /**
     * Whether an element's uid survives a reload, so it can anchor a new
     * piece. Text wrappers and card copies are rebuilt later.
     * @param {!Element} el Element.
     * @return {boolean} True for a stable uid.
     */
    const isStable = (el) => /^(\d+|n\d+_\d+)$/.test(el.dataset.uid || "");

    /**
     * Works out where a new piece goes for a selected element.
     * @param {?Element} el Selected or hovered element.
     * @return {?{anchor: !Element, into: boolean}} Place, or null.
     */
    const placeFor = (el) => {
      const item = el && el.closest(".catalog-item");
      if (!item || !item.closest("[data-layout]") ||
          el.closest(".catalog-item__bar, [data-card-tools], " +
            "[data-brand-clone]")) {
        return null;
      }
      const section = item.lastElementChild;
      const inner = [...section.children]
        .find((kid) => kid.matches(WIDTH_TARGETS)) || section;
      if (el === section || !section.contains(el)) {
        return { anchor: inner, into: true };
      }
      if (el.matches(ADD_BOXES) && isStable(el)) {
        return { anchor: el, into: true };
      }
      let anchor = el;
      const frame = anchor.parentElement;
      if (anchor.matches("img") && frame !== section &&
          frame.children.length === 1) {
        anchor = frame;
      }
      const inline = anchor.closest("a, button, label");
      if (inline && section.contains(inline)) {
        anchor = inline;
      }
      while (anchor.parentElement !== section && (!isStable(anchor) ||
          anchor.parentElement.matches("p, h1, h2, h3, h4, h5, h6, span, " +
            "a, button, label, blockquote"))) {
        anchor = anchor.parentElement;
      }
      if (anchor.matches("li")) {
        anchor = anchor.parentElement;
      }
      return anchor === section || !isStable(anchor) ?
        { anchor: inner, into: true } :
        { anchor, into: false };
    };

    /**
     * Names a place for the hint above the palette.
     * @param {?{anchor: !Element, into: boolean}} place Place.
     * @return {string} Hint.
     */
    const describePlace = (place) => {
      if (!place) {
        return "Click a piece on your page to choose where new elements go.";
      }
      const { anchor, into } = place;
      const item = anchor.closest(".catalog-item");
      const text = normalizeText(anchor.textContent).slice(0, 30);
      const name = text ? `"${text}${text.length === 30 ? "..." : ""}"` :
        (anchor.classList[0] || anchor.tagName.toLowerCase())
          .split("__").pop().replace(/-/g, " ");
      return `New elements go ${into ? "inside" : "after"} ` +
        `${item.dataset.code} ${name}.`;
    };

    /**
     * Updates the hint from the current selection.
     * @return {void}
     */
    const syncNote = () => {
      note.textContent = describePlace(placeFor(style.selectedElement()));
    };

    /**
     * Adds a piece at a place.
     * @param {string} type Piece type.
     * @param {?{anchor: !Element, into: boolean}} place Place.
     * @return {void}
     */
    const addAt = (type, place) => {
      if (!place) {
        announceStatus("Click a piece on your page first, then choose " +
          "what to add.");
        note.classList.add("is-flagged");
        return;
      }
      if (type === "bg" && cards.hasAddedBg(place.anchor)) {
        announceStatus("This section already has a background photo.");
        return;
      }
      cards.addPiece(place.anchor, type, { into: place.into, select: true });
    };

    root.addEventListener("click", (event) => {
      const tile = event.target.closest("[data-add-type]");
      if (!tile) {
        return;
      }
      if (tile.dataset.addType === "section") {
        newCustomSection(scopeOf(), null);
        return;
      }
      addAt(tile.dataset.addType, placeFor(style.selectedElement()));
    });

    root.addEventListener("dragstart", (event) => {
      const tile = event.target.closest("[data-add-type]");
      if (!tile) {
        return;
      }
      const { addType: type } = tile.dataset;
      event.dataTransfer.setData(type === "section" ? SECTION_DRAG : ADD_MIME,
        type);
      event.dataTransfer.setData("text/plain", type);
      event.dataTransfer.effectAllowed = "copy";
      if (builder.classList.contains("is-device")) {
        builder.querySelector('[data-canvas-device="desktop"]')?.click();
      }
    });

    /**
     * Removes every add marker.
     * @return {void}
     */
    const clearMarks = () => {
      for (const el of builder.querySelectorAll(
        ".is-add-after, .is-add-into, .is-drop-before, .is-drop-after")) {
        el.classList.remove("is-add-after", "is-add-into", "is-drop-before",
          "is-drop-after");
      }
    };

    /**
     * Finds the section slot under the pointer for a new blank section.
     * @param {!HTMLElement} zone Canvas panel.
     * @param {number} y Pointer clientY.
     * @return {{kids: !Array<!HTMLElement>, index: number}} Slot.
     */
    const slotAt = (zone, y) => {
      const kids = [...zone.querySelectorAll(
        "[data-layout] > .catalog-item")];
      const index = kids.findIndex((el) => {
        const { top, height } = el.getBoundingClientRect();
        return y < top + height / 2;
      });
      return { kids, index: index === -1 ? kids.length : index };
    };

    for (const zone of builder.querySelectorAll(".catalog-panel--layout")) {
      zone.addEventListener("dragover", (event) => {
        const { types } = event.dataTransfer;
        if (types.includes(SECTION_DRAG)) {
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
          const { kids, index } = slotAt(zone, event.clientY);
          clearMarks();
          if (kids[index]) {
            kids[index].classList.add("is-drop-before");
          } else if (kids.length) {
            kids[kids.length - 1].classList.add("is-drop-after");
          }
          return;
        }
        if (!types.includes(ADD_MIME)) {
          return;
        }
        const place = placeFor(event.target instanceof Element ?
          event.target.closest("[data-uid]") : null);
        clearMarks();
        if (place) {
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
          place.anchor.classList.add(place.into ? "is-add-into" :
            "is-add-after");
        }
      });
      zone.addEventListener("dragleave", (event) => {
        if (!zone.contains(event.relatedTarget)) {
          clearMarks();
        }
      });
      zone.addEventListener("drop", (event) => {
        const section = event.dataTransfer.getData(SECTION_DRAG);
        const type = event.dataTransfer.getData(ADD_MIME);
        clearMarks();
        if (section) {
          event.preventDefault();
          newCustomSection(zone.dataset.scope || "home",
            slotAt(zone, event.clientY).index);
        } else if (type && names.has(type)) {
          event.preventDefault();
          addAt(type, placeFor(event.target instanceof Element ?
            event.target.closest("[data-uid]") : null));
        }
      });
    }

    builder.addEventListener("dragend", clearMarks);
    builder.addEventListener("sectionfinder:select", () => {
      note.classList.remove("is-flagged");
      syncNote();
    });
    syncNote();

    return {
      onShow(name) {
        if (name !== "add") {
          return;
        }
        if (inspector.mode() !== "style") {
          inspector.setMode("style");
        }
        syncNote();
      },
    };
  }

  function initializeApp() {
    migrateStorage();
    const builder = document.querySelector("[data-builder]");
    if (builder) {
      initStickyToolbar(builder);
    }
    const tablist = document.querySelector(".builder__tabs--home");
    const pageTablist = document.querySelector(".builder__tabs--pages");
    const modes = document.querySelector(".builder__modes");
    const sidebar = document.querySelector(".builder__sidebar");
    if (builder) {
      initCustomSections(builder);
      initSavedSections(builder);
    }
    const cards = builder ? initCards(builder) : null;
    if (builder) {
      initSaveSection(builder);
    }
    if (builder) {
      localizePlaceholders(builder);
    }

    document
      .querySelectorAll("[data-faq]")
      .forEach((root) => initFaqAccordion(root));
    document
      .querySelectorAll("[data-process]")
      .forEach((root) => initProcessLine(root));
    document
      .querySelectorAll("[data-reviews-slider]")
      .forEach((root) => initReviewsSlider(root));
    document
      .querySelectorAll("[data-reviews-cover]")
      .forEach((root) => initReviewsCover(root));
    document
      .querySelectorAll("[data-stagger]")
      .forEach((root) => initStagger(root));
    document
      .querySelectorAll("[data-hero-zoom]")
      .forEach((root) => initHeroZoom(root));
    document
      .querySelectorAll("[data-services-hover]")
      .forEach((root) => initServicesHover(root));
    document
      .querySelectorAll("[data-cat-tabs]")
      .forEach((root) => {
        const tabs = initCatTabs(root);
        const panels = root.querySelector("[data-tabs-panel]")
          ?.parentElement;
        if (builder && panels) {
          new MutationObserver(tabs.refresh).observe(panels,
            { childList: true, characterData: true, subtree: true });
        }
      });
    document
      .querySelectorAll("[data-parallax]")
      .forEach((root) => initParallax(root));

    if (builder && tablist && pageTablist && modes && sidebar) {
      const theme = initTheme(builder.querySelector("[data-inspector]"));
      const text = initTextEditor(builder);
      const links = initLinks(builder);
      const icons = initIcons(builder);
      const motion = initMotion(builder);
      const align = initAlign(builder);
      const width = initWidth(builder);
      const measure = initBarSelect(builder, { key: MEASURE_KEY,
        choices: MEASURES, attr: "measure", title: "Text width",
        spec: "Text width" });
      const images = initImages(builder,
        builder.querySelector("[data-images-panel]"), cards);
      const style = initStyle(builder,
        builder.querySelector("[data-inspector]"), images);
      document
        .querySelectorAll("[data-brand-slider]")
        .forEach((root) => initBrandSlider(root));
      const providers = initProviders(builder);
      const arrange = initArrange(builder, cards);
      const { showView, pickedItems, scopeOf, insertPick, removePick } =
        initBuilder(builder,
        () => [...theme.summary(), ...style.globalLines()],
        (item) => [
          ...providers.specLines(item),
          ...arrange.specLines(item),
          ...text.specLines(item),
          ...links.specLines(item),
          ...icons.specLines(item),
          ...motion.specLines(item),
          ...align.specLines(item),
          ...width.specLines(item),
          ...measure.specLines(item),
          ...images.specLines(item),
          ...style.specLines(item),
          ...cards.specLines(item),
        ]);
      initExport(builder, theme, pickedItems, style, cards, images, scopeOf,
        arrange);
      initBackup(builder);
      initProjects(builder);
      initStarters(builder);
      initSharedCopy(builder);
      initHistory(builder);
      const groups = initTabs(tablist, { onChange: showView });
      const pageGroups = initTabs(pageTablist, { onChange: showView });
      pageGroups.hideAll();
      const inspector = initInspector(builder, images, style);
      initPanelCollapse(builder);
      const modeTabs = initTabs(modes, {
        onChange: (panelId) => {
          if (panelId === "mode-panel-sections" ||
              panelId === "mode-panel-pages") {
            const page = panelId === "mode-panel-pages";
            const [show, hide] = page ?
              [pageGroups, groups] :
              [groups, pageGroups];
            hide.hideAll();
            show.activate(builder.querySelector(page ? "#tab-page-layout" :
              "#tab-layout"));
          }
        },
      });
      const view = takeSavedView();

      /**
       * Shows Your Homepage or Your Page, whichever list is active.
       * @return {void}
       */
      const showPage = () => {
        const page = scopeOf() === "page";
        const [show, hide] = page ? [pageGroups, groups] : [groups, pageGroups];
        hide.hideAll();
        show.activate(builder.querySelector(page ? "#tab-page-layout" :
          "#tab-layout"));
      };

      /**
       * Scrolls an item to the top of the view, under the sticky toolbar.
       * @param {!HTMLElement} item Catalog item.
       * @return {void}
       */
      const scrollToItem = (item) => {
        const offset = parseFloat(
          builder.style.getPropertyValue("--toolbar-offset")) || 0;
        window.scrollTo({
          top: item.getBoundingClientRect().top + window.scrollY - offset,
          behavior: "instant",
        });
      };

      builder.addEventListener("click", (event) => {
        if (event.target.closest('[data-action="view-page"]')) {
          showPage();
        }
      });

      builder.addEventListener("change", ({ target }) => {
        if (!target.matches(".catalog-item__check") || !target.checked ||
            builder.classList.contains("is-layout")) {
          return;
        }
        const item = target.closest(".catalog-item");
        showPage();
        window.requestAnimationFrame(() => scrollToItem(item));
        announceStatus(`Added ${item.dataset.code} to your page`);
      });

      initLibrary(builder, {
        insertPick,
        removePick,
        scrollToItem,
        showScope(scope) {
          if (scopeOf() !== scope) {
            modeTabs.activate(builder.querySelector(scope === "page" ?
              "#mode-pages" : "#mode-sections"));
          }
        },
      });
      const pageTree = initNavigator(builder,
        { pickedItems, insertPick, removePick, cards, arrange, style,
          inspector });
      const palette = initAddPalette(builder,
        { cards, style, inspector, scopeOf });
      const leftTabs = initLeftTabs(builder, (name) => {
        pageTree.onShow(name);
        palette.onShow(name);
      });
      const mode = view && [...modes.querySelectorAll('[role="tab"]')]
        .find(({ id }) => id === view.mode);

      if (mode) {
        modeTabs.activate(mode);
      } else {
        showPage();
      }
      initPages(builder, { modeTabs, scopeOf });
      if (view) {
        if (view.inspector) {
          inspector.setMode(String(view.inspector));
        }
        if (view.left) {
          leftTabs.show(String(view.left));
        }
        const group = typeof view.openGroup === "string" &&
          GROUP_PATTERN.test(view.openGroup) && builder.querySelector(
          `.library__group[data-library-group="${view.openGroup}"]`);
        if (group) {
          group.open = true;
          window.requestAnimationFrame(() => group.lastElementChild
            ?.lastElementChild?.scrollIntoView({ block: "nearest" }));
          announceStatus("Saved to your library under " +
            `${group.querySelector(".library__group-name").textContent}.`);
        }
        window.requestAnimationFrame(() => {
          window.scrollTo({
            top: Number(view.scroll) || 0,
            behavior: "instant",
          });
          const [itemId, uid] = String(view.select || "").split("|");
          const item = itemId && document.getElementById(itemId);
          const section = item && item.matches(".catalog-item") &&
            item.lastElementChild;
          const piece = section && [section,
            ...section.querySelectorAll("[data-uid]")]
            .find((el) => el.dataset.uid === uid);
          if (piece) {
            inspector.setMode("style");
            style.selectElement(piece);
            piece.scrollIntoView({ block: "center", behavior: "instant" });
          }
        });
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp,
      { once: true });
  } else {
    initializeApp();
  }
})();
