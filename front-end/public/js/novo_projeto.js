const form = document.getElementById('project-form');
const submitButton = document.getElementById('submit-project');
const feedback = document.getElementById('form-feedback');

(async () => {
  try {
    await montarSidebar('projetos');
  } catch (error) {
    feedback.textContent = error.message || 'Não foi possível carregar sua conta.';
  }
})();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  feedback.textContent = '';

  const formData = new FormData(form);
  const projeto = Object.fromEntries(formData.entries());

  try {
    const criado = await api('/api/projetos/', {
      method: 'POST',
      body: JSON.stringify(projeto),
    });
    window.location.href = `/projeto.html?id=${encodeURIComponent(criado.id)}`;
  } catch (error) {
    feedback.textContent = error.message || 'Não foi possível publicar o projeto.';
    submitButton.disabled = false;
  }
});
