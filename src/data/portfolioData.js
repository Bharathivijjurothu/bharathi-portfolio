/**
 * PORTFOLIO CONTENT CONFIGURATION
 * -----------------------------------------------------------------------------
 * Update your personal details, links, profile photo, resume path, projects,
 * experience, and education in this single file.
 */

export const siteConfig = {
  wordmark: 'BHARATHI.',
  fullName: 'Bharathi Vijjurothu',
  role: 'MERN Stack Developer | Full Stack Developer',
  availability: 'Open to Opportunities',
  tagline: 'Crafting clean interfaces & scalable full-stack web experiences.',
  profileImage: '/images/profile-placeholder.svg',
  resumeUrl: '/resume/Bharathi-Vijjurothu-Resume.pdf',
  resumeFileName: 'Bharathi-Vijjurothu-Resume.pdf',

  // Contact details and profile URLs.
  contact: {
    email: 'bharathivijjurothu@gmail.com',
    emailIsPlaceholder: false,
    phone: '7386794429',
    phoneHref: 'tel:+917386794429',
    linkedinUrl: 'https://www.linkedin.com/in/bharathi-vijjurothu-b07710262',
    linkedinLabel: 'linkedin.com/in/bharathi-vijjurothu-b07710262',
    linkedinIsPlaceholder: false,
    githubUrl: 'https://github.com/Bharathivijjurothu',
    githubLabel: 'github.com/Bharathivijjurothu',
    githubIsPlaceholder: false,
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact', isAccent: true },
];

export const heroData = {
  greeting: "HELLO, I'M BHARATHI 👋",
  headlineLine1: 'Building Digital Experiences',
  headlineLine2: 'Through Code & Creativity.',
  description:
    'Computer Science graduate passionate about building modern, responsive and user-friendly web applications. I enjoy transforming ideas into functional digital experiences using modern web technologies.',
};

export const aboutData = {
  heading: 'A Little About Me',
  paragraphs: [
    "I'm a Computer Science graduate with a strong interest in full-stack web development. I enjoy building interactive applications, solving real-world problems and continuously improving my development skills.",
    "I have hands-on experience with React.js, JavaScript, Node.js, Express.js and MongoDB. Through internships and personal projects, I've gained practical experience in developing responsive interfaces, REST APIs and database-driven applications.",
    'I believe in continuous learning, writing maintainable code and creating meaningful digital experiences.',
  ],
  highlights: [
    {
      title: 'Computer Science Graduate',
      subtitle: 'Strong foundation in algorithms, systems, and software engineering.',
      iconKey: 'graduation',
    },
    {
      title: 'MERN Stack Developer',
      subtitle: 'Building end-to-end apps with MongoDB, Express, React & Node.',
      iconKey: 'layers',
    },
    {
      title: 'Continuous Learner',
      subtitle: 'Committed to clean code, modern patterns, and constant growth.',
      iconKey: 'sparkles',
    },
  ],
};

export const skillsData = {
  heading: 'Technologies I Work With',
  categories: [
    {
      category: 'Frontend',
      description: 'Crafting responsive, accessible, and interactive user interfaces.',
      items: [
        { name: 'HTML5', iconKey: 'html5' },
        { name: 'CSS3', iconKey: 'css3' },
        { name: 'Bootstrap', iconKey: 'bootstrap' },
        { name: 'JavaScript', iconKey: 'javascript' },
        { name: 'React.js', iconKey: 'react' },
      ],
    },
    {
      category: 'Backend',
      description: 'Designing structured server logic and reliable API endpoints.',
      items: [
        { name: 'Node.js', iconKey: 'nodejs' },
        { name: 'Express.js', iconKey: 'express' },
        { name: 'REST APIs', iconKey: 'api' },
      ],
    },
    {
      category: 'Database',
      description: 'Modeling and querying flexible document-oriented data.',
      items: [{ name: 'MongoDB', iconKey: 'mongodb' }],
    },
    {
      category: 'Tools',
      description: 'Streamlining version control, collaboration, and daily workflow.',
      items: [
        { name: 'Git', iconKey: 'git' },
        { name: 'GitHub', iconKey: 'github' },
        { name: 'VS Code', iconKey: 'vscode' },
      ],
    },
  ],
};

export const projectsData = {
  heading: "Things I've Built",
  subtitle: 'A selection of projects where I turned ideas into working applications.',
  items: [
    {
      id: 'zostay',
      number: '01',
      title: 'ZoStay',
      description:
        'A hostel booking platform that allows users to explore hostels, check available beds and make individual bed reservations.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux'],
      features: [
        'User authentication.',
        'Hostel browsing.',
        'Individual bed booking.',
        'Booking management.',
        'Admin dashboard.',
      ],
      thumbnail: '/images/project-zostay.svg',
      // Replace '#' with your real deployed URL and GitHub repository URL
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 'rideconnect',
      number: '02',
      title: 'RideConnect',
      description:
        'A carpooling platform designed to connect passengers and drivers for convenient shared journeys.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'User registration and authentication.',
        'Ride management.',
        'Driver and passenger workflows.',
        'Responsive interface.',
      ],
      thumbnail: '/images/project-rideconnect.svg',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 'hidden-andhra',
      number: '03',
      title: 'Hidden Andhra',
      description:
        'A tourism website showcasing interesting destinations and travel experiences across Andhra Pradesh.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      features: [
        'Destination discovery.',
        'Attractive travel layouts.',
        'Responsive design.',
      ],
      thumbnail: '/images/project-hidden-andhra.svg',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 'customer-behaviour-analysis',
      number: '04',
      title: 'Customer Behaviour Analysis',
      description:
        'A data analytics project that examines customer purchasing patterns, segmentation, and engagement trends to uncover actionable insights.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
      features: [
        'Data cleaning and preprocessing.',
        'Customer segmentation.',
        'Purchase pattern insights.',
        'Visual trend reporting.',
      ],
      thumbnail: '/images/project-customer-behaviour.svg',
      liveUrl: '#',
      githubUrl: '#',
    },
  ],
};

