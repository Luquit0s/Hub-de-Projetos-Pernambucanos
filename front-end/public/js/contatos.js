const contactsContainer = document.getElementById('contacts');

function contactCard(contact) {
  const name = esc(contact.nome || contact.username);
  const details = [];
  if (contact.email) {
    const email = esc(contact.email);
    details.push(`<a href="mailto:${email}">${email}</a>`);
  }
  if (contact.telefone) {
    const phone = esc(contact.telefone);
    details.push(`<a href="tel:${encodeURIComponent(contact.telefone)}">${phone}</a>`);
  }
  if (contact.site) {
    const site = esc(contact.site);
    details.push(`<a href="${site}" target="_blank" rel="noopener noreferrer">Site</a>`);
  }
  if (contact.localizacao) details.push(`<span>${esc(contact.localizacao)}</span>`);

  const initials = esc(name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '?');
  return `
    <article class="contact-card">
      <div class="contact-avatar" aria-hidden="true">${initials}</div>
      <div class="contact-card-content">
        <h2>${name}</h2>
        <p class="contact-handle">@${esc(contact.username)}</p>
        ${contact.area_atuacao ? `<p class="contact-role">${esc(contact.area_atuacao)}</p>` : ''}
        <div class="contact-links">${details.join('')}</div>
      </div>
    </article>`;
}

(async () => {
  try {
    await montarSidebar('contatos');
    const contacts = await api('/api/contatos/');
    contactsContainer.innerHTML = contacts.length
      ? contacts.map(contactCard).join('')
      : '<p class="aviso">Ainda não há contatos compartilhados. Você pode permitir que outras pessoas encontrem você nas configurações de compartilhamento do seu perfil.</p>';
  } catch (error) {
    contactsContainer.innerHTML = `<p class="aviso">${esc(error.message || 'Não foi possível carregar os contatos.')}</p>`;
  }
})();
