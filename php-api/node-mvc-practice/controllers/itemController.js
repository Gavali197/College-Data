const itemModel = require('../models/itemModel');

exports.renderDashboard = async (req, res) => {
  const selectedCategory = req.query.category || 'ALL';
  try {
    const sqlItems = await itemModel.fetchItemsFromPhp(selectedCategory);
    const submissions = itemModel.getFormSubmissions();

    res.render('index', {
      sqlItems,
      submissions,
      selectedCategory,
      flashMessage: null,
      errorMessage: null
    });
  } catch (err) {
    res.render('index', {
      sqlItems: [],
      submissions: itemModel.getFormSubmissions(),
      selectedCategory,
      flashMessage: null,
      errorMessage: `Could not load SQL data via PHP: ${err.message}`
    });
  }
};

exports.handleFormSubmit = async (req, res) => {
  const { selectedDropboxPath, customNote, priority } = req.body;
  const selectedCategory = req.query.category || 'ALL';

  try {
    const sqlItems = await itemModel.fetchItemsFromPhp(selectedCategory);

    if (!selectedDropboxPath || !customNote || !customNote.trim()) {
      return res.status(400).render('index', {
        sqlItems,
        submissions: itemModel.getFormSubmissions(),
        selectedCategory,
        flashMessage: null,
        errorMessage: 'Please select a Dropbox item from SQL and enter a note.'
      });
    }

    itemModel.addFormSubmission({
      selectedDropboxPath,
      customNote: customNote.trim(),
      priority: priority || 'Normal'
    });

    res.render('index', {
      sqlItems,
      submissions: itemModel.getFormSubmissions(),
      selectedCategory,
      flashMessage: 'Form saved in Node.js MVC controller!',
      errorMessage: null
    });
  } catch (err) {
    res.status(500).render('index', {
      sqlItems: [],
      submissions: itemModel.getFormSubmissions(),
      selectedCategory,
      flashMessage: null,
      errorMessage: `Error processing form: ${err.message}`
    });
  }
};