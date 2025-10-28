// Global state management
let file1Data = null;
let file2Data = null;
let file1Name = '';
let file2Name = '';
let expectedColumnCount = 5;
let comparisonResults = {
  common: [],
  excel1Unique: [],
  excel2Unique: []
};

// Pagination state
const paginationState = {
  common: { currentPage: 1, itemsPerPage: 20, filteredData: [] },
  excel1: { currentPage: 1, itemsPerPage: 20, filteredData: [] },
  excel2: { currentPage: 1, itemsPerPage: 20, filteredData: [] }
};

// DOM elements
const file1Input = document.getElementById('file1Input');
const file2Input = document.getElementById('file2Input');
const uploadArea1 = document.getElementById('uploadArea1');
const uploadArea2 = document.getElementById('uploadArea2');
const file1Info = document.getElementById('file1Info');
const file2Info = document.getElementById('file2Info');
const file1NameEl = document.getElementById('file1Name');
const file2NameEl = document.getElementById('file2Name');
const file1SizeEl = document.getElementById('file1Size');
const file2SizeEl = document.getElementById('file2Size');
const clearFile1Btn = document.getElementById('clearFile1');
const clearFile2Btn = document.getElementById('clearFile2');
const compareBtn = document.getElementById('compareBtn');
const resetBtn = document.getElementById('resetBtn');
const loadingIndicator = document.getElementById('loadingIndicator');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const resultsSection = document.getElementById('resultsSection');
const columnCountSelect = document.getElementById('columnCount');
const columnInfo = document.getElementById('columnInfo');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalFooter = document.getElementById('modalFooter');
const modalClose = document.getElementById('modalClose');
const modalCancelBtn = document.getElementById('modalCancelBtn');
const modalConfirmBtn = document.getElementById('modalConfirmBtn');

// Event listeners
file1Input.addEventListener('change', (e) => handleFileSelect(e, 1));
file2Input.addEventListener('change', (e) => handleFileSelect(e, 2));
clearFile1Btn.addEventListener('click', () => clearFile(1));
clearFile2Btn.addEventListener('click', () => clearFile(2));
compareBtn.addEventListener('click', compareFiles);
resetBtn.addEventListener('click', resetApplication);
columnCountSelect.addEventListener('change', handleColumnCountChange);
modalClose.addEventListener('click', closeModal);
modalCancelBtn.addEventListener('click', closeModal);

// Search event listeners
document.getElementById('searchCommon').addEventListener('input', (e) => handleSearch(e.target.value, 'common'));
document.getElementById('searchExcel1').addEventListener('input', (e) => handleSearch(e.target.value, 'excel1'));
document.getElementById('searchExcel2').addEventListener('input', (e) => handleSearch(e.target.value, 'excel2'));

// Modal close on outside click
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Drag and drop functionality
setupDragAndDrop(uploadArea1, file1Input);
setupDragAndDrop(uploadArea2, file2Input);

function setupDragAndDrop(area, input) {
  area.addEventListener('dragover', (e) => {
    e.preventDefault();
    area.classList.add('drag-over');
  });

  area.addEventListener('dragleave', () => {
    area.classList.remove('drag-over');
  });

  area.addEventListener('drop', (e) => {
    e.preventDefault();
    area.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      input.files = files;
      const event = new Event('change', { bubbles: true });
      input.dispatchEvent(event);
    }
  });
}

function handleColumnCountChange(event) {
  expectedColumnCount = parseInt(event.target.value) || 5;
  columnInfo.innerHTML = `<span class="info-badge">✅ ${expectedColumnCount} columns selected</span>`;
  
  // Clear existing files if column count changes
  if (file1Data || file2Data) {
    showModal(
      '⚠️ Column Count Changed',
      `<p>You've changed the expected column count to <strong>${expectedColumnCount}</strong>.</p><p>Your uploaded files will be cleared. Please re-upload files with the new column count.</p>`,
      () => {
        clearFile(1);
        clearFile(2);
        closeModal();
      },
      'Continue'
    );
  }
}

