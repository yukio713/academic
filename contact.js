const copyButton = document.querySelector('#copy-email');
const contactLink = document.querySelector('#contact-link');
const emailAddress = document.querySelector('#email-address');
const emailStatus = document.querySelector('#email-status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  contactLink.hidden = true;

  copyButton.addEventListener('click', async () => {
    emailStatus.textContent = '';

    try {
      await navigator.clipboard.writeText(emailAddress.textContent.trim());
      emailStatus.textContent = 'Email address copied.';
    } catch {
      emailStatus.textContent = `Copy this address manually: ${emailAddress.textContent.trim()}`;
    }
  });
}
