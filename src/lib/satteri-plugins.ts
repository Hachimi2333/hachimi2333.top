// Copyright (c) 2026 Hachimi2333
import { defineHastPlugin } from 'satteri';

/**
 * Adds target/rel to external http(s) links and lazy/async loading to images.
 * Leaves code blocks untouched.
 */
export const externalLinksAndLazyImages = defineHastPlugin({
  name: 'external-links-and-lazy-images',
  element: {
    filter: ['a', 'img'],
    visit(node, context) {
      if (node.tagName === 'a') {
        const href = node.properties.href;
        if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
          if (!('target' in node.properties)) {
            context.setProperty(node, 'target', '_blank');
          }
          if (!('rel' in node.properties)) {
            context.setProperty(node, 'rel', ['noopener', 'noreferrer']);
          }
        }
      } else if (node.tagName === 'img') {
        if (!('loading' in node.properties)) {
          context.setProperty(node, 'loading', 'lazy');
        }
        if (!('decoding' in node.properties)) {
          context.setProperty(node, 'decoding', 'async');
        }
      }
    },
  },
});
