/**
 * In-page sending for forms marked data-ajax-form.
 * Without this script the forms still work: they post normally and the server redirects.
 */

type FieldErrors = Record<string, string>;

function setup(form: HTMLFormElement) {
  const wrap = form.closest<HTMLElement>('[data-form-wrap]');
  const status = wrap?.querySelector<HTMLElement>('[data-form-status]');
  const done = wrap?.querySelector<HTMLElement>('[data-form-done]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!wrap || !status || !done || !button) return;

  const say = (message: string) => {
    status.replaceChildren();
    if (message) {
      const p = document.createElement('p');
      p.textContent = message;
      status.append(p);
    }
  };

  const clearErrors = () => {
    form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((el) => {
      el.hidden = true;
      el.textContent = '';
    });
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  };

  const showErrors = (errors: FieldErrors) => {
    let first: HTMLElement | null = null;
    for (const [name, message] of Object.entries(errors)) {
      const slot = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
      if (slot) {
        slot.textContent = message;
        slot.hidden = false;
      }
      form.querySelectorAll<HTMLElement>(`[name="${name}"]`).forEach((input) => {
        input.setAttribute('aria-invalid', 'true');
        first ??= input;
      });
    }
    say(Object.keys(errors).length ? status.dataset.msgFix ?? '' : status.dataset.msgInvalid ?? '');
    (first as HTMLElement | null)?.focus();
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();
    say('');
    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const body = await response.json().catch(() => ({}));

      if (response.ok && body.ok) {
        form.hidden = true;
        done.hidden = false;
        done.focus();
        return;
      }
      if (response.status === 422 || response.status === 400) {
        showErrors(body.errors ?? {});
      } else {
        say(body.message ?? status.dataset.msgError ?? '');
        status.scrollIntoView({ block: 'center' });
      }
    } catch {
      say(status.dataset.msgError ?? '');
      status.scrollIntoView({ block: 'center' });
    } finally {
      button.disabled = false;
      button.textContent = button.dataset.label ?? 'Send';
    }
  });
}

document.querySelectorAll<HTMLFormElement>('form[data-ajax-form]').forEach(setup);
