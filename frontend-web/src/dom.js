// @ts-check
export function byId(id) {
    return document.getElementById(id);
}

export function clear(element) {
    if (!element) return;
    element.replaceChildren?.();
    if (element.childNodes?.length) {
        while (element.firstChild) element.removeChild(element.firstChild);
    } else if (!element.replaceChildren) {
        element.textContent = "";
    }
}

export function text(value) {
    return document.createTextNode(String(value ?? ""));
}

export function element(tagName, options = {}, children = []) {
    const node = document.createElement(tagName);
    const normalizedChildren = Array.isArray(children) ? children : [children];

    if (options.className) node.className = options.className;
    if (options.text !== undefined) node.textContent = String(options.text ?? "");
    if (options.title !== undefined) node.title = String(options.title ?? "");
    if (options.value !== undefined) node.value = String(options.value ?? "");
    if (options.type !== undefined) node.type = options.type;
    if (options.checked !== undefined) node.checked = Boolean(options.checked);
    if (options.disabled !== undefined) node.disabled = Boolean(options.disabled);
    if (options.required !== undefined) node.required = Boolean(options.required);

    Object.entries(options.attrs || {}).forEach(([name, value]) => {
        if (value !== false && value !== null && value !== undefined) node.setAttribute(name, value === true ? "" : String(value));
    });
    Object.entries(options.dataset || {}).forEach(([name, value]) => {
        if (value !== null && value !== undefined) node.dataset[name] = String(value);
    });
    Object.entries(options.on || {}).forEach(([eventName, listener]) => {
        if (typeof listener === "function") node.addEventListener(eventName, listener);
    });

    normalizedChildren.forEach(child => {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(typeof child === "string" || typeof child === "number" ? text(child) : child);
    });
    return node;
}

export function replaceChildren(parent, children = []) {
    if (!parent) return;
    const normalizedChildren = Array.isArray(children) ? children : [children];
    if (typeof parent.replaceChildren === "function") {
        parent.replaceChildren(...normalizedChildren.filter(Boolean));
        return;
    }
    clear(parent);
    normalizedChildren.filter(Boolean).forEach(child => parent.appendChild(child));
}

export function option(value, label, selected = false) {
    return element("option", { value, text: label, attrs: selected ? { selected: true } : {} });
}

export function paragraph(message, className = "small") {
    return element("p", { className, text: message });
}

export function emptyTableRow(colspan, message) {
    return element("tr", {}, [
        element("td", { attrs: { colspan }, text: message })
    ]);
}

export function badge(label, className = "badge") {
    return element("span", { className, text: label });
}

export function button(label, options = {}) {
    return element("button", {
        type: "button",
        className: options.className,
        text: label,
        dataset: options.dataset,
        on: options.on,
        attrs: options.attrs
    });
}
