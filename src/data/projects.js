// Section 04 — Featured projects. `id` picks the visual in ProjectVisuals.jsx.

export const projects = [
  {
    id: 'voice',
    title: 'Voice-Controlled Drive-Thru Chatbot',
    date: 'March 2026',
    badge: 'Voice AI',
    link: 'https://github.com/nikithamatta12/drive_thru_chabot',
    points: [
      'Designed an end-to-end voice ordering assistant combining speech-to-text, natural language processing (NLP), and text-to-speech, with stateful dialogue handling for multi-step orders.',
      'Stored menu and order data in SQLite for fast local access and added barcode generation for order tracking.',
      'Deployed a responsive Streamlit interface for live demonstrations of the complete ordering flow.',
    ],
    stack: ['Python', 'Pandas', 'SQLite', 'Streamlit'],
  },
  {
    id: 'rag',
    title: 'Intelligent PDF Question-Answering System (RAG)',
    date: 'January 2025',
    badge: 'AI · RAG',
    link: 'https://github.com/nikithamatta12/Rag_implementation',
    points: [
      'Developed a PDF question-answering system using Retrieval-Augmented Generation (RAG) to answer queries from documents.',
      'Extracted and chunked PDF text with PyPDF2, embedded it with nomic-embed-text, and indexed it in FAISS for semantic search.',
      'Passed the most relevant chunks to Llama 3 via Ollama and built a Streamlit interface for natural-language questions.',
    ],
    stack: ['Python', 'LangChain', 'Ollama (Llama 3)', 'nomic-embed-text', 'FAISS', 'PyPDF2', 'Streamlit'],
  },
]
