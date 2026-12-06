// ==UserScript==
// @name         Vinted - Titre Ultra-Optimisé
// @namespace    http://tampermonkey.net/
// @version      5.1
// @description  Performance maximale avec MutationObserver et Design Premium
// @author       Gemini
// @match        *://www.vinted.fr/*
// @match        *://www.vinted.be/*
// @updateURL    https://raw.githubusercontent.com/xcn02/vinted/main/Vinted%20-%20Titre%20Ultra-Optimis%C3%A9-5.0.user.js
// @downloadURL  https://raw.githubusercontent.com/xcn02/vinted/main/Vinted%20-%20Titre%20Ultra-Optimis%C3%A9-5.0.user.js
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 1. On pré-injecte le CSS une seule fois (plus performant que le style inline)
    const style = document.createElement('style');
    style.innerHTML = `
        .vinted-custom-overlay {
            position: absolute;
            top: 0; left: 0; right: 0;
            padding: 8px 8px 20px 8px;
            background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%);
            color: white !important;
            font-family: "Maison Neue", sans-serif;
            font-size: 11px;
            font-weight: 600;
            z-index: 10;
            pointer-events: none;
            border-radius: 4px 4px 0 0;
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            text-shadow: 0px 1px 2px rgba(0,0,0,0.5);
        }
        .u-position-relative { position: relative !important; }
    `;
    document.head.appendChild(style);

    const selector = 'a[data-testid*="--overlay-link"]';

    function processItems(nodes) {
        const links = new Set();
        for (const node of nodes) {
            const element = node instanceof Element ? node : node.parentElement;
            if (!element) continue;
            const parentLink = element.closest(selector);
            if (parentLink) links.add(parentLink);
            element.querySelectorAll(selector).forEach(link => links.add(link));
        }

        for (const link of links) {
            const container = link.closest('.u-position-relative');
            if (!container) continue;
            const labelled = (link.getAttribute('aria-labelledby') || '')
                .split(/\s+/).filter(Boolean)
                .map(id => document.getElementById(id)?.textContent || '')
                .join(' ').trim();
            const fullTitle = link.getAttribute('title')?.trim() ||
                link.querySelector('[title]')?.getAttribute('title')?.trim() ||
                labelled;
            if (!fullTitle) continue;
            const cleanTitle = fullTitle.split(',')[0].trim();
            if (!cleanTitle) continue;
            let overlay = container.querySelector('.vinted-custom-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.className = 'vinted-custom-overlay';
                overlay.textContent = cleanTitle;
                container.appendChild(overlay);
            } else if (overlay.textContent !== cleanTitle) {
                overlay.textContent = cleanTitle;
            }
        }
    }

    const observer = new MutationObserver(mutations => {
        const nodes = new Set();
        for (const mutation of mutations) {
            if (mutation.type === 'childList') {
                if (mutation.target instanceof Element && mutation.target.closest(selector)) {
                    nodes.add(mutation.target);
                }
                mutation.addedNodes.forEach(node => nodes.add(node));
            } else {
                nodes.add(mutation.target);
            }
        }
        processItems(nodes);
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['title', 'aria-labelledby', 'data-testid', 'href']
    });

    processItems([document.body]);
    console.info('[Vinted Titres 5.1] Script actif');
})();
