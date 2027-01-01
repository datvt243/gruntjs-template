// Lints the compiled CSS in dist/ (stylelint can't parse indented .sass).
// Rules about whitespace and quoting are off: Sass decides the output formatting, not the source.
// no-descending-specificity is off because it compares unrelated components in the single bundle.
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'rule-empty-line-before': null,
    'at-rule-empty-line-before': null,
    'comment-empty-line-before': null,
    'declaration-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'selector-attribute-quotes': null,
    'no-descending-specificity': null
  }
};
