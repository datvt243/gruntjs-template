// Demo only: forms marked [data-demo-form] have no backend. After the browser's own
// validation passes, the form is swapped for the .form-success element right after it.
export function initDemoForms() {
  for (const form of document.querySelectorAll('form[data-demo-form]')) {
    const success = form.nextElementSibling;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });

    // Inside a dialog, start fresh each time it closes.
    form.closest('dialog')?.addEventListener('close', () => {
      form.reset();
      form.hidden = false;
      success.hidden = true;
    });
  }
}
