export const $ = (selector, scope = document) => scope.querySelector(selector);
export const $$ = (selector, scope = document) =>
  scope.querySelectorAll(selector);
export const create = (tag, props = {}) => {
  const el = document.createElement(tag);
  Object.assign(el, props);
  return el;
};