export const experienceData = {
  heading: 'Professional Experience',
  items: [
    {
      company: 'Vivtej Software Solutions',
      position: 'Web Development Intern',
      duration: '3 Months',
      description:
        'Completed a three-month web development internship, gaining practical exposure to web application development, frontend implementation and solving real-world development tasks.',
      highlights: [
        'Worked on web application development.',
        'Practiced frontend development.',
        'Improved coding and debugging skills.',
        'Gained practical development experience.',
      ],
    },
  ],
};

export const educationData = {
  heading: 'Education',
  degree: 'Bachelor of Technology – Computer Science and Engineering',
  // Replace with your actual college / university name and graduation year
  institution: '[Your College / University Name]',
  graduationYear: '[Graduation Year]',
  specialization: 'Artificial Intelligence and Machine Learning',
};

export const contactData = {
  heading: "Let's Build Something Together.",
  description:
    "I'm always interested in connecting with developers, exploring opportunities and working on meaningful projects.",
};

/**
 * AI & EMERGING TECHNOLOGIES
 * -----------------------------------------------------------------------------
 * Add, remove, or reorder categories and technologies below as you explore
 * and build with new AI tools.
 */
export const aiTechnologiesData = {
  eyebrow: 'Learning & Exploring',
  heading: 'AI & Emerging Technologies',
  subtitle:
    'Exploring the intersection of Full Stack Development and Artificial Intelligence.',
  note: 'Actively exploring these concepts and tools through hands-on experimentation and continuous learning.',
  categories: [
    {
      category: 'LLM & Generative AI',
      description:
        'Foundation models, structured prompting, and APIs for generative applications.',
      items: [
        { name: 'Large Language Models (LLMs)', iconKey: 'llm' },
        { name: 'Prompt Engineering', iconKey: 'prompt' },
        { name: 'Google Gemini', iconKey: 'gemini' },
        { name: 'OpenAI API', iconKey: 'openai' },
        { name: 'Hugging Face', iconKey: 'huggingface' },
        { name: 'Ollama', iconKey: 'ollama' },
      ],
    },
    {
      category: 'RAG & AI Application Development',
      description:
        'Grounding model responses with external context, embeddings, and retrieval pipelines.',
      items: [
        { name: 'Retrieval-Augmented Generation (RAG)', iconKey: 'rag' },
        { name: 'LangChain', iconKey: 'langchain' },
        { name: 'LlamaIndex', iconKey: 'llamaindex' },
        { name: 'Embeddings', iconKey: 'embeddings' },
        { name: 'Vector Databases', iconKey: 'vectordb' },
        { name: 'Semantic Search', iconKey: 'search' },
      ],
    },
    {
      category: 'AI Agents & Automation',
      description:
        'Orchestrating multi-step reasoning flows and automated tool-calling pipelines.',
      items: [
        { name: 'LangGraph', iconKey: 'langgraph' },
        { name: 'AI Agents', iconKey: 'agents' },
        { name: 'n8n', iconKey: 'n8n' },
        { name: 'Workflow Automation', iconKey: 'automation' },
      ],
    },
    {
      category: 'AI Infrastructure & Tools',
      description:
        'Backend runtimes, API frameworks, and vector stores supporting AI workflows.',
      items: [
        { name: 'Python', iconKey: 'python' },
        { name: 'FastAPI', iconKey: 'fastapi' },
        { name: 'ChromaDB', iconKey: 'chromadb' },
        { name: 'Pinecone', iconKey: 'pinecone' },
        { name: 'Qdrant', iconKey: 'qdrant' },
      ],
    },
  ],
};