function handleFileSelect(event, fileNumber) {
  const file = event.target.files[0];
  if (!file) return;

  // Validate file size (10MB max)
  const maxSize = 10 * 1024 * 1024;
  if (file.size > maxSize) {
    showModal('❌ File Size Error', `<p>📁 <strong>${file.name}</strong></p><p>File size exceeds 10MB limit. Please upload a smaller file.</p><p><em>Current size: ${(file.size / (1024 * 1024)).toFixed(2)} MB</em></p>`, null, null, true);
    return;
  }

  // Validate file type
  const validExtensions = ['.xlsx', '.xls', '.csv'];
  const fileName = file.name.toLowerCase();
  const isValid = validExtensions.some(ext => fileName.endsWith(ext));
  
  if (!isValid) {
    showModal('❌ Invalid File Format', `<p>📁 <strong>${file.name}</strong></p><p>Invalid file format. Please upload an Excel file (.xlsx, .xls) or CSV file.</p>`, null, null, true);
    return;
  }

  // Read and parse the file
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });

      // Validate data structure
      if (jsonData.length < 2) {
        showError(`File ${fileNumber} appears to be empty or has no data rows.`);
        return;
      }

      // Check if we have the expected number of columns
      const headerRow = jsonData[0];
      const actualColumns = headerRow ? headerRow.filter(h => h !== undefined && h !== null && h !== '').length : 0;
      
      if (actualColumns !== expectedColumnCount) {
        showModal(
          '❌ Column Count Mismatch',
          `<p>📁 <strong>${file.name}</strong></p>
          <p>This file has <strong class="mismatch-highlight">${actualColumns} columns</strong>, but you specified <strong>${expectedColumnCount} columns</strong>.</p>
          <table class="mismatch-table">
            <tr>
              <th>Expected</th>
              <th>Found</th>
              <th>Status</th>
            </tr>
            <tr>
              <td>${expectedColumnCount}</td>
              <td class="${actualColumns !== expectedColumnCount ? 'mismatch-highlight' : ''}">${actualColumns}</td>
              <td>${actualColumns === expectedColumnCount ? '✅ Match' : '❌ Mismatch'}</td>
            </tr>
          </table>
          <p><em>Please ensure your file has exactly ${expectedColumnCount} columns or adjust the column count setting.</em></p>`,
          null,
          null,
          true
        );
        return;
      }

      // Store the data
      const processedData = {
        headers: headerRow,
        rows: jsonData.slice(1).filter(row => row.length > 0) // Remove empty rows
      };

      if (fileNumber === 1) {
        file1Data = processedData;
        file1Name = file.name;
        displayFileInfo(file, 1);
      } else {
        file2Data = processedData;
        file2Name = file.name;
        displayFileInfo(file, 2);
      }

      hideError();
      checkCompareButton();
    } catch (error) {
      showError(`Error reading file ${fileNumber}: ${error.message}`);
    }
  };

  reader.onerror = () => {
    showError(`Error reading file ${fileNumber}. Please try again.`);
  };

  reader.readAsArrayBuffer(file);
}

function displayFileInfo(file, fileNumber) {
  const sizeKB = (file.size / 1024).toFixed(2);
  const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
  const sizeText = file.size < 1024 * 1024 ? `${sizeKB} KB` : `${sizeMB} MB`;

  if (fileNumber === 1) {
    file1NameEl.textContent = file.name;
    file1SizeEl.textContent = sizeText;
    uploadArea1.style.display = 'none';
    file1Info.style.display = 'flex';
    clearFile1Btn.style.display = 'block';
  } else {
    file2NameEl.textContent = file.name;
    file2SizeEl.textContent = sizeText;
    uploadArea2.style.display = 'none';
    file2Info.style.display = 'flex';
    clearFile2Btn.style.display = 'block';
  }
}

function clearFile(fileNumber) {
  if (fileNumber === 1) {
    file1Data = null;
    file1Name = '';
    file1Input.value = '';
    uploadArea1.style.display = 'block';
    file1Info.style.display = 'none';
    clearFile1Btn.style.display = 'none';
  } else {
    file2Data = null;
    file2Name = '';
    file2Input.value = '';
    uploadArea2.style.display = 'block';
    file2Info.style.display = 'none';
    clearFile2Btn.style.display = 'none';
  }
  checkCompareButton();
  hideResults();
}

function checkCompareButton() {
  compareBtn.disabled = !(file1Data && file2Data);
}

