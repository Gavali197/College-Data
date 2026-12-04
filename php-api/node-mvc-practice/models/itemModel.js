const PHP_API_URL = 'http://localhost:3000/get_items.php';

// In-memory form submissions for MVC form practice
const customSubmissions = [];

async function fetchItemsFromPhp(category = 'ALL') {
  const url = `${PHP_API_URL}?category=${encodeURIComponent(category)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`PHP API returned status ${response.status}`);
  }

  const payload = await response.json();
  return Array.isArray(payload.data) ? payload.data : [];
}

function addFormSubmission({ selectedDropboxPath, customNote, priority }) {
  const entry = {
    id: customSubmissions.length + 1,
    selectedDropboxPath,
    customNote,
    priority,
    submittedAt: new Date().toISOString()
  };
  customSubmissions.unshift(entry);
  return entry;
}

function getFormSubmissions() {
  return customSubmissions;
}

module.exports = {
  fetchItemsFromPhp,
  addFormSubmission,
  getFormSubmissions
};