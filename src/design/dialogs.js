import Swal from 'sweetalert2';

function readToken(name, fallback) {
  const scope = document.querySelector('.ds') || document.documentElement;
  const value = getComputedStyle(scope).getPropertyValue(name).trim();
  return value || fallback;
}

// Resolves to true only when the user confirms. Text is never read as HTML.
export async function confirmDialog({ title, text, confirmText = 'Confirm', cancelText = 'Cancel', destructive = false }) {
  const result = await Swal.fire({
    titleText: title,
    text,
    icon: destructive ? 'warning' : 'question',
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: destructive
      ? readToken('--danger', undefined)
      : readToken('--brand', undefined),
    focusCancel: destructive,
  });
  return result.isConfirmed;
}

export async function alertDialog({ title, text, icon = 'info' }) {
  await Swal.fire({
    titleText: title,
    text,
    icon,
    confirmButtonText: 'OK',
    confirmButtonColor: readToken('--brand', undefined),
  });
}