function compareFiles() {
  if (!file1Data || !file2Data) return;

  // Validate both files have the same column count
  const file1Cols = file1Data.headers.length;
  const file2Cols = file2Data.headers.length;
  
  if (file1Cols !== file2Cols) {
    showModal(
      '⚠️ Column Mismatch Warning',
      `<p>The two files have different column counts:</p>
      <table class="mismatch-table">
        <tr>
          <th>File</th>
          <th>Columns</th>
          <th>Status</th>
        </tr>
        <tr>
          <td>📄 ${file1Name}</td>
          <td>${file1Cols}</td>
          <td>${file1Cols === expectedColumnCount ? '✅' : '⚠️'}</td>
        </tr>
        <tr>
          <td>📄 ${file2Name}</td>
          <td>${file2Cols}</td>
          <td>${file2Cols === expectedColumnCount ? '✅' : '⚠️'}</td>
        </tr>
      </table>
      <p><strong>Do you want to proceed with comparison?</strong></p>
      <p><em>Note: Only the first ${Math.min(file1Cols, file2Cols)} columns will be compared.</em></p>`,
      () => {
        closeModal();
        performComparisonWithLoading();
      },
      '🚀 Proceed with Comparison'
    );
    return;
  }
  
  performComparisonWithLoading();
}

function performComparisonWithLoading() {
  showLoading();
  hideError();
  hideSuccess();

  // Simulate processing delay for better UX
  setTimeout(() => {
    try {
      // Perform comparison
      const result = performComparison(file1Data, file2Data);
      comparisonResults = result;

      // Display results
      displayResults(result, file1Data.headers);
      showModal(
        '✅ Comparison Complete!',
        `<p style="text-align: center; font-size: 48px; margin: 20px 0;">🎉</p>
        <p><strong>Files compared successfully!</strong></p>
        <ul style="text-align: left; margin: 16px 0;">
          <li>✅ Common rows: <strong>${result.common.length}</strong></li>
          <li>📄 File 1 unique: <strong>${result.excel1Unique.length}</strong></li>
          <li>📄 File 2 unique: <strong>${result.excel2Unique.length}</strong></li>
        </ul>
        <p><em>Scroll down to view the results and download data.</em></p>`,
        closeModal,
        'View Results',
        true
      );
      hideLoading();
      resetBtn.style.display = 'inline-flex';
    } catch (error) {
      hideLoading();
      showModal('❌ Comparison Error', `<p>An error occurred during comparison:</p><p><strong>${error.message}</strong></p><p><em>Please check your files and try again.</em></p>`, null, null, true);
    }
  }, 800);
}

function performComparison(data1, data2) {
  const common = [];
  const excel1Unique = [];
  const excel2Unique = [];

  // Create a set of row signatures from file 2 for fast lookup
  const file2Signatures = new Set();
  const file2RowMap = new Map();

  data2.rows.forEach(row => {
    const signature = createRowSignature(row);
    file2Signatures.add(signature);
    if (!file2RowMap.has(signature)) {
      file2RowMap.set(signature, []);
    }
    file2RowMap.get(signature).push(row);
  });

  // Check rows from file 1
  const file1SignaturesProcessed = new Set();
  data1.rows.forEach(row => {
    const signature = createRowSignature(row);
    if (file2Signatures.has(signature)) {
      if (!file1SignaturesProcessed.has(signature)) {
        common.push(row);
        file1SignaturesProcessed.add(signature);
      }
    } else {
      excel1Unique.push(row);
    }
  });

  // Check rows from file 2 that weren't in file 1
  const file2SignaturesProcessed = new Set();
  data2.rows.forEach(row => {
    const signature = createRowSignature(row);
    if (!file1SignaturesProcessed.has(signature) && !file2SignaturesProcessed.has(signature)) {
      excel2Unique.push(row);
      file2SignaturesProcessed.add(signature);
    }
  });

  return { common, excel1Unique, excel2Unique };
}

function createRowSignature(row) {
  // Create a normalized signature for comparison
  // Trim whitespace and convert to lowercase for case-insensitive comparison
  return row.slice(0, 5).map(cell => {
    if (cell === null || cell === undefined) return '';
    return String(cell).trim().toLowerCase();
  }).join('|');
}

