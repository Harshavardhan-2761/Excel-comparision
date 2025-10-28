# 📊 Dynamic Excel Comparator

<img width="1011" height="803" alt="image" src="https://github.com/user-attachments/assets/26a83075-90e1-4782-ae73-a14207538dc3" />

<div align="center">

![Excel Comparator Banner](https://img.shields.io/badge/📊_Dynamic_Excel_Comparator-4285F4?style=for-the-badge&logoColor=white)

**A powerful, client-side web application for comparing two Excel files and extracting common and unique data with a stunning modern UI.**

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-FF6B6B?style=for-the-badge)](https://ppl-ai-code-interpreter-files.s3.amazonaws.com/web/direct-files/709c75e6b25af0b79b3e169677cdcc3b/9aa5ee01-adc5-4713-88c9-68f1f78022f6/index.html)
[![GitHub Stars](https://img.shields.io/github/stars/Harshavardhan-2761/dynamic-excel-comparator?style=for-the-badge&logo=github)](https://github.com/Harshavardhan-2761/dynamic-excel-comparator)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## 🎯 Overview

Transform your data comparison workflow with this **intelligent Excel comparison tool**. Built with modern web technologies, it provides a seamless experience for identifying common data and unique records across two Excel files, all while maintaining complete privacy with client-side processing.

## ✨ Key Features

### 🔧 Core Functionality
- 📏 **Dynamic Column Selection** - Specify column count before upload for flexible dataset handling
- 🔍 **Intelligent Validation** - Automatic column count verification with visual mismatch warnings
- 📊 **Three-Way Data Extraction**:
  - 🟢 **Common Data** - Records present in both files
  - 🔵 **File 1 Unique** - Records exclusive to first file
  - 🟠 **File 2 Unique** - Records exclusive to second file
- 🧠 **Smart Comparison** - Case-insensitive matching with whitespace trimming
- 🎨 **Difference Highlighting** - Visual indicators for mismatched cells with warning icons

### 🎨 Premium UI/UX
- 💫 **Modern Card-Based Layout** - Clean, professional dashboard design
- ⏳ **Animated Preloader** - Beautiful loading animations during file processing
- 🔔 **Interactive Modals** - Error handling, confirmations, and success notifications
- 🎭 **Rich Icons & Emojis** - FontAwesome icons and emojis throughout interface
- 🌈 **Color-Coded Results** - Distinct themes for each result section
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices

### 📄 Advanced Table Features
- 📑 **Smart Pagination** - Automatic pagination for datasets with >20 rows
- 🔎 **Search & Filter** - Per-table search functionality for quick data lookup
- 📌 **Sticky Headers** - Color-coded headers that stay visible while scrolling
- 💾 **Export to Excel** - Download each result set as separate Excel files

### 🔒 Privacy & Security
- 🏠 **100% Client-Side** - All processing happens in your browser
- 🚫 **No Server Upload** - Your data never leaves your device
- 🗑️ **No Storage** - Data is processed in-memory only

## 🛠️ Tech Stack

<div align="center">

### Frontend Technologies
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

### Libraries & APIs
![SheetJS](https://img.shields.io/badge/SheetJS-326CE5?style=for-the-badge&logo=microsoftexcel&logoColor=white)
![FontAwesome](https://img.shields.io/badge/Font_Awesome-339AF0?style=for-the-badge&logo=fontawesome&logoColor=white)
![File API](https://img.shields.io/badge/File_API-FF6B6B?style=for-the-badge&logo=javascript&logoColor=white)

### Development Tools
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

</div>

## 🚀 Quick Start

### Prerequisites
```bash
# No installation required! Just a modern web browser
✅ Chrome, Firefox, Edge, or Safari
✅ JavaScript enabled
✅ No additional dependencies
```

### Installation & Usage

1. **Clone the repository**
   ```bash
   git clone https://github.com/Harshavardhan-2761/dynamic-excel-comparator.git
   cd dynamic-excel-comparator
   ```

2. **Open the application**
   ```bash
   # Simply open index.html in your browser
   open index.html
   # OR
   # Use a local server for best experience
   python -m http.server 8000
   ```

3. **Start comparing!**
   - Specify your column count
   - Upload two Excel files
   - Compare and analyze results
   - Export your findings


## 🎯 Use Cases

| Scenario | Description |
|----------|-------------|
| 📊 **Data Migration** | Compare old vs new datasets during system migrations |
| 🔍 **Quality Assurance** | Verify data synchronization between different systems |
| 📦 **Inventory Management** | Find missing or extra items between inventory lists |
| 🗄️ **Database Comparison** | Compare exported data from different database sources |
| 📋 **Report Validation** | Ensure consistency across multiple business reports |
| 🔄 **Data Reconciliation** | Identify discrepancies in financial or operational data |

## 📁 Project Structure

```
dynamic-excel-comparator/
│
├── 📄 index.html              # Main application file
├── 📖 README.md               # Project documentation
├── 📄 LICENSE                 # MIT License
└── 📁 assets/
    ├── 🎨 styles/            # (Embedded in index.html)
    ├── 📜 scripts/           # (Embedded in index.html)
    └── 🖼️ images/            # Application screenshots
```

## 🔧 Technical Implementation

### Data Processing Flow
```mermaid
graph TD
    A[Upload Files] --> B[Validate Columns]
    B --> C{Columns Match?}
    C -->|Yes| D[Parse Excel Data]
    C -->|No| E[Show Error Modal]
    D --> F[Generate Row Hashes]
    F --> G[Compare Data Sets]
    G --> H[Split into 3 Categories]
    H --> I[Display Results]
    I --> J[Enable Export]
```

### Key Algorithms
- **Hash-Based Comparison**: O(n+m) time complexity for efficient row matching
- **Column Validation**: Real-time structure verification
- **Memory Management**: Optimized for large datasets without memory leaks

## 📝 Supported File Formats

| Format | Extension | Description |
|--------|-----------|-------------|
| Excel 2007+ | `.xlsx` | Modern Excel format with full feature support |
| Excel 97-2003 | `.xls` | Legacy Excel format compatibility |
| CSV | `.csv` | Comma-separated values for universal compatibility |

## 🐛 Troubleshooting

<details>
<summary><strong>🔧 Common Issues & Solutions</strong></summary>

### Files not uploading
- ✅ Ensure file format is `.xlsx`, `.xls`, or `.csv`
- ✅ Check file isn't corrupted or password-protected
- ✅ Try a different browser if issues persist

### Column count mismatch error
- ✅ Verify both files have identical column structure
- ✅ Check for merged cells or hidden columns
- ✅ Ensure consistent data formatting

### Slow performance with large files
- ✅ For files >50,000 rows, processing may take time
- ✅ Close other browser tabs to free memory
- ✅ Consider splitting very large datasets

### Download not working
- ✅ Disable popup blockers in browser settings
- ✅ Check browser download permissions
- ✅ Clear browser cache and try again

</details>



## 📊 Project Stats

<div align="center">

![GitHub repo size](https://img.shields.io/github/repo-size/Harshavardhan-2761/dynamic-excel-comparator?style=for-the-badge)
![GitHub code size](https://img.shields.io/github/languages/code-size/Harshavardhan-2761/dynamic-excel-comparator?style=for-the-badge)
![GitHub top language](https://img.shields.io/github/languages/top/Harshavardhan-2761/dynamic-excel-comparator?style=for-the-badge)

</div>

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License - Feel free to use, modify, and distribute!
```

## 👨‍💻 Author

<div align="center">

**Harsha Vardhan**

[![GitHub](https://img.shields.io/badge/GitHub-Harshavardhan--2761-181717?style=for-the-badge&logo=github)](https://github.com/Harshavardhan-2761)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](https://in.linkedin.com/in/harsha-vardhan-t-93bb5a2b7)

*Full Stack Developer | AI Enthusiast | Open Source Contributor*

</div>

## 🌟 Other Projects

Check out my other exciting projects:

| Project | Description | Tech Stack |
|---------|-------------|------------|
| [**AI Chat**](https://github.com/Harshavardhan-2761/ai-chat) | AI Chatbot with 3D Assistant | React, Three.js, AI/ML |
| [**Summarizer**](https://github.com/Harshavardhan-2761/Summarizer) | PDF/URL summarization with QA | Python, NLP, FastAPI |
| [**Weekend Explorer**](https://github.com/Harshavardhan-2761/Weekend-Explorer) | Location-based activity finder | JavaScript, Maps API |
| [**JSON Convert**](https://github.com/Harshavardhan-2761/JSON-Convert) | JSON to HTML converter | HTML, CSS, JavaScript |
| [**PMLite**](https://github.com/Harshavardhan-2761/pmlite) | Lightweight Postman alternative | JavaScript, REST APIs |

## 🙏 Acknowledgments

- 📚 **SheetJS** - Excellent Excel parsing library
- 🎨 **FontAwesome** - Beautiful icon library
- 🌍 **Open Source Community** - Inspiration and support
- 💡 **Contributors** - Everyone who helps improve this project

## 📞 Support

<div align="center">

**Found this project helpful? Give it a ⭐!**

[![GitHub stars](https://img.shields.io/github/stars/Harshavardhan-2761/dynamic-excel-comparator?style=social)](https://github.com/Harshavardhan-2761/dynamic-excel-comparator/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Harshavardhan-2761/dynamic-excel-comparator?style=social)](https://github.com/Harshavardhan-2761/dynamic-excel-comparator/network)

For questions, suggestions, or support:
- 🐛 [Open an Issue](https://github.com/Harshavardhan-2761/dynamic-excel-comparator/issues)
- 💬 [Start a Discussion](https://github.com/Harshavardhan-2761/dynamic-excel-comparator/discussions)
- 📧 [Email Support](mailto:tvenkataharsha@gmail.com)

</div>

---

<div align="center">

**Made by 👤 [Harsha Vardhan](https://github.com/Harshavardhan-2761)**

*Compare smarter, not harder* 📊✨

</div>
