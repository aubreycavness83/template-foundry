(function () {
  "use strict";

  /* ================================
     CONFIG
     ================================ */
  const STORAGE_KEY = "template-foundry:v1";
  const LEGACY_STORAGE_KEY = "webflow-project:v1";
  const HISTORY_LIMIT = 150;
  const COMMIT_DELAY = 400;
  const IMG_PLACEHOLDER = "https://placeholdit.com/800x600/dddddd/999999";
  const BOOTSTRAP_CSS =
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
  const ICON_FONT_CSS =
    "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined";
  const CLASS_PATTERN = /^-?[_a-zA-Z]+[_a-zA-Z0-9-]*$/;
  const PROP_PATTERN = /^-{0,2}[a-zA-Z][a-zA-Z0-9-]*$/;
  const ATTR_PATTERN = /^[a-zA-Z_:][-a-zA-Z0-9_:.]*$/;
  const NUMBER_PATTERN = /^-?\d*\.?\d+$/;
  const SIDES = ["top", "right", "bottom", "left"];

  const BREAKPOINTS = [
    {id: "desktop", label: "Desktop", icon: "desktop_windows", max: 0},
    {id: "tablet", label: "Tablet", icon: "tablet_mac", max: 991},
    {id: "mobile", label: "Mobile", icon: "smartphone", max: 767},
  ];

  const STATES = [
    {id: "none", label: "None", pseudo: ""},
    {id: "hover", label: "Hover", pseudo: ":hover"},
    {id: "focus", label: "Focus visible", pseudo: ":focus-visible"},
    {id: "active", label: "Active (pressed)", pseudo: ":active"},
  ];

  const TAGS = {
    container: [
      "div", "section", "article", "aside", "header", "main", "figure",
      "ul", "ol", "li", "a", "blockquote",
    ],
    text: [
      "h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "a", "button", "li",
      "label", "figcaption", "blockquote", "strong", "em", "small",
    ],
    image: ["img"],
    icon: ["span", "i"],
  };

  const TAG_ICONS = {
    section: "crop_landscape",
    article: "article",
    img: "image",
    p: "notes",
    a: "link",
    button: "smart_button",
    ul: "format_list_bulleted",
    ol: "format_list_numbered",
    li: "remove",
    span: "text_fields",
  };

  const REDUCED_MOTION_CSS = [
    "@media (prefers-reduced-motion: reduce) {",
    "  *,",
    "  *::before,",
    "  *::after {",
    "    animation-duration: 0.01ms !important;",
    "    transition-duration: 0.01ms !important;",
    "    scroll-behavior: auto !important;",
    "  }",
    "}",
  ].join("\n");

  const SHORTHANDS = [
    {name: "margin", sides: SIDES.map((side) => `margin-${side}`)},
    {name: "padding", sides: SIDES.map((side) => `padding-${side}`)},
    {name: "inset", sides: SIDES},
  ];

  const FONT_STACKS = [
    "system-ui, sans-serif",
    "Georgia, serif",
    "\"Helvetica Neue\", Arial, sans-serif",
    "ui-monospace, monospace",
    "inherit",
  ];

  const COVER_IMG = {
    "position": "absolute",
    "top": "0",
    "right": "0",
    "bottom": "0",
    "left": "0",
    "width": "100%",
    "height": "100%",
    "object-fit": "cover",
  };

  const NO_MARGIN = {
    "margin-top": "0",
    "margin-right": "0",
    "margin-bottom": "0",
    "margin-left": "0",
  };

  const IMG_ATTRS = {
    src: IMG_PLACEHOLDER,
    alt: "Describe the image",
    loading: "lazy",
  };

  /* ================================
     PALETTE
     ================================ */
  const PALETTE = [
    {
      group: "Layout",
      items: [
        {
          label: "Section",
          icon: "crop_landscape",
          spec: {
            tag: "section",
            kind: "container",
            cls: "section",
            style: {"padding-top": "5rem", "padding-bottom": "5rem"},
          },
        },
        {
          label: "Container",
          icon: "width_normal",
          spec: {
            tag: "div",
            kind: "container",
            cls: "content-wrap",
            shared: true,
            style: {
              "width": "100%",
              "max-width": "75rem",
              "margin-right": "auto",
              "margin-left": "auto",
              "padding-right": "1rem",
              "padding-left": "1rem",
            },
          },
        },
        {
          label: "Div block",
          icon: "crop_square",
          spec: {tag: "div", kind: "container", cls: "div-block"},
        },
        {
          label: "Grid",
          icon: "grid_view",
          spec: {
            tag: "div",
            kind: "container",
            cls: "layout-grid",
            shared: true,
            style: {
              "display": "grid",
              "grid-template-columns": "repeat(2, minmax(0, 1fr))",
              "gap": "1.5rem",
            },
            mobile: {"grid-template-columns": "minmax(0, 1fr)"},
            children: [
              {tag: "div", kind: "container", cls: "&__item"},
              {tag: "div", kind: "container", cls: "&__item"},
            ],
          },
        },
        {
          label: "Split",
          icon: "vertical_split",
          spec: {
            tag: "div",
            kind: "container",
            cls: "split",
            shared: true,
            style: {
              "display": "grid",
              "grid-template-columns": "repeat(2, minmax(0, 1fr))",
              "align-items": "center",
              "gap": "3rem",
            },
            tablet: {"grid-template-columns": "minmax(0, 1fr)"},
            children: [
              {
                tag: "div",
                kind: "container",
                cls: "&__media",
                style: {
                  "position": "relative",
                  "min-height": "25rem",
                  "overflow": "hidden",
                },
                children: [
                  {
                    tag: "img",
                    kind: "image",
                    cls: "&__img",
                    attrs: IMG_ATTRS,
                    style: COVER_IMG,
                  },
                ],
              },
              {tag: "div", kind: "container", cls: "&__content"},
            ],
          },
        },
        {
          label: "Button row",
          icon: "view_column",
          spec: {
            tag: "div",
            kind: "container",
            cls: "button-row",
            shared: true,
            style: {
              "display": "grid",
              "grid-auto-flow": "column",
              "justify-content": "start",
              "align-items": "center",
              "gap": "1rem",
            },
          },
        },
        {
          label: "Heading group",
          icon: "title",
          spec: {
            tag: "div",
            kind: "container",
            cls: "heading-group",
            shared: true,
            style: {
              "display": "flex",
              "flex-direction": "column",
              "gap": "1rem",
            },
            children: [
              {
                tag: "p",
                kind: "text",
                cls: "&__eyebrow",
                text: "Eyebrow",
                style: {
                  ...NO_MARGIN,
                  "font-size": "0.875rem",
                  "font-weight": "700",
                  "letter-spacing": "0.12em",
                  "text-transform": "uppercase",
                },
              },
              {
                tag: "h2",
                kind: "text",
                cls: "&__title",
                text: "Section title",
                style: NO_MARGIN,
              },
              {
                tag: "p",
                kind: "text",
                cls: "&__subtitle",
                text: "A short supporting line that sets up the section.",
                style: NO_MARGIN,
              },
            ],
          },
        },
        {
          label: "Image wrap",
          icon: "photo_size_select_large",
          spec: {
            tag: "div",
            kind: "container",
            cls: "image-wrap",
            shared: true,
            style: {
              "position": "relative",
              "min-height": "25rem",
              "overflow": "hidden",
            },
            children: [
              {
                tag: "img",
                kind: "image",
                cls: "&__img",
                attrs: IMG_ATTRS,
                style: COVER_IMG,
              },
            ],
          },
        },
        {
          label: "Card",
          icon: "article",
          spec: {
            tag: "article",
            kind: "container",
            cls: "feature-card",
            shared: true,
            style: {
              "display": "grid",
              "align-content": "start",
              "gap": "1rem",
              "padding-top": "1.5rem",
              "padding-right": "1.5rem",
              "padding-bottom": "1.5rem",
              "padding-left": "1.5rem",
              "background-color": "#ffffff",
              "border-radius": "0.5rem",
              "border-width": "1px",
              "border-style": "solid",
              "border-color": "#e5e5e5",
            },
            children: [
              {
                tag: "div",
                kind: "container",
                cls: "&__media",
                style: {
                  "position": "relative",
                  "min-height": "25rem",
                  "overflow": "hidden",
                  "border-radius": "0.25rem",
                },
                children: [
                  {
                    tag: "img",
                    kind: "image",
                    cls: "&__img",
                    attrs: IMG_ATTRS,
                    style: COVER_IMG,
                  },
                ],
              },
              {
                tag: "h3",
                kind: "text",
                cls: "&__title",
                text: "Card title",
                style: {"margin-bottom": "0"},
              },
              {
                tag: "p",
                kind: "text",
                cls: "&__text",
                text: "One or two lines that describe this card.",
                style: {"margin-bottom": "0"},
              },
            ],
          },
        },
      ],
    },
    {
      group: "Typography",
      items: [
        {
          label: "Heading",
          icon: "title",
          spec: {tag: "h2", kind: "text", cls: "heading", text: "Heading"},
        },
        {
          label: "Paragraph",
          icon: "notes",
          spec: {
            tag: "p",
            kind: "text",
            cls: "paragraph",
            text: "Double-click to edit this paragraph.",
          },
        },
        {
          label: "Text link",
          icon: "link",
          spec: {
            tag: "a",
            kind: "text",
            cls: "text-link",
            text: "Text link",
            attrs: {href: "#"},
          },
        },
        {
          label: "Span",
          icon: "text_fields",
          spec: {tag: "span", kind: "text", cls: "text-span", text: "Text"},
        },
        {
          label: "List",
          icon: "format_list_bulleted",
          spec: {
            tag: "ul",
            kind: "container",
            cls: "list",
            shared: true,
            style: {"display": "grid", "gap": "0.5rem"},
            children: [
              {tag: "li", kind: "text", cls: "&__item", text: "List item"},
              {tag: "li", kind: "text", cls: "&__item", text: "List item"},
              {tag: "li", kind: "text", cls: "&__item", text: "List item"},
            ],
          },
        },
        {
          label: "Quote",
          icon: "format_quote",
          spec: {
            tag: "blockquote",
            kind: "text",
            cls: "quote",
            text: "A short quote from a happy customer.",
          },
        },
      ],
    },
    {
      group: "Media and actions",
      items: [
        {
          label: "Button",
          icon: "smart_button",
          spec: {
            tag: "a",
            kind: "text",
            cls: "button",
            shared: true,
            text: "Get Started",
            attrs: {href: "#"},
            style: {
              "display": "inline-block",
              "justify-self": "start",
              "padding-top": "0.875rem",
              "padding-right": "1.75rem",
              "padding-bottom": "0.875rem",
              "padding-left": "1.75rem",
              "color": "#ffffff",
              "font-weight": "600",
              "text-decoration": "none",
              "background-color": "#111111",
              "border-radius": "0.25rem",
              "transition": "background-color 0.2s ease",
            },
            states: {
              hover: {"color": "#ffffff", "background-color": "#333333"},
              focus: {"outline": "2px solid #111111", "outline-offset": "3px"},
            },
          },
        },
        {
          label: "Image",
          icon: "image",
          spec: {
            tag: "img",
            kind: "image",
            cls: "image",
            attrs: IMG_ATTRS,
            style: {"display": "block", "width": "100%", "height": "auto"},
          },
        },
        {
          label: "Icon",
          icon: "star",
          spec: {
            tag: "span",
            kind: "icon",
            cls: "icon",
            text: "star",
            style: {"font-size": "2rem"},
          },
        },
      ],
    },
  ];

  /* ================================
     STYLE CONTROLS
     ================================ */
  const options = (...values) => values.map((value) => ({value, label: value}));
  const isFlex = ({display}) => display.includes("flex");
  const isGrid = ({display}) => display.includes("grid");
  const isLayout = (ctx) => isFlex(ctx) || isGrid(ctx);
  const inFlex = ({parentDisplay}) => parentDisplay.includes("flex");
  const inGrid = ({parentDisplay}) => parentDisplay.includes("grid");
  const isChild = (ctx) => inFlex(ctx) || inGrid(ctx);
  const isPositioned = ({position}) => position !== "static";
  const isImage = ({node}) => node.kind === "image";

  const SECTIONS = [
    {
      id: "layout",
      title: "Layout",
      controls: [
        {
          prop: "display",
          label: "Display",
          type: "segmented",
          cols: 3,
          options: [
            {value: "block", label: "Block"},
            {value: "flex", label: "Flex"},
            {value: "grid", label: "Grid"},
            {value: "inline-block", label: "In-block"},
            {value: "inline", label: "Inline"},
            {value: "none", label: "None"},
          ],
        },
        {
          prop: "grid-template-columns",
          label: "Columns",
          type: "text",
          when: isGrid,
          placeholder: "repeat(3, 1fr)",
          presets: [
            {label: "1", value: "minmax(0, 1fr)"},
            {label: "2", value: "repeat(2, minmax(0, 1fr))"},
            {label: "3", value: "repeat(3, minmax(0, 1fr))"},
            {label: "4", value: "repeat(4, minmax(0, 1fr))"},
            {label: "Auto-fit", value: "repeat(auto-fit, minmax(16rem, 1fr))"},
          ],
        },
        {
          prop: "grid-template-rows",
          label: "Rows",
          type: "text",
          when: isGrid,
          placeholder: "auto",
        },
        {
          prop: "grid-auto-flow",
          label: "Flow",
          type: "select",
          when: isGrid,
          options: options("row", "column", "dense", "row dense",
              "column dense"),
        },
        {
          prop: "flex-direction",
          label: "Direction",
          type: "segmented",
          when: isFlex,
          options: [
            {value: "row", label: "Row", icon: "east"},
            {value: "column", label: "Column", icon: "south"},
            {value: "row-reverse", label: "Row reverse", icon: "west"},
            {value: "column-reverse", label: "Column reverse", icon: "north"},
          ],
        },
        {
          prop: "flex-wrap",
          label: "Wrap",
          type: "select",
          when: isFlex,
          options: options("nowrap", "wrap", "wrap-reverse"),
        },
        {prop: "gap", label: "Gap", type: "unit", when: isLayout},
        {prop: "row-gap", label: "Row gap", type: "unit", when: isLayout},
        {prop: "column-gap", label: "Col gap", type: "unit", when: isLayout},
        {
          prop: "justify-content",
          label: "Justify",
          type: "select",
          when: isLayout,
          options: options("normal", "start", "center", "end",
              "flex-start", "flex-end", "space-between", "space-around",
              "space-evenly", "stretch"),
        },
        {
          prop: "align-items",
          label: "Align",
          type: "select",
          when: isLayout,
          options: options("normal", "stretch", "start", "center", "end",
              "flex-start", "flex-end", "baseline"),
        },
        {
          prop: "align-content",
          label: "Align rows",
          type: "select",
          when: isLayout,
          options: options("normal", "start", "center", "end",
              "space-between", "stretch"),
        },
        {
          prop: "justify-items",
          label: "Justify items",
          type: "select",
          when: isGrid,
          options: options("normal", "stretch", "start", "center", "end"),
        },
        {
          prop: "place-items",
          label: "Place items",
          type: "select",
          when: isGrid,
          options: options("center", "start", "end", "stretch",
              "center start", "start center"),
        },
      ],
    },
    {
      id: "child",
      title: "Child of grid or flex",
      when: isChild,
      controls: [
        {
          prop: "grid-column",
          label: "Grid column",
          type: "text",
          when: inGrid,
          placeholder: "span 2",
          presets: [
            {label: "Span 2", value: "span 2"},
            {label: "Full", value: "1 / -1"},
          ],
        },
        {
          prop: "grid-row",
          label: "Grid row",
          type: "text",
          when: inGrid,
          placeholder: "1",
        },
        {
          prop: "flex",
          label: "Flex",
          type: "text",
          when: inFlex,
          placeholder: "1 1 0%",
        },
        {
          prop: "align-self",
          label: "Align self",
          type: "select",
          options: options("auto", "stretch", "start", "center", "end",
              "flex-start", "flex-end", "baseline"),
        },
        {
          prop: "justify-self",
          label: "Justify self",
          type: "select",
          when: inGrid,
          options: options("auto", "stretch", "start", "center", "end"),
        },
        {prop: "order", label: "Order", type: "text", placeholder: "0"},
      ],
    },
    {
      id: "spacing",
      title: "Spacing",
      controls: [{type: "box"}],
    },
    {
      id: "size",
      title: "Size",
      controls: [
        {prop: "width", label: "Width", type: "unit", placeholder: "auto"},
        {prop: "height", label: "Height", type: "unit", placeholder: "auto"},
        {prop: "min-width", label: "Min W", type: "unit"},
        {prop: "min-height", label: "Min H", type: "unit"},
        {prop: "max-width", label: "Max W", type: "unit", placeholder: "none"},
        {prop: "max-height", label: "Max H", type: "unit", placeholder: "none"},
        {
          prop: "overflow",
          label: "Overflow",
          type: "select",
          options: options("visible", "hidden", "clip", "auto", "scroll"),
        },
        {
          prop: "object-fit",
          label: "Fit",
          type: "select",
          when: isImage,
          options: options("fill", "contain", "cover", "none", "scale-down"),
        },
        {
          prop: "object-position",
          label: "Focus",
          type: "text",
          when: isImage,
          placeholder: "50% 50%",
        },
      ],
    },
    {
      id: "position",
      title: "Position",
      controls: [
        {
          prop: "position",
          label: "Position",
          type: "select",
          rerender: true,
          options: options("static", "relative", "absolute", "fixed",
              "sticky"),
        },
        {type: "inset", when: isPositioned},
        {
          prop: "z-index",
          label: "Z-index",
          type: "text",
          when: isPositioned,
          placeholder: "auto",
        },
      ],
    },
    {
      id: "typography",
      title: "Typography",
      controls: [
        {
          prop: "font-family",
          label: "Font",
          type: "text",
          list: "tf-font-list",
          placeholder: "inherit",
        },
        {prop: "font-size", label: "Size", type: "unit", placeholder: "1rem"},
        {
          prop: "font-weight",
          label: "Weight",
          type: "select",
          options: [
            {value: "300", label: "300 Light"},
            {value: "400", label: "400 Normal"},
            {value: "500", label: "500 Medium"},
            {value: "600", label: "600 Semibold"},
            {value: "700", label: "700 Bold"},
            {value: "800", label: "800 Extra bold"},
            {value: "900", label: "900 Black"},
          ],
        },
        {
          prop: "line-height",
          label: "Line height",
          type: "text",
          placeholder: "1.5",
        },
        {
          prop: "letter-spacing",
          label: "Tracking",
          type: "unit",
          placeholder: "0.05em",
        },
        {prop: "color", label: "Color", type: "color"},
        {
          prop: "text-align",
          label: "Align",
          type: "segmented",
          options: [
            {value: "left", label: "Left", icon: "format_align_left"},
            {value: "center", label: "Center", icon: "format_align_center"},
            {value: "right", label: "Right", icon: "format_align_right"},
            {value: "justify", label: "Justify", icon: "format_align_justify"},
          ],
        },
        {
          prop: "text-transform",
          label: "Case",
          type: "select",
          options: options("none", "uppercase", "lowercase", "capitalize"),
        },
        {
          prop: "text-decoration",
          label: "Decoration",
          type: "select",
          options: options("none", "underline", "line-through", "overline"),
        },
        {
          prop: "font-style",
          label: "Style",
          type: "select",
          options: options("normal", "italic"),
        },
        {
          prop: "text-wrap",
          label: "Wrap",
          type: "select",
          options: options("wrap", "balance", "pretty", "nowrap"),
        },
      ],
    },
    {
      id: "background",
      title: "Background",
      controls: [
        {prop: "background-color", label: "Color", type: "color"},
        {
          prop: "background-image",
          label: "Image",
          type: "text",
          placeholder: "url(...) or linear-gradient(...)",
        },
        {
          prop: "background-size",
          label: "Size",
          type: "select",
          options: options("auto", "cover", "contain"),
        },
        {
          prop: "background-position",
          label: "Position",
          type: "text",
          placeholder: "center",
        },
        {
          prop: "background-repeat",
          label: "Repeat",
          type: "select",
          options: options("repeat", "no-repeat", "repeat-x", "repeat-y"),
        },
      ],
    },
    {
      id: "borders",
      title: "Borders",
      controls: [
        {prop: "border-radius", label: "Radius", type: "unit"},
        {prop: "border-width", label: "Width", type: "unit"},
        {
          prop: "border-style",
          label: "Style",
          type: "select",
          options: options("none", "solid", "dashed", "dotted", "double"),
        },
        {prop: "border-color", label: "Color", type: "color"},
      ],
    },
    {
      id: "effects",
      title: "Effects",
      controls: [
        {prop: "opacity", label: "Opacity", type: "text", placeholder: "1"},
        {
          prop: "box-shadow",
          label: "Shadow",
          type: "text",
          placeholder: "0 0.5rem 1rem rgba(0,0,0,.15)",
        },
        {
          prop: "transform",
          label: "Transform",
          type: "text",
          placeholder: "translateY(-0.25rem)",
        },
        {
          prop: "transition",
          label: "Transition",
          type: "text",
          placeholder: "all 0.3s ease",
        },
        {
          prop: "outline",
          label: "Outline",
          type: "text",
          placeholder: "2px solid #111",
        },
        {
          prop: "outline-offset",
          label: "Outline gap",
          type: "unit",
          placeholder: "3px",
        },
        {
          prop: "cursor",
          label: "Cursor",
          type: "select",
          options: options("auto", "default", "pointer", "text",
              "not-allowed"),
        },
      ],
    },
    {
      id: "custom",
      title: "Custom CSS",
      controls: [{type: "custom"}],
    },
  ];

  /**
   * Lists the CSS properties a control edits.
   * @param {!Object} control Control definition.
   * @return {!Array<string>} Property names.
   */
  function controlProps(control) {
    switch (control.type) {
      case "box":
        return [
          ...SIDES.map((side) => `margin-${side}`),
          ...SIDES.map((side) => `padding-${side}`),
        ];
      case "inset":
        return SIDES;
      case "custom":
        return [];
      default:
        return [control.prop];
    }
  }

  const PROP_ORDER = SECTIONS.flatMap(
      (section) => section.controls.flatMap(controlProps));
  const KNOWN_PROPS = new Set(PROP_ORDER);

  /* ================================
     STATE
     ================================ */
  let state = freshState();
  let drag = null;
  let dropTarget = null;
  let overlayFrame = 0;
  let toastTimer = 0;
  let storageWarned = false;

  const ui = {
    selectedId: null,
    hoveredId: null,
    breakpoint: "desktop",
    styleState: "none",
    preview: false,
    editingId: null,
    clipboard: null,
    collapsed: new Set(),
    openSections: new Set(["layout", "spacing", "size", "typography"]),
  };

  const history = {stack: [], index: -1, timer: 0};
  const dom = {};

  /**
   * Returns an empty project.
   * @return {!Object} Project state.
   */
  function freshState() {
    return {
      version: 1,
      fonts: "",
      styles: {},
      nodes: {
        root: {
          id: "root",
          tag: "body",
          kind: "root",
          classes: [],
          text: "",
          attrs: {},
          children: [],
        },
      },
    };
  }

  /* ================================
     HELPERS
     ================================ */

  /**
   * Creates an element with props and children.
   * @param {string} tag Tag name.
   * @param {!Object=} props Attributes, listeners, text and value.
   * @param {(!Array|string|?Node)=} children Child nodes or text.
   * @return {!HTMLElement} The element.
   */
  function h(tag, props = {}, children = []) {
    const el = document.createElement(tag);
    [].concat(children)
        .filter((child) => child !== null && child !== undefined &&
            child !== false)
        .forEach((child) => el.append(child));
    Object.entries(props).forEach(([key, value]) => {
      if (value === null || value === undefined || value === false) {
        return;
      }
      if (key.startsWith("on") && typeof value === "function") {
        el.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === "class") {
        el.className = value;
      } else if (key === "text") {
        el.textContent = value;
      } else if (key === "value") {
        el.value = value;
      } else {
        el.setAttribute(key, value === true ? "" : String(value));
      }
    });
    return el;
  }

  /**
   * Creates a Material Symbols icon span.
   * @param {string} name Icon name.
   * @param {string=} extra Extra class names.
   * @return {!HTMLElement} The icon.
   */
  function icon(name, extra = "") {
    return h("span", {
      "class": `material-symbols-outlined tf-icon ${extra}`.trim(),
      "aria-hidden": "true",
      "text": name,
    });
  }

  /**
   * Escapes text for HTML output.
   * @param {string} value Raw text.
   * @return {string} Escaped text.
   */
  function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
  }

  const makeId = () =>
    `n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

  const getNode = (id) => (id && state.nodes[id]) || null;
  const rootNode = () => state.nodes.root;
  const styleKey = (node) => node.classes.join(".");
  const breakpointIndex = (id) => BREAKPOINTS.findIndex((bp) => bp.id === id);

  /**
   * Returns attrs without the named keys.
   * @param {!Object<string, string>} attrs Attributes.
   * @param {...string} names Keys to drop.
   * @return {!Object<string, string>} Remaining attributes.
   */
  function omit(attrs, ...names) {
    return Object.fromEntries(Object.entries(attrs)
        .filter(([name]) => !names.includes(name)));
  }

  /**
   * Finds the parent id of a node.
   * @param {string} id Node id.
   * @return {?string} Parent id.
   */
  function findParentId(id) {
    const parent = Object.values(state.nodes)
        .find((node) => node.children.includes(id));
    return parent ? parent.id : null;
  }

  /**
   * Lists a node and all of its descendants.
   * @param {string} id Node id.
   * @return {!Array<string>} Ids in document order.
   */
  function subtreeIds(id) {
    const node = getNode(id);
    return node ? [id, ...node.children.flatMap(subtreeIds)] : [];
  }

  /**
   * Checks whether a class is used by any node or style.
   * @param {string} cls Class name.
   * @return {boolean} True when taken.
   */
  function classInUse(cls) {
    const inNodes = Object.values(state.nodes)
        .some((node) => node.classes.includes(cls));
    const inStyles = Object.keys(state.styles)
        .some((key) => key.split(".").includes(cls));
    return inNodes || inStyles;
  }

  /**
   * Returns the base class or the next free numbered variant.
   * @param {string} base Desired class.
   * @return {string} Free class name.
   */
  function uniqueClass(base) {
    if (!classInUse(base)) {
      return base;
    }
    let count = 2;
    while (classInUse(`${base}-${count}`)) {
      count += 1;
    }
    return `${base}-${count}`;
  }

  /**
   * Builds the overlay label for a node.
   * @param {!Object} node Node.
   * @return {string} Label text.
   */
  function nodeLabel(node) {
    const classes = node.classes.length ? `.${node.classes.join(".")}` : "";
    return `${node.tag}${classes}`;
  }

  /* ================================
     STYLES
     ================================ */

  /**
   * Reads declarations for a selector, breakpoint and state.
   * @param {string} key Style key.
   * @param {string} bp Breakpoint id.
   * @param {string} st State id.
   * @return {!Object<string, string>} Declarations.
   */
  function getDecls(key, bp, st) {
    const rule = state.styles[key];
    return (rule && rule[bp] && rule[bp][st]) || {};
  }

  /**
   * Writes or clears one declaration.
   * @param {string} key Style key.
   * @param {string} bp Breakpoint id.
   * @param {string} st State id.
   * @param {string} prop Property.
   * @param {string} value Value, empty to clear.
   */
  function setDecl(key, bp, st, prop, value) {
    const rule = state.styles[key] || {};
    const bpRule = rule[bp] || {};
    const decls = {...omit(bpRule[st] || {}, prop)};
    if (value) {
      decls[prop] = value;
    }
    const nextBp = Object.keys(decls).length ?
      {...bpRule, [st]: decls} :
      omit(bpRule, st);
    const nextRule = Object.keys(nextBp).length ?
      {...rule, [bp]: nextBp} :
      omit(rule, bp);
    if (Object.keys(nextRule).length) {
      state.styles[key] = nextRule;
    } else {
      delete state.styles[key];
    }
  }

  /**
   * Seeds a new class with spec styles.
   * @param {string} cls Class name.
   * @param {!Object} spec Palette spec.
   */
  function seedStyles(cls, {style, states, tablet, mobile}) {
    const desktop = {
      ...(style ? {none: {...style}} : {}),
      ...Object.fromEntries(Object.entries(states || {})
          .map(([st, decls]) => [st, {...decls}])),
    };
    const rule = {
      ...(Object.keys(desktop).length ? {desktop} : {}),
      ...(tablet ? {tablet: {none: {...tablet}}} : {}),
      ...(mobile ? {mobile: {none: {...mobile}}} : {}),
    };
    if (Object.keys(rule).length) {
      state.styles[cls] = rule;
    }
  }

  const propRank = (prop) => {
    const index = PROP_ORDER.indexOf(prop);
    return index === -1 ? PROP_ORDER.length : index;
  };

  /**
   * Collapses four-side longhands into shorthands.
   * @param {!Array<!Array<string>>} entries Sorted declarations.
   * @return {!Array<!Array<string>>} Compacted declarations.
   */
  function compactEntries(entries) {
    const map = new Map(entries);
    const done = new Set();
    return entries.reduce((out, [prop, value]) => {
      if (done.has(prop)) {
        return out;
      }
      const group = SHORTHANDS.find(({sides}) => sides.includes(prop));
      if (group && group.sides.every((side) => map.has(side))) {
        group.sides.forEach((side) => done.add(side));
        const values = group.sides.map((side) => map.get(side));
        return [...out, [group.name, collapseSides(values)]];
      }
      done.add(prop);
      return [...out, [prop, value]];
    }, []);
  }

  /**
   * Shortens a four-value box shorthand.
   * @param {!Array<string>} values Top, right, bottom, left.
   * @return {string} Shorthand value.
   */
  function collapseSides([top, right, bottom, left]) {
    if (top === right && right === bottom && bottom === left) {
      return top;
    }
    if (top === bottom && right === left) {
      return `${top} ${right}`;
    }
    if (right === left) {
      return `${top} ${right} ${bottom}`;
    }
    return `${top} ${right} ${bottom} ${left}`;
  }

  /**
   * Builds a class selector from a style key.
   * @param {string} key Style key.
   * @param {string} pseudo Pseudo-class suffix.
   * @return {string} Selector.
   */
  function selectorFor(key, pseudo) {
    return `${key.split(".").map((cls) => `.${cls}`).join("")}${pseudo}`;
  }

  /**
   * Lists the rules for given keys at one breakpoint.
   * @param {!Array<string>} keys Style keys.
   * @param {string} bp Breakpoint id.
   * @param {boolean} compact Collapse shorthands.
   * @return {!Array<{selector: string, entries: !Array}>} Rules.
   */
  function rulesFor(keys, bp, compact) {
    return keys.flatMap((key) => STATES.map(({id, pseudo}) => {
      const sorted = Object.entries(getDecls(key, bp, id))
          .sort(([a], [b]) => propRank(a) - propRank(b));
      if (!sorted.length) {
        return null;
      }
      return {
        selector: selectorFor(key, pseudo),
        entries: compact ? compactEntries(sorted) : sorted,
      };
    }).filter(Boolean));
  }

  /** Regenerates the canvas stylesheet. */
  function renderCss() {
    const keys = Object.keys(state.styles);
    dom.canvasCss.textContent = BREAKPOINTS.map(({id, max}) => {
      const body = rulesFor(keys, id, false)
          .map(({selector, entries}) => {
            const decls = entries.map(([p, v]) => `${p}: ${v};`).join(" ");
            return `.tf-page ${selector} { ${decls} }`;
          })
          .join("\n");
      if (!body || !max) {
        return body;
      }
      return `@container tf-frame (max-width: ${max}px) {\n${body}\n}`;
    }).filter(Boolean).join("\n");
    scheduleOverlay();
  }

  /* ================================
     TREE OPERATIONS
     ================================ */

  /**
   * Creates nodes and seeded styles from a palette spec.
   * @param {!Object} spec Palette spec.
   * @param {string=} parentClass Class of the parent spec.
   * @return {string} New node id.
   */
  function createFromSpec(spec, parentClass = "") {
    const id = makeId();
    const base = spec.shared ? spec.cls : uniqueClass(spec.cls);
    const cls = spec.cls.startsWith("&") ?
      `${parentClass.split("__")[0]}${spec.cls.slice(1)}` :
      base;
    state.nodes[id] = {
      id,
      tag: spec.tag,
      kind: spec.kind,
      classes: [cls],
      text: spec.text || "",
      attrs: {...(spec.attrs || {})},
      children: [],
    };
    if (!state.styles[cls]) {
      seedStyles(cls, spec);
    }
    state.nodes[id].children = (spec.children || [])
        .map((child) => createFromSpec(child, cls));
    return id;
  }

  /**
   * Serializes a subtree for copy and duplicate.
   * @param {string} id Node id.
   * @return {!Object} Plain subtree.
   */
  function serializeSubtree(id) {
    const {tag, kind, classes, text, attrs, children} = getNode(id);
    return {
      tag,
      kind,
      classes: [...classes],
      text,
      attrs: {...attrs},
      children: children.map(serializeSubtree),
    };
  }

  /**
   * Recreates a serialized subtree with fresh ids.
   * @param {!Object} data Plain subtree.
   * @return {string} New root id.
   */
  function instantiate(data) {
    const id = makeId();
    state.nodes[id] = {
      id,
      tag: data.tag,
      kind: data.kind,
      classes: [...data.classes],
      text: data.text,
      attrs: omit(data.attrs, "id"),
      children: [],
    };
    state.nodes[id].children = data.children.map(instantiate);
    return id;
  }

  /**
   * Inserts a node into a parent.
   * @param {string} id Node id.
   * @param {string} parentId Parent id.
   * @param {number} index Position.
   */
  function insertNode(id, parentId, index) {
    getNode(parentId).children.splice(index, 0, id);
  }

  /**
   * Removes a node from its parent without deleting it.
   * @param {string} id Node id.
   * @return {{parentId: string, index: number}} Old position.
   */
  function detachNode(id) {
    const parentId = findParentId(id);
    const parent = getNode(parentId);
    const index = parent.children.indexOf(id);
    parent.children.splice(index, 1);
    return {parentId, index};
  }

  /**
   * Moves a node to a new parent and position.
   * @param {string} id Node id.
   * @param {string} parentId Target parent.
   * @param {number} index Target index before removal.
   */
  function moveNode(id, parentId, index) {
    if (subtreeIds(id).includes(parentId)) {
      return;
    }
    const from = detachNode(id);
    const sameParent = from.parentId === parentId && from.index < index;
    insertNode(id, parentId, sameParent ? index - 1 : index);
  }

  /**
   * Picks where a new element goes based on the selection.
   * @return {{parentId: string, index: number}} Insert target.
   */
  function defaultInsertTarget() {
    const node = getNode(ui.selectedId);
    if (!node) {
      return {parentId: "root", index: rootNode().children.length};
    }
    if (node.kind === "container") {
      return {parentId: node.id, index: node.children.length};
    }
    const parentId = findParentId(node.id);
    return {
      parentId,
      index: getNode(parentId).children.indexOf(node.id) + 1,
    };
  }

  /**
   * Adds a palette item to the page.
   * @param {!Object} item Palette item.
   * @param {{parentId: string, index: number}=} target Insert target.
   */
  function addElement(item, target = defaultInsertTarget()) {
    const id = createFromSpec(item.spec);
    insertNode(id, target.parentId, target.index);
    ui.selectedId = id;
    commit();
    renderAll();
    announce(`${item.label} added`);
  }

  /** Deletes the selected element. */
  function deleteSelected() {
    const id = ui.selectedId;
    if (!getNode(id)) {
      return;
    }
    const ids = subtreeIds(id);
    const {parentId, index} = detachNode(id);
    ids.forEach((nodeId) => delete state.nodes[nodeId]);
    const siblings = getNode(parentId).children;
    const fallback = parentId === "root" ? null : parentId;
    ui.selectedId = siblings[index] || siblings[index - 1] || fallback;
    commit();
    renderAll();
    announce("Element deleted");
  }

  /** Duplicates the selected element after itself. */
  function duplicateSelected() {
    const id = ui.selectedId;
    if (!getNode(id)) {
      return;
    }
    const copyId = instantiate(serializeSubtree(id));
    const parentId = findParentId(id);
    insertNode(copyId, parentId, getNode(parentId).children.indexOf(id) + 1);
    ui.selectedId = copyId;
    commit();
    renderAll();
    announce("Element duplicated");
  }

  /** Copies the selected element to the internal clipboard. */
  function copySelected() {
    if (!getNode(ui.selectedId)) {
      return;
    }
    ui.clipboard = serializeSubtree(ui.selectedId);
    showToast("Element copied");
  }

  /** Pastes the internal clipboard. */
  function pasteClipboard() {
    if (!ui.clipboard) {
      return;
    }
    const {parentId, index} = defaultInsertTarget();
    const id = instantiate(ui.clipboard);
    insertNode(id, parentId, index);
    ui.selectedId = id;
    commit();
    renderAll();
    announce("Element pasted");
  }

  /**
   * Moves the selected element among its siblings.
   * @param {number} delta -1 for up, 1 for down.
   */
  function moveSelected(delta) {
    const id = ui.selectedId;
    const parent = getNode(findParentId(id));
    if (!parent) {
      return;
    }
    const index = parent.children.indexOf(id);
    const next = index + delta;
    if (next < 0 || next >= parent.children.length) {
      return;
    }
    parent.children.splice(index, 1);
    parent.children.splice(next, 0, id);
    commit();
    renderAll();
  }

  /**
   * Copies classes from one subtree onto a matching subtree.
   * @param {string} sourceId Source node id.
   * @param {string|undefined} targetId Target node id.
   * @return {number} Number of elements updated.
   */
  function applyClasses(sourceId, targetId) {
    const source = getNode(sourceId);
    const target = getNode(targetId);
    if (!source || !target || source.tag !== target.tag) {
      return 0;
    }
    target.classes = [...source.classes];
    return source.children.reduce((sum, childId, index) =>
      sum + applyClasses(childId, target.children[index]), 1);
  }

  const normalizeClass = (cls) => cls.replace(/-\d+(?=__|$)/, "");
  const normalizedKey = (node) => node.classes.map(normalizeClass).join(".");

  /**
   * Gives numbered copies anywhere on the page the source's classes.
   * @param {string} rootId Selected node id.
   * @return {!Set<string>} Ids of updated nodes.
   */
  function matchNumberedCopies(rootId) {
    const nodes = Object.values(state.nodes).filter(({id}) => id !== "root");
    return subtreeIds(rootId).reduce((updated, sourceId, index) => {
      const source = getNode(sourceId);
      const isElement = source.classes.some((cls) => cls.includes("__"));
      if (!source.classes.length || (index > 0 && !isElement)) {
        return updated;
      }
      nodes
          .filter((node) => node.id !== sourceId &&
              node.tag === source.tag &&
              node.classes.length &&
              styleKey(node) !== styleKey(source) &&
              normalizedKey(node) === normalizedKey(source))
          .forEach((node) => {
            node.classes = [...source.classes];
            updated.add(node.id);
          });
      return updated;
    }, new Set());
  }

  /** Gives similar elements the selected element's classes, nested too. */
  function matchSimilar() {
    const id = ui.selectedId;
    const parent = getNode(findParentId(id));
    if (!parent) {
      return;
    }
    const tag = getNode(id).tag;
    const siblingCount = parent.children
        .filter((childId) => childId !== id && getNode(childId).tag === tag)
        .reduce((sum, childId) => sum + applyClasses(id, childId), 0);
    const copyCount = matchNumberedCopies(id).size;
    const total = siblingCount + copyCount;
    if (!total) {
      showToast("Nothing similar to match");
      return;
    }
    commit();
    renderAll();
    showToast(`Matched ${total} element${total > 1 ? "s" : ""}`);
  }

  /** Wraps the selected element in a new div. */
  function wrapSelected() {
    const id = ui.selectedId;
    if (!getNode(id)) {
      return;
    }
    const parent = getNode(findParentId(id));
    const index = parent.children.indexOf(id);
    const wrapId = createFromSpec({
      tag: "div",
      kind: "container",
      cls: "div-block",
    });
    parent.children[index] = wrapId;
    getNode(wrapId).children = [id];
    ui.selectedId = wrapId;
    commit();
    renderAll();
  }

  /** Selects the parent of the selected element. */
  function selectParent() {
    const parentId = findParentId(ui.selectedId);
    select(parentId && parentId !== "root" ? parentId : null);
  }

  /**
   * Selects a node.
   * @param {?string} id Node id or null.
   */
  function select(id) {
    ui.selectedId = id && id !== "root" && getNode(id) ? id : null;
    expandAncestors(ui.selectedId);
    renderNavigator();
    renderInspector();
    scheduleOverlay();
  }

  /* ================================
     CLASSES
     ================================ */

  /**
   * Adds a class to a node.
   * @param {string} id Node id.
   * @param {string} raw Class name input.
   */
  function addClass(id, raw) {
    const cls = raw.trim();
    const node = getNode(id);
    if (!node || !cls) {
      return;
    }
    if (!CLASS_PATTERN.test(cls)) {
      showToast("Use letters, numbers, dashes and underscores only");
      return;
    }
    if (node.classes.includes(cls)) {
      return;
    }
    node.classes = [...node.classes, cls];
    commit();
    renderAll();
  }

  /**
   * Removes a class from a node.
   * @param {string} id Node id.
   * @param {string} cls Class name.
   */
  function removeClass(id, cls) {
    const node = getNode(id);
    node.classes = node.classes.filter((item) => item !== cls);
    commit();
    renderAll();
    const field = document.getElementById("tf-class-input");
    if (field) {
      field.focus();
    }
  }

  /**
   * Swaps one class on a node for an existing class.
   * @param {!Object} node Node.
   * @param {string} oldCls Class to replace.
   * @param {string} newCls Existing class to use.
   */
  function useExistingClass(node, oldCls, newCls) {
    node.classes = node.classes.includes(newCls) ?
      node.classes.filter((cls) => cls !== oldCls) :
      node.classes.map((cls) => (cls === oldCls ? newCls : cls));
    commit();
    renderAll();
    const chip = document.getElementById(`tf-chip-${newCls}`);
    if (chip) {
      chip.focus();
    }
    announce(`Now using ${newCls}`);
  }

  /**
   * Renames a class, or switches the element to an existing class.
   * @param {string} nodeId Selected node id.
   * @param {string} oldCls Current name.
   */
  function promptRename(nodeId, oldCls) {
    const answer = window.prompt(
        `Rename .${oldCls}, or type an existing class to share its styles:`,
        oldCls);
    const newCls = answer ? answer.trim() : "";
    if (!newCls || newCls === oldCls) {
      return;
    }
    if (!CLASS_PATTERN.test(newCls)) {
      showToast("Use letters, numbers, dashes and underscores only");
      return;
    }
    if (classInUse(newCls)) {
      useExistingClass(getNode(nodeId), oldCls, newCls);
      return;
    }
    const prefix = `${oldCls}__`;
    const allClasses = new Set([
      ...Object.values(state.nodes).flatMap((node) => node.classes),
      ...Object.keys(state.styles).flatMap((key) => key.split(".")),
    ]);
    const elementClasses = [...allClasses]
        .filter((cls) => cls.startsWith(prefix));
    const elementsFree = elementClasses.every((cls) =>
      !classInUse(`${newCls}__${cls.slice(prefix.length)}`));
    const swap = (cls) => {
      if (cls === oldCls) {
        return newCls;
      }
      if (elementsFree && cls.startsWith(prefix)) {
        return `${newCls}__${cls.slice(prefix.length)}`;
      }
      return cls;
    };
    Object.values(state.nodes).forEach((node) => {
      node.classes = node.classes.map(swap);
    });
    state.styles = Object.fromEntries(Object.entries(state.styles)
        .map(([key, rule]) => [key.split(".").map(swap).join("."), rule]));
    commit();
    renderAll();
    const chip = document.getElementById(`tf-chip-${newCls}`);
    if (chip) {
      chip.focus();
    }
    announce(`Renamed to ${newCls}`);
  }

  /** Removes styles no element uses. */
  function cleanStyles() {
    const used = new Set(Object.values(state.nodes).map(styleKey));
    const unused = Object.keys(state.styles).filter((key) => !used.has(key));
    unused.forEach((key) => delete state.styles[key]);
    commit();
    renderAll();
    const plural = unused.length > 1 ? "s" : "";
    showToast(unused.length ?
      `Removed ${unused.length} unused style${plural}` :
      "No unused styles");
  }

  /** Refreshes the class autocomplete list. */
  function updateClassList() {
    const classes = new Set([
      ...Object.values(state.nodes).flatMap((node) => node.classes),
      ...Object.keys(state.styles).flatMap((key) => key.split(".")),
    ]);
    dom.classList.replaceChildren(...[...classes].sort()
        .map((cls) => h("option", {value: cls})));
  }

  /* ================================
     HISTORY AND STORAGE
     ================================ */

  /** Records the current state in history and storage. */
  function commit() {
    clearTimeout(history.timer);
    history.timer = 0;
    const snapshot = JSON.stringify(state);
    if (history.stack[history.index] === snapshot) {
      return;
    }
    history.stack = [
      ...history.stack.slice(0, history.index + 1),
      snapshot,
    ].slice(-HISTORY_LIMIT);
    history.index = history.stack.length - 1;
    persist(snapshot);
    updateHistoryButtons();
  }

  /** Records state after typing pauses. */
  function commitSoon() {
    clearTimeout(history.timer);
    history.timer = setTimeout(commit, COMMIT_DELAY);
  }

  /**
   * Steps through history.
   * @param {number} delta -1 undo, 1 redo.
   */
  function travel(delta) {
    if (history.timer) {
      commit();
    }
    const next = history.index + delta;
    if (next < 0 || next >= history.stack.length) {
      return;
    }
    history.index = next;
    state = JSON.parse(history.stack[next]);
    if (!getNode(ui.selectedId)) {
      ui.selectedId = null;
    }
    persist(history.stack[next]);
    dom.fontsInput.value = state.fonts || "";
    applyFonts();
    renderAll();
    announce(delta < 0 ? "Undo" : "Redo");
  }

  /**
   * Saves a snapshot to local storage.
   * @param {string} snapshot Serialized state.
   */
  function persist(snapshot) {
    try {
      localStorage.setItem(STORAGE_KEY, snapshot);
    } catch (error) {
      if (!storageWarned) {
        storageWarned = true;
        showToast("Autosave is unavailable. Use Save .json.");
      }
    }
  }

  /**
   * Validates a loaded project.
   * @param {*} value Parsed JSON.
   * @return {boolean} True when usable.
   */
  function isValidState(value) {
    return Boolean(value && value.nodes && value.nodes.root &&
        Array.isArray(value.nodes.root.children) &&
        value.styles && typeof value.styles === "object");
  }

  /**
   * Reads the autosaved project.
   * @return {?Object} Saved state.
   */
  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem(LEGACY_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return isValidState(parsed) ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Replaces the project with another.
   * @param {!Object} next Project state.
   */
  function loadProject(next) {
    state = next;
    ui.selectedId = null;
    dom.fontsInput.value = state.fonts || "";
    applyFonts();
    commit();
    renderAll();
  }

  /** Imports a project file chosen by the user. */
  async function importProject() {
    const [file] = dom.importInput.files;
    dom.importInput.value = "";
    if (!file) {
      return;
    }
    try {
      const parsed = JSON.parse(await file.text());
      if (!isValidState(parsed)) {
        throw new Error("Invalid project");
      }
      loadProject(parsed);
      showToast(`Opened ${file.name}`);
    } catch (error) {
      showToast("That file is not a Template Foundry .json");
    }
  }

  /** Updates undo and redo button states. */
  function updateHistoryButtons() {
    dom.undoBtn.disabled = history.index <= 0;
    dom.redoBtn.disabled = history.index >= history.stack.length - 1;
  }

  /* ================================
     FONTS
     ================================ */
  const fontSpecs = () => (state.fonts || "").split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

  /**
   * Builds the Google Fonts stylesheet URL.
   * @return {string} URL or empty string.
   */
  function fontsHref() {
    const specs = fontSpecs();
    if (!specs.length) {
      return "";
    }
    const families = specs
        .map((spec) => `family=${encodeURI(spec.replace(/\s+/g, "+"))}`)
        .join("&");
    return `https://fonts.googleapis.com/css2?${families}&display=swap`;
  }

  /** Loads project fonts and refreshes the font list. */
  function applyFonts() {
    const href = fontsHref();
    if (href) {
      dom.fontLink.href = href;
    } else {
      dom.fontLink.removeAttribute("href");
    }
    const families = fontSpecs()
        .map((spec) => `"${spec.split(":")[0].trim()}", sans-serif`);
    dom.fontList.replaceChildren(...[...families, ...FONT_STACKS]
        .map((value) => h("option", {value})));
  }

  /* ================================
     CANVAS
     ================================ */

  /**
   * Lists attributes for a node in output order.
   * @param {!Object} node Node.
   * @return {!Array<!Array<string>>} Name and value pairs.
   */
  function elementAttributes(node) {
    const order = [
      "class", "id", "href", "target", "rel", "src", "srcset", "sizes",
      "alt", "role", "loading", "width", "height", "type", "aria-label",
      "aria-hidden",
    ];
    const classes = node.kind === "icon" ?
      ["material-symbols-outlined", ...node.classes] :
      node.classes;
    const attrs = {
      ...node.attrs,
      ...(classes.length ? {class: classes.join(" ")} : {}),
    };
    if (node.kind === "icon" && !attrs["aria-label"]) {
      attrs["aria-hidden"] = "true";
    }
    if (attrs.target === "_blank" && !attrs.rel) {
      attrs.rel = "noopener";
    }
    const rank = (name) => {
      const index = order.indexOf(name);
      return index === -1 ? order.length : index;
    };
    return Object.entries(attrs).sort(([a], [b]) => rank(a) - rank(b));
  }

  /**
   * Checks an attribute is safe to set in the editor.
   * @param {string} name Attribute name.
   * @param {string} value Attribute value.
   * @return {boolean} True when safe.
   */
  function isSafeAttr(name, value) {
    const urlAttr = /^(href|src|action|formaction|xlink:href)$/i.test(name);
    const scriptUrl = /^\s*javascript:/i.test(value);
    return ATTR_PATTERN.test(name) && !/^on/i.test(name) &&
      !(urlAttr && scriptUrl);
  }

  /**
   * Appends text with line breaks.
   * @param {!HTMLElement} el Target.
   * @param {string} text Text with newlines.
   */
  function appendText(el, text) {
    text.split("\n").forEach((line, index) => {
      if (index) {
        el.append(document.createElement("br"));
      }
      el.append(line);
    });
  }

  /**
   * Builds the live canvas element for a node.
   * @param {string} id Node id.
   * @return {!HTMLElement} Element.
   */
  function buildElement(id) {
    const node = getNode(id);
    const el = document.createElement(node.tag);
    el.dataset.tfId = id;
    elementAttributes(node)
        .filter(([name, value]) => isSafeAttr(name, value))
        .forEach(([name, value]) => el.setAttribute(name, value));
    if (node.kind === "text" || node.kind === "icon") {
      appendText(el, node.text);
    }
    if (node.kind === "container") {
      el.append(...node.children.map(buildElement));
      if (!node.children.length) {
        el.dataset.tfEmpty = "";
      }
    }
    el.draggable = !ui.preview;
    return el;
  }

  /** Rebuilds the canvas DOM. */
  function renderCanvas() {
    dom.page.replaceChildren(...rootNode().children.map(buildElement));
    scheduleOverlay();
  }

  /**
   * Finds the canvas element for a node.
   * @param {?string} id Node id.
   * @return {?HTMLElement} Element.
   */
  function canvasElement(id) {
    return id ? dom.page.querySelector(`[data-tf-id="${id}"]`) : null;
  }

  /** Repaints overlays on the next frame. */
  function scheduleOverlay() {
    if (overlayFrame) {
      return;
    }
    overlayFrame = requestAnimationFrame(() => {
      overlayFrame = 0;
      updateOverlay();
    });
  }

  /**
   * Returns an element rect relative to the frame.
   * @param {!Element} el Element.
   * @return {{top: number, left: number, width: number, height: number}} Box.
   */
  function frameRect(el) {
    const frame = dom.frame.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top - frame.top,
      left: rect.left - frame.left,
      width: rect.width,
      height: rect.height,
    };
  }

  /**
   * Positions a box element.
   * @param {!HTMLElement} box Overlay element.
   * @param {{top: number, left: number, width: number, height: number}} geo
   *     Geometry.
   */
  function placeAt(box, {top, left, width, height}) {
    box.style.top = `${top}px`;
    box.style.left = `${left}px`;
    box.style.width = `${width}px`;
    box.style.height = `${height}px`;
  }

  /**
   * Shows a highlight box over an element.
   * @param {!HTMLElement} box Overlay element.
   * @param {?HTMLElement} el Target or null to hide.
   */
  function placeBox(box, el) {
    if (!el || ui.preview) {
      box.classList.remove("is-visible");
      return;
    }
    const geo = frameRect(el);
    placeAt(box, geo);
    box.classList.add("is-visible");
    box.classList.toggle("is-top", geo.top < 20);
  }

  /** Updates selection and hover overlays. */
  function updateOverlay() {
    const node = getNode(ui.selectedId);
    placeBox(dom.selectBox, canvasElement(ui.selectedId));
    dom.selectLabel.textContent = node ? nodeLabel(node) : "";
    const hoverId = ui.hoveredId === ui.selectedId ? null : ui.hoveredId;
    placeBox(dom.hoverBox, canvasElement(hoverId));
    dom.sizeLabel.textContent =
      `${Math.round(dom.frame.getBoundingClientRect().width)}px`;
  }

  /* ================================
     INLINE TEXT EDITING
     ================================ */

  /**
   * Starts editing text directly on the canvas.
   * @param {!HTMLElement} el Canvas element.
   * @param {!Object} node Node.
   */
  function startEditing(el, node) {
    ui.editingId = node.id;
    el.draggable = false;
    el.dataset.tfEditing = "";
    try {
      el.contentEditable = "plaintext-only";
    } catch (error) {
      el.contentEditable = "true";
    }
    el.focus();
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);

    const status = {cancelled: false};
    const onKey = (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        el.blur();
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        status.cancelled = true;
        el.blur();
      }
    };
    const onBlur = () => {
      el.removeEventListener("keydown", onKey);
      ui.editingId = null;
      const text = el.innerText.replace(/\n$/, "");
      if (!status.cancelled && text !== node.text) {
        node.text = text;
        commit();
      }
      renderCanvas();
      renderInspector();
    };
    el.addEventListener("keydown", onKey);
    el.addEventListener("blur", onBlur, {once: true});
    scheduleOverlay();
  }

  /* ================================
     DRAG AND DROP
     ================================ */

  /**
   * Starts a drag from the palette, canvas or navigator.
   * @param {!DragEvent} event Drag event.
   * @param {!Object} source Drag source.
   */
  function beginDrag(event, source) {
    drag = source;
    event.dataTransfer.effectAllowed = "copyMove";
    event.dataTransfer.setData("text/plain", source.kind);
  }

  /** Clears drag state and indicators. */
  function endDrag() {
    drag = null;
    dropTarget = null;
    dom.drop.classList.remove("is-visible");
    dom.navList.querySelectorAll(".tf-nav__row").forEach((row) => {
      row.classList.remove("is-drop-before", "is-drop-after",
          "is-drop-inside");
    });
  }

  /**
   * Checks whether a drop target is allowed.
   * @param {?Object} target Drop target.
   * @return {boolean} True when allowed.
   */
  function isValidDrop(target) {
    if (!drag || !target) {
      return false;
    }
    if (drag.kind === "move") {
      return !subtreeIds(drag.id).includes(target.parentId);
    }
    return true;
  }

  /**
   * Checks whether children of an element flow horizontally.
   * @param {!Element} el Parent element.
   * @return {boolean} True for row layouts.
   */
  function isRowFlow(el) {
    const computed = getComputedStyle(el);
    if (computed.display.includes("flex")) {
      return !computed.flexDirection.startsWith("column");
    }
    if (computed.display.includes("grid")) {
      return computed.gridTemplateColumns.split(" ").length > 1;
    }
    return false;
  }

  /**
   * Resolves a drop target relative to a node.
   * @param {string} id Hovered node id.
   * @param {number} ratio Pointer position, 0 to 1.
   * @param {number} edge Edge size for nesting, 0 to 0.5.
   * @return {!Object} Drop target.
   */
  function targetAround(id, ratio, edge) {
    const node = getNode(id);
    if (node.kind === "container" && ratio > edge && ratio < 1 - edge) {
      return {parentId: id, index: node.children.length, mode: "inside", id};
    }
    const parentId = findParentId(id);
    const index = getNode(parentId).children.indexOf(id);
    const after = ratio >= 0.5;
    return {
      parentId,
      index: after ? index + 1 : index,
      mode: after ? "after" : "before",
      id,
    };
  }

  /**
   * Computes a drop target from a canvas drag event.
   * @param {!DragEvent} event Drag event.
   * @return {!Object} Drop target.
   */
  function canvasDropTarget(event) {
    const el = event.target.closest ?
      event.target.closest("[data-tf-id]") :
      null;
    if (!el || !dom.page.contains(el)) {
      return {
        parentId: "root",
        index: rootNode().children.length,
        mode: "inside",
        el: dom.page,
      };
    }
    const rect = el.getBoundingClientRect();
    const horizontal = isRowFlow(el.parentElement);
    const ratio = horizontal ?
      (event.clientX - rect.left) / rect.width :
      (event.clientY - rect.top) / rect.height;
    return {...targetAround(el.dataset.tfId, ratio, 0.25), el, horizontal};
  }

  /**
   * Draws the canvas drop indicator.
   * @param {!Object} target Drop target.
   */
  function showCanvasDrop(target) {
    const geo = frameRect(target.el);
    const after = target.mode === "after";
    const line = target.horizontal ?
      {
        top: geo.top,
        left: after ? geo.left + geo.width - 1 : geo.left - 2,
        width: 3,
        height: geo.height,
      } :
      {
        top: after ? geo.top + geo.height - 1 : geo.top - 2,
        left: geo.left,
        width: geo.width,
        height: 3,
      };
    const inside = target.mode === "inside";
    placeAt(dom.drop, inside ? geo : line);
    dom.drop.classList.toggle("tf-overlay__drop--inside", inside);
    dom.drop.classList.add("is-visible");
  }

  /**
   * Computes a drop target from a navigator drag event.
   * @param {!DragEvent} event Drag event.
   * @return {!Object} Drop target.
   */
  function navDropTarget(event) {
    const row = event.target.closest("[data-nav-id]");
    if (!row) {
      return {parentId: "root", index: rootNode().children.length};
    }
    const rect = row.getBoundingClientRect();
    const ratio = (event.clientY - rect.top) / rect.height;
    return {...targetAround(row.dataset.navId, ratio, 0.3), row};
  }

  /**
   * Draws the navigator drop indicator.
   * @param {!Object} target Drop target.
   */
  function showNavDrop(target) {
    dom.navList.querySelectorAll(".tf-nav__row").forEach((row) => {
      const active = row === target.row;
      row.classList.toggle("is-drop-before",
          active && target.mode === "before");
      row.classList.toggle("is-drop-after", active && target.mode === "after");
      row.classList.toggle("is-drop-inside",
          active && target.mode === "inside");
    });
  }

  /**
   * Handles dragover for a drop zone.
   * @param {!DragEvent} event Drag event.
   * @param {function(!DragEvent): !Object} resolve Target resolver.
   * @param {function(!Object): void} show Indicator painter.
   */
  function handleDragOver(event, resolve, show) {
    if (!drag) {
      return;
    }
    const target = resolve(event);
    if (!isValidDrop(target)) {
      dropTarget = null;
      return;
    }
    event.preventDefault();
    event.dataTransfer.dropEffect = drag.kind === "new" ? "copy" : "move";
    dropTarget = target;
    show(target);
  }

  /**
   * Applies the pending drop.
   * @param {!DragEvent} event Drop event.
   */
  function handleDrop(event) {
    if (!drag || !dropTarget) {
      return;
    }
    event.preventDefault();
    const source = drag;
    const {parentId, index} = dropTarget;
    endDrag();
    if (source.kind === "new") {
      addElement(source.item, {parentId, index});
      return;
    }
    moveNode(source.id, parentId, index);
    ui.selectedId = source.id;
    commit();
    renderAll();
  }

  /* ================================
     NAVIGATOR
     ================================ */

  /**
   * Picks a navigator icon for a node.
   * @param {!Object} node Node.
   * @return {string} Icon name.
   */
  function navIcon(node) {
    if (node.kind === "icon") {
      return "star";
    }
    if (/^h\d$/.test(node.tag)) {
      return "title";
    }
    return TAG_ICONS[node.tag] || "check_box_outline_blank";
  }

  /**
   * Opens every collapsed ancestor of a node.
   * @param {?string} id Node id.
   */
  function expandAncestors(id) {
    const parentId = id ? findParentId(id) : null;
    if (!parentId || parentId === "root") {
      return;
    }
    ui.collapsed.delete(parentId);
    expandAncestors(parentId);
  }

  /**
   * Collapses or expands a navigator branch.
   * @param {string} id Node id.
   */
  function toggleBranch(id) {
    if (ui.collapsed.has(id)) {
      ui.collapsed.delete(id);
    } else {
      ui.collapsed.add(id);
    }
    renderNavigator();
    const toggle = document.getElementById(`tf-nav-toggle-${id}`);
    if (toggle) {
      toggle.focus();
    }
  }

  /**
   * Renders the expand or collapse control for a navigator row.
   * @param {!Object} node Node.
   * @return {!HTMLElement} Toggle button or spacer.
   */
  function renderBranchToggle(node) {
    if (!node.children.length) {
      return h("span", {"class": "tf-nav__spacer", "aria-hidden": "true"});
    }
    const collapsed = ui.collapsed.has(node.id);
    return h("button", {
      "type": "button",
      "class": `tf-nav__toggle${collapsed ? "" : " is-open"}`,
      "id": `tf-nav-toggle-${node.id}`,
      "aria-expanded": String(!collapsed),
      "aria-label": `${collapsed ? "Expand" : "Collapse"} ${nodeLabel(node)}`,
      "onClick": () => toggleBranch(node.id),
    }, [icon("chevron_right")]);
  }

  /** Renders the structure tree. */
  function renderNavigator() {
    const rows = [];
    const walk = (id, depth) => {
      const node = getNode(id);
      const selected = id === ui.selectedId;
      rows.push(h("li", {
        class: "tf-nav__item",
        style: `--depth: ${depth}`,
      }, [
        renderBranchToggle(node),
        h("button", {
          "type": "button",
          "class": `tf-nav__row${selected ? " is-selected" : ""}`,
          "draggable": "true",
          "data-nav-id": id,
          "aria-current": selected ? "true" : null,
          "onClick": () => select(id),
          "onDragstart": (event) => beginDrag(event, {kind: "move", id}),
        }, [
          icon(navIcon(node)),
          h("span", {class: "tf-nav__tag", text: node.tag}),
          h("span", {class: "tf-nav__class", text: node.classes.join(".")}),
        ]),
      ]));
      if (!ui.collapsed.has(id)) {
        node.children.forEach((childId) => walk(childId, depth + 1));
      }
    };
    rootNode().children.forEach((id) => walk(id, 0));
    dom.navList.replaceChildren(...(rows.length ? rows : [
      h("li", {class: "tf-empty", text: "Nothing on the page yet."}),
    ]));
    const current = dom.navList.querySelector(".is-selected");
    if (current) {
      current.scrollIntoView({block: "nearest"});
    }
  }

  /* ================================
     INSPECTOR: STYLE
     ================================ */

  /**
   * Builds the context used by style controls.
   * @param {!Object} node Selected node.
   * @return {!Object} Control context.
   */
  function buildContext(node) {
    const el = canvasElement(node.id);
    const computed = el ? getComputedStyle(el) : null;
    const parentEl = el ? el.parentElement : null;
    return {
      node,
      key: styleKey(node),
      bp: ui.breakpoint,
      st: ui.styleState,
      display: computed ? computed.display : "block",
      position: computed ? computed.position : "static",
      parentDisplay: parentEl ? getComputedStyle(parentEl).display : "block",
    };
  }

  const currentDecls = (ctx) => getDecls(ctx.key, ctx.bp, ctx.st);
  const currentValue = (ctx, prop) => currentDecls(ctx)[prop] || "";

  /**
   * Finds the value a property inherits from wider breakpoints or states.
   * @param {!Object} ctx Control context.
   * @param {string} prop Property.
   * @return {string} Inherited value or empty.
   */
  function inheritedValue({key, bp, st}, prop) {
    const wider = BREAKPOINTS.slice(0, breakpointIndex(bp) + 1).reverse();
    const sameState = st === "none" ? [] : wider.map(({id}) => [id, st]);
    const base = wider.map(({id}) => [id, "none"]);
    const hit = [...sameState, ...base]
        .filter(([b, s]) => !(b === bp && s === st))
        .map(([b, s]) => getDecls(key, b, s)[prop])
        .find(Boolean);
    return hit || "";
  }

  /**
   * Returns the indicator modifier for a value.
   * @param {string} value Current value.
   * @param {string} inherited Inherited value.
   * @return {string} Class suffix.
   */
  function indicatorClass(value, inherited) {
    if (value) {
      return " is-set";
    }
    return inherited ? " is-inherited" : "";
  }

  /**
   * Normalizes typed values.
   * @param {!Object} control Control definition.
   * @param {string} raw Typed value.
   * @return {string} Clean value.
   */
  function normalize(control, raw) {
    const value = raw.trim();
    const bare = NUMBER_PATTERN.test(value) && Number(value) !== 0;
    return control.type === "unit" && bare ? `${value}px` : value;
  }

  /**
   * Writes a style value from a control.
   * @param {!Object} ctx Control context.
   * @param {string} prop Property.
   * @param {string} value Value.
   * @param {{rerender: (boolean|undefined), now: (boolean|undefined)}=} opts
   *     Options.
   */
  function updateValue(ctx, prop, value, {rerender = false, now = false} = {}) {
    setDecl(ctx.key, ctx.bp, ctx.st, prop, value);
    renderCss();
    refreshIndicator(ctx, prop);
    if (now) {
      commit();
    } else {
      commitSoon();
    }
    if (rerender) {
      renderInspector();
    }
  }

  /**
   * Refreshes the set or inherited marker for one property.
   * @param {!Object} ctx Control context.
   * @param {string} prop Property.
   */
  function refreshIndicator(ctx, prop) {
    const marker = indicatorClass(currentValue(ctx, prop),
        inheritedValue(ctx, prop));
    const label = document.getElementById(`tf-ctl-${prop}-label`);
    if (label) {
      label.className = `tf-field__label${marker}`;
    }
    const box = document.getElementById(`tf-ctl-${prop}`);
    if (box && box.classList.contains("tf-box__input")) {
      box.classList.toggle("is-set", marker === " is-set");
      box.classList.toggle("is-inherited", marker === " is-inherited");
    }
  }

  /**
   * Renders a text or unit input.
   * @param {!Object} control Control definition.
   * @param {!Object} ctx Control context.
   * @param {!Object} field Field info.
   * @return {!HTMLElement} Control.
   */
  function renderTextInput(control, ctx, {id, value, inherited}) {
    const {prop} = control;
    const input = h("input", {
      "class": "tf-input",
      "type": "text",
      "id": id,
      "value": value,
      "placeholder": inherited || control.placeholder || "",
      "list": control.list || null,
      "spellcheck": "false",
      "autocomplete": "off",
      "onInput": (event) => {
        updateValue(ctx, prop, normalize(control, event.target.value));
      },
      "onChange": (event) => {
        const clean = normalize(control, event.target.value);
        event.target.value = clean;
        updateValue(ctx, prop, clean, {now: true});
      },
    });
    if (!control.presets) {
      return input;
    }
    const presets = h("div", {class: "tf-presets"}, control.presets
        .map((preset) => h("button", {
          type: "button",
          class: "tf-preset",
          title: preset.value,
          onClick: () => {
            input.value = preset.value;
            updateValue(ctx, prop, preset.value, {now: true});
          },
        }, preset.label)));
    return h("div", {class: "tf-field__control"}, [input, presets]);
  }

  /**
   * Renders a select control.
   * @param {!Object} control Control definition.
   * @param {!Object} ctx Control context.
   * @param {!Object} field Field info.
   * @return {!HTMLElement} Control.
   */
  function renderSelect(control, ctx, {id, value, inherited}) {
    const known = control.options.some((option) => option.value === value);
    const extra = value && !known ? [{value, label: value}] : [];
    const blank = inherited ? `${inherited} (inherited)` : "Default";
    return h("select", {
      class: "tf-select",
      id,
      value,
      onChange: (event) => updateValue(ctx, control.prop, event.target.value,
          {rerender: control.rerender, now: true}),
    }, [
      h("option", {value: "", text: blank}),
      ...[...control.options, ...extra].map((option) => h("option", {
        value: option.value,
        text: option.label,
      })),
    ]);
  }

  /**
   * Renders a segmented button group.
   * @param {!Object} control Control definition.
   * @param {!Object} ctx Control context.
   * @param {!Object} field Field info.
   * @return {!HTMLElement} Control.
   */
  function renderSegmented(control, ctx, {id, value, inherited}) {
    const cols = control.cols || control.options.length;
    return h("div", {
      "class": "tf-seg",
      "role": "group",
      "style": `--cols: ${cols}`,
      "aria-labelledby": `${id}-label`,
    }, control.options.map((option) => {
      const active = value === option.value;
      const fromAbove = !value && inherited === option.value;
      const modifier = `${active ? " is-active" : ""}` +
        `${fromAbove ? " is-inherited" : ""}`;
      return h("button", {
        "type": "button",
        "class": `tf-seg__btn${modifier}`,
        "id": `${id}-${option.value}`,
        "title": option.label,
        "aria-label": option.icon ? option.label : null,
        "aria-pressed": String(active),
        "onClick": () => updateValue(ctx, control.prop,
            active ? "" : option.value, {rerender: true, now: true}),
      }, option.icon ? [icon(option.icon)] : option.label);
    }));
  }

  /**
   * Converts a color to hex for the color picker.
   * @param {string} value CSS color.
   * @return {string} Six-digit hex.
   */
  function toHex(value) {
    const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value || "");
    if (short) {
      return `#${short[1]}${short[1]}${short[2]}${short[2]}` +
        `${short[3]}${short[3]}`;
    }
    return /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#000000";
  }

  /**
   * Renders a color text input with a picker.
   * @param {!Object} control Control definition.
   * @param {!Object} ctx Control context.
   * @param {!Object} field Field info.
   * @return {!HTMLElement} Control.
   */
  function renderColor(control, ctx, {id, value, inherited}) {
    const {prop} = control;
    const picker = h("input", {
      "class": "tf-color__swatch",
      "type": "color",
      "aria-label": `${control.label} picker`,
      "value": toHex(value || inherited),
    });
    const text = h("input", {
      "class": "tf-input",
      "type": "text",
      "id": id,
      "value": value,
      "placeholder": inherited || "#000000",
      "spellcheck": "false",
      "autocomplete": "off",
      "onInput": (event) => {
        picker.value = toHex(event.target.value.trim());
        updateValue(ctx, prop, event.target.value.trim());
      },
      "onChange": (event) => {
        updateValue(ctx, prop, event.target.value.trim(), {now: true});
      },
    });
    picker.addEventListener("input", () => {
      text.value = picker.value;
      updateValue(ctx, prop, picker.value);
    });
    picker.addEventListener("change", () => commit());
    return h("div", {class: "tf-color"}, [picker, text]);
  }

  /**
   * Renders a labelled field for one property.
   * @param {!Object} control Control definition.
   * @param {!Object} ctx Control context.
   * @return {!HTMLElement} Field row.
   */
  function renderField(control, ctx) {
    const {prop} = control;
    const id = `tf-ctl-${prop}`;
    const value = currentValue(ctx, prop);
    const inherited = inheritedValue(ctx, prop);
    const field = {id, value, inherited};
    const renderers = {
      text: renderTextInput,
      unit: renderTextInput,
      select: renderSelect,
      segmented: renderSegmented,
      color: renderColor,
    };
    const labelTag = control.type === "segmented" ? "span" : "label";
    const title = inherited && !value ?
      `${prop}: ${inherited} (inherited)` :
      prop;
    return h("div", {class: "tf-field"}, [
      h(labelTag, {
        class: `tf-field__label${indicatorClass(value, inherited)}`,
        id: `${id}-label`,
        for: labelTag === "label" ? id : null,
        title,
        text: control.label,
      }),
      renderers[control.type](control, ctx, field),
    ]);
  }

  /**
   * Renders one side input for the box model.
   * @param {!Object} ctx Control context.
   * @param {string} prop Property.
   * @param {string} side Side name.
   * @param {string} label Accessible label.
   * @return {!HTMLElement} Input.
   */
  function renderSideInput(ctx, prop, side, label) {
    const value = currentValue(ctx, prop);
    const inherited = inheritedValue(ctx, prop);
    const control = {type: "unit"};
    return h("input", {
      "class": `tf-box__input tf-box__input--${side}` +
        indicatorClass(value, inherited),
      "type": "text",
      "id": `tf-ctl-${prop}`,
      "value": value,
      "placeholder": inherited || "0",
      "aria-label": label,
      "title": prop,
      "spellcheck": "false",
      "autocomplete": "off",
      "onInput": (event) => {
        updateValue(ctx, prop, normalize(control, event.target.value));
      },
      "onChange": (event) => {
        const clean = normalize(control, event.target.value);
        event.target.value = clean;
        updateValue(ctx, prop, clean, {now: true});
      },
    });
  }

  /**
   * Renders the margin and padding box.
   * @param {!Object} ctx Control context.
   * @return {!HTMLElement} Box model control.
   */
  function renderBox(ctx) {
    const sides = (prefix, name) => SIDES.map((side) =>
      renderSideInput(ctx, `${prefix}-${side}`, side, `${name} ${side}`));
    return h("div", {class: "tf-box"}, [
      h("span", {class: "tf-box__tag", text: "Margin"}),
      ...sides("margin", "Margin"),
      h("div", {class: "tf-box__inner"}, [
        h("span", {class: "tf-box__tag", text: "Padding"}),
        ...sides("padding", "Padding"),
        h("div", {class: "tf-box__core"}),
      ]),
    ]);
  }

  /**
   * Renders the top, right, bottom, left inset box.
   * @param {!Object} ctx Control context.
   * @return {!HTMLElement} Inset control.
   */
  function renderInset(ctx) {
    return h("div", {class: "tf-box"}, [
      h("span", {class: "tf-box__tag", text: "Inset"}),
      ...SIDES.map((side) => renderSideInput(ctx, side, side, `Inset ${side}`)),
      h("div", {class: "tf-box__core"}),
    ]);
  }

  /**
   * Parses declarations typed as CSS.
   * @param {string} text CSS declarations.
   * @return {!Array<!Array<string>>} Property and value pairs.
   */
  function parseDecls(text) {
    return text.split(/;|\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const colon = line.indexOf(":");
          if (colon < 1) {
            return null;
          }
          const raw = line.slice(0, colon).trim();
          const prop = raw.startsWith("--") ? raw : raw.toLowerCase();
          return [prop, line.slice(colon + 1).trim()];
        })
        .filter((pair) => pair && PROP_PATTERN.test(pair[0]) && pair[1]);
  }

  /**
   * Renders the free-form CSS box for other properties.
   * @param {!Object} ctx Control context.
   * @return {!HTMLElement} Custom CSS field.
   */
  function renderCustom(ctx) {
    const extra = Object.entries(currentDecls(ctx))
        .filter(([prop]) => !KNOWN_PROPS.has(prop))
        .map(([prop, value]) => `${prop}: ${value};`)
        .join("\n");
    return h("div", {class: "tf-field tf-field--stack"}, [
      h("label", {
        class: "tf-field__label",
        for: "tf-ctl-custom",
        text: "Any other properties, one per line",
      }),
      h("textarea", {
        class: "tf-textarea",
        id: "tf-ctl-custom",
        rows: "5",
        spellcheck: "false",
        placeholder: "backdrop-filter: blur(8px);\nscroll-margin-top: 6rem;",
        value: extra,
        onChange: (event) => {
          Object.keys(currentDecls(ctx))
              .filter((prop) => !KNOWN_PROPS.has(prop))
              .forEach((prop) => setDecl(ctx.key, ctx.bp, ctx.st, prop, ""));
          parseDecls(event.target.value).forEach(([prop, value]) => {
            setDecl(ctx.key, ctx.bp, ctx.st, prop, value);
          });
          renderCss();
          commit();
          renderInspector();
        },
      }),
    ]);
  }

  /**
   * Renders any control by type.
   * @param {!Object} control Control definition.
   * @param {!Object} ctx Control context.
   * @return {!HTMLElement} Control.
   */
  function renderControl(control, ctx) {
    switch (control.type) {
      case "box":
        return renderBox(ctx);
      case "inset":
        return renderInset(ctx);
      case "custom":
        return renderCustom(ctx);
      default:
        return renderField(control, ctx);
    }
  }

  /**
   * Renders a collapsible group of style controls.
   * @param {!Object} section Section definition.
   * @param {!Object} ctx Control context.
   * @return {!HTMLElement} Section.
   */
  function renderSection(section, ctx) {
    const props = section.controls.flatMap(controlProps);
    const set = Object.keys(currentDecls(ctx));
    const hasValues = section.id === "custom" ?
      set.some((prop) => !KNOWN_PROPS.has(prop)) :
      set.some((prop) => props.includes(prop));
    const controls = section.controls
        .filter((control) => !control.when || control.when(ctx));
    return h("details", {
      class: "tf-section",
      open: ui.openSections.has(section.id),
      onToggle: (event) => {
        if (event.currentTarget.open) {
          ui.openSections.add(section.id);
        } else {
          ui.openSections.delete(section.id);
        }
      },
    }, [
      h("summary", {class: "tf-section__summary"}, [
        icon("chevron_right", "tf-section__chevron"),
        h("span", {text: section.title}),
        hasValues ? h("span", {
          "class": "tf-section__dot",
          "role": "img",
          "aria-label": "has values here",
        }) : null,
      ]),
      h("div", {class: "tf-section__body"},
          controls.map((control) => renderControl(control, ctx))),
    ]);
  }

  /**
   * Renders the class selector block.
   * @param {!Object} ctx Control context.
   * @return {!HTMLElement} Selector block.
   */
  function renderSelector({node, key}) {
    const input = h("input", {
      "class": "tf-input",
      "type": "text",
      "id": "tf-class-input",
      "list": "tf-class-list",
      "placeholder": node.classes.length ? "Add combo class" : "Add a class",
      "aria-label": "Class name",
      "autocomplete": "off",
      "spellcheck": "false",
    });
    const users = key ?
      Object.values(state.nodes)
          .filter((item) => styleKey(item) === key).length :
      0;
    const chips = node.classes.map((cls) => h("li", {class: "tf-chip"}, [
      h("button", {
        "type": "button",
        "class": "tf-chip__name",
        "id": `tf-chip-${cls}`,
        "title": "Rename, or switch to an existing class",
        "aria-label": `Rename class ${cls}`,
        "onClick": () => promptRename(node.id, cls),
      }, cls),
      h("button", {
        "type": "button",
        "class": "tf-chip__remove",
        "aria-label": `Remove class ${cls} from this element`,
        "onClick": () => removeClass(node.id, cls),
      }, [icon("close")]),
    ]));
    return h("div", {class: "tf-selector"}, [
      h("span", {class: "tf-label", text: "Selector"}),
      chips.length ?
        h("ul", {"class": "tf-chips", "aria-label": "Classes"}, chips) :
        null,
      h("form", {
        class: "tf-form-row",
        onSubmit: (event) => {
          event.preventDefault();
          addClass(node.id, input.value);
        },
      }, [
        input,
        h("button", {type: "submit", class: "tf-btn tf-btn--sm"}, "Add"),
      ]),
      key ? h("p", {class: "tf-meta"}, [
        h("code", {text: selectorFor(key, "")}),
        ` on ${users} element${users === 1 ? "" : "s"}`,
      ]) : null,
    ]);
  }

  /**
   * Renders the breakpoint and state row.
   * @return {!HTMLElement} Context block.
   */
  function renderStyleContext() {
    const bp = BREAKPOINTS[breakpointIndex(ui.breakpoint)];
    const bpText = bp.max ? `${bp.label}, ${bp.max}px and below` :
      `${bp.label}, base styles`;
    const stateLabel = STATES.find(({id}) => id === ui.styleState).label;
    return h("div", {class: "tf-context"}, [
      h("span", {class: "tf-badge"}, [icon(bp.icon), bpText]),
      ui.styleState === "none" ? null :
        h("span", {class: "tf-badge tf-badge--alt"}, [
          icon("touch_app"),
          `Editing ${stateLabel} state`,
        ]),
      h("div", {class: "tf-field"}, [
        h("label", {
          class: "tf-field__label",
          for: "tf-state",
          text: "State",
        }),
        h("select", {
          class: "tf-select",
          id: "tf-state",
          value: ui.styleState,
          onChange: (event) => {
            ui.styleState = event.target.value;
            renderInspector();
          },
        }, STATES.map(({id, label}) => h("option", {value: id, text: label}))),
      ]),
    ]);
  }

  /**
   * Renders the Style tab.
   * @param {!Object} ctx Control context.
   * @return {!Array<!HTMLElement>} Panel content.
   */
  function renderStylePanel(ctx) {
    const head = [renderSelector(ctx)];
    if (!ctx.key) {
      return [...head, h("p", {
        class: "tf-empty",
        text: "Add a class to start styling this element.",
      })];
    }
    const sections = SECTIONS
        .filter((section) => !section.when || section.when(ctx))
        .map((section) => renderSection(section, ctx));
    return [...head, renderStyleContext(), ...sections];
  }

  /* ================================
     INSPECTOR: SETTINGS
     ================================ */

  /**
   * Sets or clears an attribute on a node.
   * @param {!Object} node Node.
   * @param {string} name Attribute.
   * @param {?string} value Value, null to clear.
   */
  function setAttr(node, name, value) {
    const rest = omit(node.attrs, name);
    node.attrs = value === null ? rest : {...rest, [name]: value};
    commit();
    renderCanvas();
  }

  /**
   * Renders a labelled text input for settings.
   * @param {string} label Visible label.
   * @param {string} id Input id.
   * @param {string} value Current value.
   * @param {function(string): void} onCommit Change handler.
   * @param {string=} placeholder Placeholder.
   * @return {!HTMLElement} Field.
   */
  function settingInput(label, id, value, onCommit, placeholder = "") {
    return h("div", {class: "tf-field tf-field--stack"}, [
      h("label", {class: "tf-field__label", for: id, text: label}),
      h("input", {
        class: "tf-input",
        type: "text",
        id,
        value,
        placeholder,
        spellcheck: "false",
        autocomplete: "off",
        onChange: (event) => onCommit(event.target.value.trim()),
      }),
    ]);
  }

  /**
   * Renders a labelled select for settings.
   * @param {string} label Visible label.
   * @param {string} id Select id.
   * @param {string} value Current value.
   * @param {!Array<string>} values Options.
   * @param {function(string): void} onCommit Change handler.
   * @return {!HTMLElement} Field.
   */
  function settingSelect(label, id, value, values, onCommit) {
    return h("div", {class: "tf-field tf-field--stack"}, [
      h("label", {class: "tf-field__label", for: id, text: label}),
      h("select", {
        class: "tf-select",
        id,
        value,
        onChange: (event) => onCommit(event.target.value),
      }, values.map((item) => h("option", {value: item, text: item}))),
    ]);
  }

  /**
   * Renders a checkbox for settings.
   * @param {string} label Visible label.
   * @param {string} id Input id.
   * @param {boolean} checked Current state.
   * @param {function(boolean): void} onCommit Change handler.
   * @return {!HTMLElement} Field.
   */
  function settingCheck(label, id, checked, onCommit) {
    return h("label", {class: "tf-check", for: id}, [
      h("input", {
        type: "checkbox",
        id,
        checked,
        onChange: (event) => onCommit(event.target.checked),
      }),
      label,
    ]);
  }

  /**
   * Lists attributes the settings form manages for a node.
   * @param {!Object} node Node.
   * @return {!Set<string>} Managed attribute names.
   */
  function managedAttrs(node) {
    const base = ["class", "id", "aria-label"];
    const byKind = node.kind === "image" ?
      ["src", "alt", "loading", "role"] :
      [];
    const byTag = {a: ["href", "target", "rel"], button: ["type"]};
    return new Set([...base, ...byKind, ...(byTag[node.tag] || [])]);
  }

  /**
   * Parses one attribute line.
   * @param {string} line Text like name="value".
   * @return {!Array<string>} Name and value.
   */
  function parseAttrLine(line) {
    const eq = line.indexOf("=");
    if (eq === -1) {
      return [line.trim(), ""];
    }
    const value = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    return [line.slice(0, eq).trim(), value];
  }

  /**
   * Renders the free-form attribute editor.
   * @param {!Object} node Node.
   * @return {!HTMLElement} Field.
   */
  function renderCustomAttrs(node) {
    const managed = managedAttrs(node);
    const lines = Object.entries(node.attrs)
        .filter(([name]) => !managed.has(name))
        .map(([name, value]) => (value === "" ? name : `${name}="${value}"`))
        .join("\n");
    return h("div", {class: "tf-field tf-field--stack"}, [
      h("label", {
        class: "tf-field__label",
        for: "tf-set-attrs",
        text: "Other attributes, one per line",
      }),
      h("textarea", {
        class: "tf-textarea",
        id: "tf-set-attrs",
        rows: "3",
        spellcheck: "false",
        placeholder: "data-scroll\naria-labelledby=\"about-title\"",
        value: lines,
        onChange: (event) => {
          const kept = Object.entries(node.attrs)
              .filter(([name]) => managed.has(name));
          const parsed = event.target.value.split("\n")
              .map((line) => line.trim())
              .filter(Boolean)
              .map(parseAttrLine)
              .filter(([name]) => isSafeAttr(name, "") && !managed.has(name));
          node.attrs = Object.fromEntries([...kept, ...parsed]);
          commit();
          renderCanvas();
          renderInspector();
        },
      }),
    ]);
  }

  /**
   * Renders element action buttons.
   * @return {!HTMLElement} Actions.
   */
  function renderActions() {
    const action = (iconName, label, handler, extra = "") => h("button", {
      type: "button",
      class: `tf-btn tf-btn--sm ${extra}`.trim(),
      onClick: handler,
    }, [icon(iconName), label]);
    return h("div", {class: "tf-block"}, [
      h("span", {class: "tf-label", text: "Element"}),
      h("div", {class: "tf-actions"}, [
        action("arrow_upward", "Select parent", selectParent),
        action("content_copy", "Duplicate", duplicateSelected),
        action("keyboard_arrow_up", "Move up", () => moveSelected(-1)),
        action("keyboard_arrow_down", "Move down", () => moveSelected(1)),
        action("select_all", "Wrap in div", wrapSelected),
        action("auto_awesome_motion", "Match similar", matchSimilar),
        action("delete", "Delete", deleteSelected, "tf-btn--danger"),
      ]),
    ]);
  }

  /**
   * Renders fields specific to images.
   * @param {!Object} node Image node.
   * @param {function(): void} rerender Commit and redraw.
   * @return {!Array<?HTMLElement>} Fields.
   */
  function imageFields(node, rerender) {
    const decorative = node.attrs.alt === "" &&
      node.attrs.role === "presentation";
    return [
      settingInput("Image URL", "tf-set-src", node.attrs.src || "",
          (value) => setAttr(node, "src", value || IMG_PLACEHOLDER)),
      decorative ? null :
        settingInput("Alt text", "tf-set-alt", node.attrs.alt || "",
            (value) => setAttr(node, "alt", value)),
      settingCheck("Decorative image", "tf-set-decorative", decorative,
          (checked) => {
            const rest = omit(node.attrs, "alt", "role");
            node.attrs = checked ?
              {...rest, alt: "", role: "presentation"} :
              {...rest, alt: "Describe the image"};
            rerender();
          }),
      settingSelect("Loading", "tf-set-loading",
          node.attrs.loading || "lazy", ["lazy", "eager"],
          (value) => setAttr(node, "loading", value)),
    ];
  }

  /**
   * Renders fields specific to links.
   * @param {!Object} node Link node.
   * @param {function(): void} rerender Commit and redraw.
   * @return {!Array<!HTMLElement>} Fields.
   */
  function linkFields(node, rerender) {
    return [
      settingInput("Link URL", "tf-set-href", node.attrs.href || "",
          (value) => setAttr(node, "href", value || "#"), "/contact-us"),
      settingCheck("Open in new tab", "tf-set-target",
          node.attrs.target === "_blank", (checked) => {
            const rest = omit(node.attrs, "target", "rel");
            node.attrs = checked ?
              {...rest, target: "_blank", rel: "noopener"} :
              rest;
            rerender();
          }),
    ];
  }

  /**
   * Renders the text editing field.
   * @param {!Object} node Text node.
   * @return {!HTMLElement} Field.
   */
  function textField(node) {
    return h("div", {class: "tf-field tf-field--stack"}, [
      h("label", {
        class: "tf-field__label",
        for: "tf-set-text",
        text: "Text",
      }),
      h("textarea", {
        class: "tf-textarea",
        id: "tf-set-text",
        rows: "4",
        value: node.text,
        onInput: (event) => {
          node.text = event.target.value;
          const el = canvasElement(node.id);
          if (el) {
            el.replaceChildren();
            appendText(el, node.text);
          }
          commitSoon();
          scheduleOverlay();
        },
      }),
    ]);
  }

  /**
   * Renders the Settings tab.
   * @param {!Object} node Selected node.
   * @return {!Array<!HTMLElement>} Panel content.
   */
  function renderSettingsPanel(node) {
    const rerender = () => {
      commit();
      renderAll();
    };
    const iconFields = node.kind !== "icon" ? [] : [
      settingInput("Icon name", "tf-set-icon", node.text, (value) => {
        node.text = value || "star";
        rerender();
      }, "star"),
      h("p", {
        class: "tf-hint",
        text: "Any Material Symbols name, for example: phone, schedule.",
      }),
    ];
    const buttonFields = node.tag !== "button" ? [] : [
      settingSelect("Type", "tf-set-type", node.attrs.type || "button",
          ["button", "submit", "reset"],
          (value) => setAttr(node, "type", value)),
    ];
    return [
      settingSelect("Tag", "tf-set-tag", node.tag, TAGS[node.kind], (tag) => {
        node.tag = tag;
        rerender();
      }),
      settingInput("ID", "tf-set-id", node.attrs.id || "", (value) => {
        setAttr(node, "id", value ? value.replace(/\s+/g, "-") : null);
      }, "section-title"),
      node.kind === "text" ? textField(node) : null,
      ...iconFields,
      ...(node.kind === "image" ? imageFields(node, rerender) : []),
      ...(node.tag === "a" ? linkFields(node, rerender) : []),
      ...buttonFields,
      settingInput("ARIA label", "tf-set-aria", node.attrs["aria-label"] || "",
          (value) => setAttr(node, "aria-label", value || null)),
      renderCustomAttrs(node),
      renderActions(),
    ].filter(Boolean);
  }

  /** Renders both inspector tabs for the selection. */
  function renderInspector() {
    const active = document.activeElement;
    const focusId = active && dom.inspector.contains(active) ? active.id : "";
    const node = getNode(ui.selectedId);
    if (!node) {
      const note = "Select an element on the canvas or in the Navigator.";
      dom.stylePanel.replaceChildren(h("p", {class: "tf-empty", text: note}));
      dom.settingsPanel.replaceChildren(h("p", {
        class: "tf-empty",
        text: note,
      }));
      return;
    }
    updateClassList();
    const ctx = buildContext(node);
    dom.stylePanel.replaceChildren(...renderStylePanel(ctx));
    dom.settingsPanel.replaceChildren(...renderSettingsPanel(node));
    const target = focusId ? document.getElementById(focusId) : null;
    if (target) {
      target.focus({preventScroll: true});
    }
  }

  /* ================================
     PALETTE
     ================================ */

  /** Renders the Add panel. */
  function renderPalette() {
    dom.palette.replaceChildren(...PALETTE.map(({group, items}, index) => {
      const titleId = `tf-palette-${index}`;
      return h("section", {
        "class": "tf-palette__group",
        "aria-labelledby": titleId,
      }, [
        h("h2", {class: "tf-palette__title", id: titleId, text: group}),
        h("ul", {class: "tf-palette__grid"}, items.map((item) =>
          h("li", {}, [
            h("button", {
              "type": "button",
              "class": "tf-palette__item",
              "draggable": "true",
              "title": `Add ${item.label}. Click or drag onto the canvas.`,
              "onClick": () => addElement(item),
              "onDragstart": (event) => beginDrag(event, {kind: "new", item}),
            }, [icon(item.icon), h("span", {text: item.label})]),
          ]))),
      ]);
    }));
  }

  /* ================================
     EXPORT
     ================================ */

  /**
   * Builds section comment labels for top-level elements.
   * @return {!Array<string>} Labels in order.
   */
  function sectionLabels() {
    return rootNode().children.reduce((acc, id) => {
      const node = getNode(id);
      const name = (node.classes[0] || node.tag)
          .replace(/[-_]+/g, " ")
          .trim()
          .toUpperCase();
      if (/\b(HERO|CTA)\b/.test(name)) {
        return {count: acc.count, labels: [...acc.labels, name]};
      }
      const count = acc.count + 1;
      return {count, labels: [...acc.labels, `${count}. ${name}`]};
    }, {count: 0, labels: []}).labels;
  }

  /**
   * Serializes a node to indented HTML.
   * @param {string} id Node id.
   * @param {number} depth Indent depth.
   * @return {string} HTML.
   */
  function serializeNode(id, depth) {
    const node = getNode(id);
    const pad = "  ".repeat(depth);
    const attrs = elementAttributes(node)
        .map(([name, value]) => (value === "" && name !== "alt" ?
          ` ${name}` :
          ` ${name}="${escapeHtml(value)}"`))
        .join("");
    if (node.kind === "image") {
      return `${pad}<img${attrs}>`;
    }
    if (node.kind === "text" || node.kind === "icon") {
      const text = escapeHtml(node.text).replace(/\n/g, "<br>");
      return `${pad}<${node.tag}${attrs}>${text}</${node.tag}>`;
    }
    if (!node.children.length) {
      return `${pad}<${node.tag}${attrs}></${node.tag}>`;
    }
    return [
      `${pad}<${node.tag}${attrs}>`,
      ...node.children.map((childId) => serializeNode(childId, depth + 1)),
      `${pad}</${node.tag}>`,
    ].join("\n");
  }

  /**
   * Builds the exported HTML snippet.
   * @return {string} HTML.
   */
  function buildExportHtml() {
    const labels = sectionLabels();
    return rootNode().children
        .map((id, index) => `<!-- ${labels[index]} -->\n${serializeNode(id, 0)}`)
        .join("\n\n");
  }

  /**
   * Formats one CSS rule.
   * @param {{selector: string, entries: !Array}} rule Rule.
   * @param {string} indent Indent prefix.
   * @return {string} CSS.
   */
  function formatRule({selector, entries}, indent) {
    const body = entries
        .map(([prop, value]) => `${indent}  ${prop}: ${value};`)
        .join("\n");
    return `${indent}${selector} {\n${body}\n${indent}}`;
  }

  /**
   * Formats rules for keys across all breakpoints.
   * @param {!Array<string>} keys Style keys.
   * @return {string} CSS.
   */
  function formatGroup(keys) {
    return BREAKPOINTS.map(({id, max}) => {
      const indent = max ? "  " : "";
      const rules = rulesFor(keys, id, true)
          .map((rule) => formatRule(rule, indent))
          .join("\n\n");
      if (!rules || !max) {
        return rules;
      }
      return `@media (max-width: ${max}px) {\n${rules}\n}`;
    }).filter(Boolean).join("\n\n");
  }

  /**
   * Checks whether any exported rule animates.
   * @param {!Array<string>} keys Style keys.
   * @return {boolean} True when motion is used.
   */
  function usesMotion(keys) {
    return keys.some((key) => Object.values(state.styles[key] || {})
        .flatMap((bpRule) => Object.values(bpRule))
        .flatMap((decls) => Object.keys(decls))
        .some((prop) => /^(transition|animation)/.test(prop)));
  }

  /**
   * Builds the exported CSS grouped by section.
   * @return {string} CSS.
   */
  function buildExportCss() {
    const labels = sectionLabels();
    const emitted = new Set();
    const blocks = rootNode().children.map((id, index) => {
      const keys = [...new Set(subtreeIds(id)
          .map((nodeId) => styleKey(getNode(nodeId)))
          .filter((key) => key && state.styles[key] && !emitted.has(key)))];
      keys.forEach((key) => emitted.add(key));
      const body = formatGroup(keys);
      if (!body) {
        return "";
      }
      const banner = [
        "/* ================================",
        `   ${labels[index]}`,
        "   ================================ */",
      ].join("\n");
      return `${banner}\n${body}`;
    }).filter(Boolean);
    const motion = usesMotion([...emitted]) ? [REDUCED_MOTION_CSS] : [];
    return [...blocks, ...motion].join("\n\n");
  }

  /**
   * Indents every line of a block.
   * @param {string} text Text.
   * @param {string} pad Prefix.
   * @return {string} Indented text.
   */
  function indentLines(text, pad) {
    return text.split("\n").map((line) => (line ? `${pad}${line}` : line))
        .join("\n");
  }

  /**
   * Builds a standalone HTML document.
   * @param {string} html Body HTML.
   * @param {string} css Stylesheet.
   * @return {string} Document.
   */
  function buildExportDoc(html, css) {
    const hasIcons = Object.values(state.nodes)
        .some((node) => node.kind === "icon");
    const fonts = fontsHref();
    const links = [
      `<link rel="stylesheet" href="${BOOTSTRAP_CSS}">`,
      hasIcons ? `<link rel="stylesheet" href="${ICON_FONT_CSS}">` : "",
      fonts ? `<link rel="stylesheet" href="${fonts}">` : "",
    ].filter(Boolean).map((line) => `  ${line}`).join("\n");
    const base = "ul,\nol,\n:where(ul, ol)[class] {\n  padding-left: 0;\n}";
    return [
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "<head>",
      "  <meta charset=\"UTF-8\">",
      "  <meta name=\"viewport\" " +
        "content=\"width=device-width, initial-scale=1.0\">",
      "  <title>Template Foundry Export</title>",
      links,
      "  <style>",
      indentLines([base, css].filter(Boolean).join("\n\n"), "    "),
      "  </style>",
      "</head>",
      "<body>",
      "",
      indentLines(html, "  "),
      "",
      "</body>",
      "</html>",
      "",
    ].join("\n");
  }

  /** Opens the export dialog with fresh code. */
  function openExport() {
    if (history.timer) {
      commit();
    }
    const html = buildExportHtml();
    const css = buildExportCss();
    const [htmlBox, cssBox, pageBox] = dom.exportCodes;
    htmlBox.value = html || "<!-- The canvas is empty -->";
    cssBox.value = css || "/* No styles yet */";
    pageBox.value = buildExportDoc(html, css);
    dom.exportDialog.showModal();
  }

  /**
   * Copies text to the clipboard.
   * @param {string} text Text.
   * @param {!HTMLTextAreaElement} fallback Field used if the API fails.
   */
  async function copyText(text, fallback) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard");
    } catch (error) {
      fallback.focus();
      fallback.select();
      const copied = document.execCommand("copy");
      showToast(copied ? "Copied to clipboard" : "Press Ctrl+C to copy");
    }
  }

  /**
   * Downloads text as a file.
   * @param {string} name File name.
   * @param {string} content File content.
   * @param {string} type MIME type.
   */
  function downloadFile(name, content, type) {
    const url = URL.createObjectURL(new Blob([content], {type}));
    const link = h("a", {href: url, download: name});
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ================================
     FEEDBACK
     ================================ */

  /**
   * Shows a short toast.
   * @param {string} message Text.
   */
  function showToast(message) {
    clearTimeout(toastTimer);
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 2200);
  }

  /**
   * Announces a message to screen readers.
   * @param {string} message Text.
   */
  function announce(message) {
    dom.live.textContent = "";
    requestAnimationFrame(() => {
      dom.live.textContent = message;
    });
  }

  /* ================================
     VIEW
     ================================ */

  /**
   * Switches the canvas breakpoint.
   * @param {string} id Breakpoint id.
   */
  function setBreakpoint(id) {
    ui.breakpoint = id;
    dom.frame.dataset.breakpoint = id;
    dom.bpButtons.forEach((button) => {
      button.setAttribute("aria-pressed",
          String(button.dataset.breakpoint === id));
    });
    renderInspector();
    scheduleOverlay();
  }

  /** Toggles preview mode. */
  function togglePreview() {
    ui.preview = !ui.preview;
    dom.canvas.classList.toggle("is-preview", ui.preview);
    dom.previewBtn.setAttribute("aria-pressed", String(ui.preview));
    renderCanvas();
  }

  /** Renders everything. */
  function renderAll() {
    renderCanvas();
    renderCss();
    renderNavigator();
    renderInspector();
    updateHistoryButtons();
  }

  /**
   * Wires a tablist with roving tabindex, adapted from components-lib tabs.js.
   * @param {!Element} tablist Tablist element.
   */
  function initTabs(tablist) {
    const tabs = [...tablist.querySelectorAll("[role=\"tab\"]")];
    const activate = (tab, focus) => {
      tabs.forEach((item) => {
        const on = item === tab;
        item.setAttribute("aria-selected", String(on));
        item.tabIndex = on ? 0 : -1;
        document.getElementById(item.getAttribute("aria-controls"))
            .hidden = !on;
      });
      if (focus) {
        tab.focus();
      }
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (event) => {
        const moves = {
          ArrowRight: index + 1,
          ArrowLeft: index - 1,
          Home: 0,
          End: tabs.length - 1,
        };
        if (!(event.key in moves)) {
          return;
        }
        event.preventDefault();
        activate(tabs[(moves[event.key] + tabs.length) % tabs.length], true);
      });
    });
  }

  /**
   * Checks whether a key event comes from a text field.
   * @param {!EventTarget} target Event target.
   * @return {boolean} True when typing.
   */
  function isTyping(target) {
    return Boolean(target && (target.isContentEditable ||
        (target.closest && target.closest("input, textarea, select"))));
  }

  /**
   * Handles global keyboard shortcuts.
   * @param {!KeyboardEvent} event Key event.
   */
  function onKeydown(event) {
    if (dom.exportDialog.open || isTyping(event.target)) {
      return;
    }
    const mod = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();
    if (mod) {
      const actions = {
        z: () => travel(event.shiftKey ? 1 : -1),
        y: () => travel(1),
        d: duplicateSelected,
        c: copySelected,
        v: pasteClipboard,
      };
      if (actions[key]) {
        event.preventDefault();
        actions[key]();
      }
      return;
    }
    switch (event.key) {
      case "Delete":
      case "Backspace":
        if (ui.selectedId) {
          event.preventDefault();
          deleteSelected();
        }
        break;
      case "Escape":
        if (ui.selectedId) {
          selectParent();
        }
        break;
      default:
        break;
    }
  }

  /* ================================
     EVENTS
     ================================ */

  /** Binds canvas pointer and drag events. */
  function bindCanvas() {
    dom.page.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) {
        event.preventDefault();
      }
      if (ui.preview || ui.editingId) {
        return;
      }
      const el = event.target.closest("[data-tf-id]");
      select(el ? el.dataset.tfId : null);
    });

    dom.page.addEventListener("dblclick", (event) => {
      const el = event.target.closest("[data-tf-id]");
      const node = el ? getNode(el.dataset.tfId) : null;
      if (ui.preview || !node || !["text", "icon"].includes(node.kind)) {
        return;
      }
      event.preventDefault();
      startEditing(el, node);
    });

    dom.page.addEventListener("mouseover", (event) => {
      const el = event.target.closest("[data-tf-id]");
      ui.hoveredId = el ? el.dataset.tfId : null;
      scheduleOverlay();
    });

    dom.page.addEventListener("mouseleave", () => {
      ui.hoveredId = null;
      scheduleOverlay();
    });

    dom.page.addEventListener("dragstart", (event) => {
      const el = event.target.closest ?
        event.target.closest("[data-tf-id]") :
        null;
      if (!el || ui.preview || ui.editingId) {
        event.preventDefault();
        return;
      }
      beginDrag(event, {kind: "move", id: el.dataset.tfId});
    });

    dom.page.addEventListener("load", scheduleOverlay, true);

    dom.scroller.addEventListener("click", (event) => {
      if (event.target === dom.scroller || event.target === dom.frame) {
        select(null);
      }
    });

    dom.scroller.addEventListener("dragover", (event) => {
      handleDragOver(event, canvasDropTarget, showCanvasDrop);
    });
    dom.scroller.addEventListener("dragleave", (event) => {
      if (!dom.scroller.contains(event.relatedTarget)) {
        dom.drop.classList.remove("is-visible");
      }
    });
    dom.scroller.addEventListener("drop", handleDrop);

    dom.navList.addEventListener("dragover", (event) => {
      handleDragOver(event, navDropTarget, showNavDrop);
    });
    dom.navList.addEventListener("drop", handleDrop);
    document.addEventListener("dragend", endDrag);

    const observer = new ResizeObserver(scheduleOverlay);
    observer.observe(dom.frame);
    observer.observe(dom.page);
    window.addEventListener("resize", scheduleOverlay);
  }

  /** Binds toolbar and panel buttons. */
  function bindActions() {
    const actions = {
      "undo": () => travel(-1),
      "redo": () => travel(1),
      "preview": togglePreview,
      "export": openExport,
      "close-export": () => dom.exportDialog.close(),
      "copy-export": () => {
        const box = dom.exportCodes.find((code) => !code.parentElement.hidden);
        copyText(box.value, box);
      },
      "download-page": () => {
        downloadFile("template-foundry.html", dom.exportCodes[2].value,
            "text/html");
      },
      "save-json": () => {
        downloadFile("template-foundry.json", JSON.stringify(state, null, 2),
            "application/json");
      },
      "open-json": () => dom.importInput.click(),
      "clean-styles": cleanStyles,
      "new-project": () => {
        if (window.confirm("Start a new blank project? You can undo this.")) {
          loadProject(freshState());
        }
      },
    };
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-action]");
      if (button && actions[button.dataset.action]) {
        actions[button.dataset.action]();
      }
    });
    dom.bpButtons.forEach((button) => {
      button.addEventListener("click", () => {
        setBreakpoint(button.dataset.breakpoint);
      });
    });
    dom.importInput.addEventListener("change", importProject);
    dom.fontsInput.addEventListener("change", () => {
      state.fonts = dom.fontsInput.value;
      applyFonts();
      commit();
    });
    document.querySelectorAll("[role=\"tablist\"]").forEach(initTabs);
    document.addEventListener("keydown", onKeydown);
  }

  /* ================================
     INIT
     ================================ */

  /** Collects DOM references. */
  function collectDom() {
    const one = (selector) => document.querySelector(selector);
    Object.assign(dom, {
      canvas: one("[data-canvas]"),
      scroller: one("[data-scroller]"),
      frame: one("[data-frame]"),
      page: one("[data-page]"),
      hoverBox: one("[data-hover-box]"),
      selectBox: one("[data-select-box]"),
      selectLabel: one("[data-select-label]"),
      drop: one("[data-drop]"),
      sizeLabel: one("[data-size-label]"),
      palette: one("[data-palette]"),
      navList: one("[data-nav-list]"),
      inspector: one("[data-inspector]"),
      stylePanel: one("[data-style-panel]"),
      settingsPanel: one("[data-settings-panel]"),
      exportDialog: one("[data-export-dialog]"),
      exportCodes: [...document.querySelectorAll("[data-export-code]")],
      importInput: one("[data-import-input]"),
      fontsInput: one("#tf-fonts"),
      classList: one("#tf-class-list"),
      fontList: one("#tf-font-list"),
      canvasCss: one("#tf-canvas-css"),
      toast: one("[data-toast]"),
      live: one("[data-live]"),
      undoBtn: one("[data-action=\"undo\"]"),
      redoBtn: one("[data-action=\"redo\"]"),
      previewBtn: one("[data-action=\"preview\"]"),
      bpButtons: [...document.querySelectorAll("button[data-breakpoint]")],
      fontLink: h("link", {rel: "stylesheet"}),
    });
    document.head.append(dom.fontLink);
  }

  /** Starts the builder. */
  function initializeApp() {
    collectDom();
    state = loadSaved() || freshState();
    history.stack = [JSON.stringify(state)];
    history.index = 0;
    dom.fontsInput.value = state.fonts || "";
    applyFonts();
    renderPalette();
    bindCanvas();
    bindActions();
    renderAll();
  }

  if (document.readyState === "complete") {
    initializeApp();
  } else {
    window.addEventListener("load", initializeApp, {once: true});
  }
})();