function displayResults(results, headers) {
  // Initialize pagination state with full data
  paginationState.common.filteredData = results.common;
  paginationState.excel1.filteredData = results.excel1Unique;
  paginationState.excel2.filteredData = results.excel2Unique;
  paginationState.common.currentPage = 1;
  paginationState.excel1.currentPage = 1;
  paginationState.excel2.currentPage = 1;

  // Display common data
  document.getElementById('commonCount').textContent = results.common.length;
  renderTableWithPagination('commonTable', 'paginationCommon', headers, results.common, 'common');

  // Display Excel 1 unique data
  document.getElementById('excel1Count').textContent = results.excel1Unique.length;
  renderTableWithPagination('excel1Table', 'paginationExcel1', headers, results.excel1Unique, 'excel1');

  // Display Excel 2 unique data
  document.getElementById('excel2Count').textContent = results.excel2Unique.length;
  renderTableWithPagination('excel2Table', 'paginationExcel2', headers, results.excel2Unique, 'excel2');

  // Setup download buttons
  setupDownloadButton('downloadCommon', 'common_data.xlsx', headers, results.common);
  setupDownloadButton('downloadExcel1', 'excel1_unique.xlsx', headers, results.excel1Unique);
  setupDownloadButton('downloadExcel2', 'excel2_unique.xlsx', headers, results.excel2Unique);

  resultsSection.style.display = 'block';
}

function renderTableWithPagination(tableId, paginationId, headers, data, dataType) {
  const state = paginationState[dataType];
  const startIndex = (state.currentPage - 1) * state.itemsPerPage;
  const endIndex = startIndex + state.itemsPerPage;
  const paginatedData = state.filteredData.slice(startIndex, endIndex);
  
  renderTable(tableId, headers, paginatedData);
  renderPagination(paginationId, state, dataType, headers);
}

