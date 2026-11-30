const saveButton = document.querySelector('.save-button');
const memoryDialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => {
  memoryDialog.showModal();
});