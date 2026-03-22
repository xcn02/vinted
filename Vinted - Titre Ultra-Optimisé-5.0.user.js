// ==UserScript==
// @name         Vinted - Titre Ultra-Optimisé
// @namespace    http://tampermonkey.net/
// @version      5.0
// @description  Performance maximale avec MutationObserver et Design Premium
// @author       Gemini
// @match        *://www.vinted.fr/*
// @match        *://www.vinted.be/*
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

    // 2. Fonction de traitement optimisée
    function processItems(nodes) {
        nodes.forEach(node => {
            // On vérifie si c'est un élément HTML
            if (!(node instanceof HTMLElement)) return;

            // On cherche les liens d'annonce dans le nouveau nœud
            const links = node.querySelectorAll('a[data-testid*="--overlay-link"]');

            links.forEach(link => {
                const container = link.closest('.u-position-relative');
                if (container && !container.querySelector('.vinted-custom-overlay')) {
                    const fullTitle = link.getAttribute('title');
                    if (fullTitle) {
                        const cleanTitle = fullTitle.split(',')[0];
                        const overlay = document.createElement('div');
                        overlay.className = 'vinted-custom-overlay';
                        overlay.innerText = cleanTitle;
                        container.appendChild(overlay);
                    }
                }
            });
        });
    }

    // 3. Utilisation du MutationObserver (L'élite de l'optimisation JS)
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.addedNodes.length) {
                processItems(mutation.addedNodes);
            }
        }
    });

    // On lance l'observation sur le corps de la page
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // Premier passage pour les éléments déjà présents
    processItems([document.body]);

})();