function renderTable(tableId, headers, data) {
  const table = document.getElementById(tableId);
  table.innerHTML = '';

  if (data.length === 0) {
    table.innerHTML = `<tr><td class="empty-state" colspan="${expectedColumnCount}">🔍 No data found</td></tr>`;
    return;
  }

  // Create header
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  headers.forEach((header, index) => {
    if (index < expectedColumnCount) {
      const th = document.createElement('th');
      th.textContent = header || `Column ${index + 1}`;
      headerRow.appendChild(th);
    }
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Create body
  const tbody = document.createElement('tbody');
  data.forEach(row => {
    const tr = document.createElement('tr');
    for (let i = 0; i < expectedColumnCount; i++) {
      const td = document.createElement('td');
      td.textContent = row[i] !== undefined && row[i] !== null ? row[i] : '';
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
}

function renderPagination(paginationId, state, dataType, headers) {
  const container = document.getElementById(paginationId);
  container.innerHTML = '';
  
  const totalPages = Math.ceil(state.filteredData.length / state.itemsPerPage);
  
  if (totalPages <= 1) {
    return; // No pagination needed
  }
  
  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.className = 'pagination-btn';
  prevBtn.textContent = '← Previous';
  prevBtn.disabled = state.currentPage === 1;
  prevBtn.onclick = () => changePage(dataType, state.currentPage - 1, headers);
  container.appendChild(prevBtn);
  
  // Page info
  const pageInfo = document.createElement('span');
  pageInfo.className = 'pagination-info';
  pageInfo.textContent = `Page ${state.currentPage} of ${totalPages}`;
  container.appendChild(pageInfo);
  
  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'pagination-btn';
  nextBtn.textContent = 'Next →';
  nextBtn.disabled = state.currentPage === totalPages;
  nextBtn.onclick = () => changePage(dataType, state.currentPage + 1, headers);
  container.appendChild(nextBtn);
  
  // Total count
  const totalInfo = document.createElement('span');
  totalInfo.className = 'pagination-info';
  totalInfo.textContent = `(${state.filteredData.length} rows)`;
  container.appendChild(totalInfo);
}

function changePage(dataType, newPage, headers) {
  const state = paginationState[dataType];
  state.currentPage = newPage;
  
  const tableId = dataType === 'common' ? 'commonTable' : (dataType === 'excel1' ? 'excel1Table' : 'excel2Table');
  const paginationId = dataType === 'common' ? 'paginationCommon' : (dataType === 'excel1' ? 'paginationExcel1' : 'paginationExcel2');
  
  renderTableWithPagination(tableId, paginationId, headers, comparisonResults[dataType === 'common' ? 'common' : (dataType === 'excel1' ? 'excel1Unique' : 'excel2Unique')], dataType);
}

function handleSearch(searchTerm, dataType) {
  const state = paginationState[dataType];
  const fullData = dataType === 'common' ? comparisonResults.common : (dataType === 'excel1' ? comparisonResults.excel1Unique : comparisonResults.excel2Unique);
  
  if (!searchTerm) {
    state.filteredData = fullData;
  } else {
    const term = searchTerm.toLowerCase();
    state.filteredData = fullData.filter(row => 
      row.some(cell => 
        cell && String(cell).toLowerCase().includes(term)
      )
    );
  }
  
  state.currentPage = 1;
  const tableId = dataType === 'common' ? 'commonTable' : (dataType === 'excel1' ? 'excel1Table' : 'excel2Table');
  const paginationId = dataType === 'common' ? 'paginationCommon' : (dataType === 'excel1' ? 'paginationExcel1' : 'paginationExcel2');
  
  renderTableWithPagination(tableId, paginationId, file1Data.headers, fullData, dataType);
}

function setupDownloadButton(buttonId, filename, headers, data) {
  const button = document.getElementById(buttonId);
  button.onclick = () => downloadExcel(filename, headers, data);
}

function downloadExcel(filename, headers, data) {
  if (data.length === 0) {
    showModal('⚠️ No Data', '<p>There is no data to download.</p><p><em>Please compare files first.</em></p>', null, null, true);
    return;
  }

  try {
    // Create worksheet data with headers
    const worksheetData = [headers, ...data];
    
    // Create workbook
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
    
    // Download
    XLSX.writeFile(workbook, filename);
    
    showModal(
      '✅ Download Successful',
      `<p style="text-align: center; font-size: 48px; margin: 20px 0;">🎉</p>
      <p><strong>${filename}</strong> has been downloaded successfully!</p>
      <p>📁 <em>${data.length} rows exported</em></p>`,
      closeModal,
      'Close',
      true
    );
  } catch (error) {
    showModal('❌ Download Error', `<p>An error occurred while downloading the file:</p><p><strong>${error.message}</strong></p>`, null, null, true);
  }
}

function resetApplication() {
  showModal(
    '🔄 Reset Application',
    '<p>Are you sure you want to clear all files and results?</p><p><em>This action cannot be undone.</em></p>',
    () => {
      clearFile(1);
      clearFile(2);
      hideResults();
      hideError();
      hideSuccess();
      resetBtn.style.display = 'none';
      comparisonResults = {
        common: [],
        excel1Unique: [],
        excel2Unique: []
      };
      // Clear search inputs
      document.getElementById('searchCommon').value = '';
      document.getElementById('searchExcel1').value = '';
      document.getElementById('searchExcel2').value = '';
      closeModal();
    },
    '🗑️ Reset'
  );
}

function showModal(title, bodyHTML, onConfirm, confirmText = 'OK', hideCancel = false) {
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHTML;
  
  if (hideCancel) {
    modalCancelBtn.style.display = 'none';
  } else {
    modalCancelBtn.style.display = 'inline-flex';
  }
  
  if (onConfirm) {
    modalConfirmBtn.textContent = confirmText;
    modalConfirmBtn.onclick = onConfirm;
    modalConfirmBtn.style.display = 'inline-flex';
  } else {
    modalConfirmBtn.style.display = 'none';
  }
  
  if (hideCancel && !onConfirm) {
    modalConfirmBtn.textContent = 'Close';
    modalConfirmBtn.onclick = closeModal;
    modalConfirmBtn.style.display = 'inline-flex';
  }
  
  modal.style.display = 'flex';
}

function closeModal() {
  modal.style.display = 'none';
}

function showLoading() {
  loadingIndicator.style.display = 'block';
}

function hideLoading() {
  loadingIndicator.style.display = 'none';
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = 'block';
  setTimeout(hideError, 5000);
}

function hideError() {
  errorMessage.style.display = 'none';
}

function showSuccess(message) {
  successMessage.textContent = message;
  successMessage.style.display = 'block';
  setTimeout(hideSuccess, 3000);
}

function hideSuccess() {
  successMessage.style.display = 'none';
}

function hideResults() {
  resultsSection.style.display = 'none';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  expectedColumnCount = parseInt(columnCountSelect.value) || 5;
});