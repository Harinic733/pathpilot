import { StudentProfile, CareerMatch } from './types';

export const DEMO_STUDENT: StudentProfile = {
  education: 'Computer Science Undergraduate (3rd Year)',
  interests: ['Software Engineering', 'Applied Machine Learning', 'Distributed Systems'],
  skills: ['Python', 'JavaScript', 'React', 'REST APIs', 'Git', 'SQL Fundamentals'],
  workStyle: 'Autonomous with regular team code reviews and clear product goals',
};

export const FALLBACK_CAREERS: CareerMatch[] = [
  {
    id: 'fullstack-ai-engineer',
    title: 'Full-Stack AI Engineer',
    matchPercentage: 94,
    fitRationale:
      'Your background in Python and React gives you a solid foundation. Most teams need developers who can build both the server logic and clean interfaces for machine learning workflows.',
    summary:
      'Builds practical web applications that connect generative language models and retrieval systems to responsive user interfaces.',
    salaryRange: '$105,000 – $140,000 / yr',
    jobGrowth: 'Strong demand across product teams',
    keyStrengths: ['Python Basics', 'React Components', 'API Integration', 'Prototyping'],
    radarSkills: [
      { skill: 'Frontend & UI', current: 75, required: 90 },
      { skill: 'Python Services', current: 70, required: 85 },
      { skill: 'Model Orchestration', current: 35, required: 80 },
      { skill: 'Vector Search & RAG', current: 20, required: 75 },
      { skill: 'Cloud & Systems', current: 40, required: 70 },
      { skill: 'Deployment & Testing', current: 45, required: 65 },
    ],
    missingSkills: [
      {
        id: 'ms-1',
        name: 'Vector Databases & Embeddings',
        priority: 'High',
        category: 'Data & Search',
        reason:
          'Required for semantic document retrieval and ground-truth question answering.',
      },
      {
        id: 'ms-2',
        name: 'Structured Prompting & Tool Calling',
        priority: 'High',
        category: 'Applied AI',
        reason:
          'Standard technique for guiding models to output valid JSON and invoke external functions.',
      },
      {
        id: 'ms-3',
        name: 'Modern Next.js & Server Components',
        priority: 'Medium',
        category: 'Web Architecture',
        reason:
          'Essential for streaming model tokens to users without layout flicker.',
      },
      {
        id: 'ms-4',
        name: 'Containerization with Docker',
        priority: 'Medium',
        category: 'Development Workflow',
        reason:
          'Ensures your Python backend and Node services run consistently across machines.',
      },
      {
        id: 'ms-5',
        name: 'Evaluation & Tracing',
        priority: 'Low',
        category: 'Quality',
        reason:
          'Helps detect hallucinations and measure latency before shipping to real users.',
      },
    ],
    roadmap: [
      {
        phaseNumber: 1,
        phaseName: 'Phase 1: Full-Stack Foundations & APIs',
        weekRange: 'Weeks 1 – 4',
        focus: 'Strengthen component architecture, server rendering, and asynchronous Python backends.',
        miniProject: {
          title: 'Document Streaming Interface',
          description:
            'Build a clean web application that receives and renders streaming text tokens from an asynchronous Python service.',
          deliverable: 'A working local application with proper error handling and clean state.',
        },
        weeks: [
          {
            weekNumber: 1,
            title: 'Modern React & Component State',
            description: 'Master server components, suspense fallbacks, and layout composition.',
            tasks: [
              { id: 'w1-t1', text: 'Structure an application with clear routing and shared layouts.' },
              { id: 'w1-t2', text: 'Build loading placeholders to prevent layout shift during data fetches.' },
              { id: 'w1-t3', text: 'Validate incoming user inputs with schema checks.' },
            ],
            resources: [
              { title: 'Next.js App Router Documentation', url: 'https://nextjs.org/docs', type: 'Docs', platform: 'Vercel' },
              { title: 'React Documentation: Describing the UI', url: 'https://react.dev/learn', type: 'Docs', platform: 'React Team' },
            ],
          },
          {
            weekNumber: 2,
            title: 'Asynchronous Python with FastAPI',
            description: 'Write clean, typed HTTP endpoints that handle long-running requests.',
            tasks: [
              { id: 'w2-t1', text: 'Define typed request and response schemas using Pydantic.' },
              { id: 'w2-t2', text: 'Set up Server-Sent Events to stream chunks to the client.' },
              { id: 'w2-t3', text: 'Handle timeouts and connection resets gracefully.' },
            ],
            resources: [
              { title: 'FastAPI First Steps Tutorial', url: 'https://fastapi.tiangolo.com/tutorial/', type: 'Tutorial', platform: 'FastAPI' },
            ],
          },
          {
            weekNumber: 3,
            title: 'Relational Data Modeling',
            description: 'Design straightforward database schemas for sessions and history.',
            tasks: [
              { id: 'w3-t1', text: 'Set up a local PostgreSQL database with migration scripts.' },
              { id: 'w3-t2', text: 'Write queries to retrieve user message histories with pagination.' },
              { id: 'w3-t3', text: 'Add indexes to foreign keys and timestamps.' },
            ],
            resources: [
              { title: 'PostgreSQL Developer Guide', url: 'https://www.postgresqltutorial.com/', type: 'Docs', platform: 'PostgreSQL' },
            ],
          },
          {
            weekNumber: 4,
            title: 'Phase 1 Project Completion',
            description: 'Connect frontend to backend and document how to run the project locally.',
            tasks: [
              { id: 'w4-t1', text: 'Finish the Document Streaming Interface project.' },
              { id: 'w4-t2', text: 'Write test cases covering network interruptions.' },
              { id: 'w4-t3', text: 'Write a readable README with setup instructions.' },
            ],
            resources: [
              { title: 'Writing Clear Technical Documentation', url: 'https://diataxis.fr/', type: 'Docs', platform: 'Diátaxis' },
            ],
          },
        ],
      },
      {
        phaseNumber: 2,
        phaseName: 'Phase 2: Models, Embeddings & Retrieval',
        weekRange: 'Weeks 5 – 8',
        focus: 'Understand language model APIs, text embeddings, chunking tradeoffs, and vector search.',
        miniProject: {
          title: 'Course Materials Search Tool',
          description:
            'A tool that indexes syllabus and textbook chapters into vectors and answers questions with explicit source citations.',
          deliverable: 'A tested local search engine that cites exact document sections.',
        },
        weeks: [
          {
            weekNumber: 5,
            title: 'Working with Foundation Model APIs',
            description: 'Send structured prompts and parse guaranteed JSON outputs.',
            tasks: [
              { id: 'w5-t1', text: 'Call the Gemini API with structured output schema guarantees.' },
              { id: 'w5-t2', text: 'Test prompts with different temperature settings to gauge consistency.' },
              { id: 'w5-t3', text: 'Implement fallback logic for rate limits and network errors.' },
            ],
            resources: [
              { title: 'Gemini API Quickstart', url: 'https://ai.google.dev/gemini-api/docs/quickstart', type: 'Docs', platform: 'Google AI' },
            ],
          },
          {
            weekNumber: 6,
            title: 'Embeddings & Chunking Strategies',
            description: 'Split text into semantically sensible segments and generate embeddings.',
            tasks: [
              { id: 'w6-t1', text: 'Generate vector embeddings from raw text snippets.' },
              { id: 'w6-t2', text: 'Compare chunk size tradeoffs (200 words vs 800 words).' },
              { id: 'w6-t3', text: 'Index chunks in a local vector store like Chroma or pgvector.' },
            ],
            resources: [
              { title: 'Text Embeddings Primer', url: 'https://cloud.google.com/vertex-ai/docs/generative-ai/embeddings', type: 'Docs', platform: 'Google Cloud' },
            ],
          },
          {
            weekNumber: 7,
            title: 'Retrieval Pipelines & Context Injection',
            description: 'Combine keyword search with vector similarity to supply reliable context.',
            tasks: [
              { id: 'w7-t1', text: 'Query vector store with user question and rank top 3 matches.' },
              { id: 'w7-t2', text: 'Inject retrieved passages into model prompt with strict boundary instructions.' },
              { id: 'w7-t3', text: 'Render answer cards with direct quotes from source files.' },
            ],
            resources: [
              { title: 'Retrieval Augmented Generation Tutorial', url: 'https://python.langchain.com/docs/tutorials/rag/', type: 'Tutorial', platform: 'LangChain' },
            ],
          },
          {
            weekNumber: 8,
            title: 'Phase 2 Project Completion',
            description: 'Index at least three real documents and evaluate answer precision.',
            tasks: [
              { id: 'w8-t1', text: 'Deliver the Course Materials Search Tool.' },
              { id: 'w8-t2', text: 'Create a benchmark set of 15 questions to check retrieval accuracy.' },
              { id: 'w8-t3', text: 'Refine prompts to prevent answering when evidence is absent.' },
            ],
            resources: [
              { title: 'Evaluating Retrieval Systems', url: 'https://docs.ragas.io/', type: 'Docs', platform: 'Ragas' },
            ],
          },
        ],
      },
      {
        phaseNumber: 3,
        phaseName: 'Phase 3: Tool Execution, Deployment & Portfolio',
        weekRange: 'Weeks 9 – 12',
        focus: 'Give models the ability to execute code, deploy applications, and present clear code samples.',
        miniProject: {
          title: 'Student Research Assistant (Capstone)',
          description:
            'A complete application that searches notes, summarizes papers, and runs calculations via structured tool calls.',
          deliverable: 'A clean public repository with live demo video and technical notes.',
        },
        weeks: [
          {
            weekNumber: 9,
            title: 'Tool Calling & Execution Loops',
            description: 'Define functions that the model can request to execute when needed.',
            tasks: [
              { id: 'w9-t1', text: 'Declare tool schemas with typed arguments for calculator and web lookup.' },
              { id: 'w9-t2', text: 'Write the handler loop that executes tool calls and returns results.' },
              { id: 'w9-t3', text: 'Limit tool execution with timeouts and input sanitization.' },
            ],
            resources: [
              { title: 'Gemini Function Calling Guide', url: 'https://ai.google.dev/gemini-api/docs/function-calling', type: 'Docs', platform: 'Google AI' },
            ],
          },
          {
            weekNumber: 10,
            title: 'Containerization & Local Setup',
            description: 'Bundle your code with Docker so it runs anywhere without dependency friction.',
            tasks: [
              { id: 'w10-t1', text: 'Write a Dockerfile for the frontend and backend services.' },
              { id: 'w10-t2', text: 'Use Docker Compose to run the full stack with one command.' },
              { id: 'w10-t3', text: 'Verify container boots cleanly on a fresh environment.' },
            ],
            resources: [
              { title: 'Docker Guide for Web Developers', url: 'https://docs.docker.com/get-started/', type: 'Tutorial', platform: 'Docker Docs' },
            ],
          },
          {
            weekNumber: 11,
            title: 'Hosting & Production Checks',
            description: 'Deploy to a standard cloud provider and monitor performance.',
            tasks: [
              { id: 'w11-t1', text: 'Deploy frontend to Vercel and backend service to Cloud Run or Render.' },
              { id: 'w11-t2', text: 'Configure environment variables and custom domain.' },
              { id: 'w11-t3', text: 'Set up basic error logging to capture uncaught exceptions.' },
            ],
            resources: [
              { title: 'Deployment Checklist', url: 'https://web.dev/learn', type: 'Docs', platform: 'Web.dev' },
            ],
          },
          {
            weekNumber: 12,
            title: 'Portfolio Documentation & Review',
            description: 'Package your projects for code reviewers and interviewers.',
            tasks: [
              { id: 'w12-t1', text: 'Record a concise 3-minute video showing the application in action.' },
              { id: 'w12-t2', text: 'Write an architecture section in your README explaining key decisions.' },
              { id: 'w12-t3', text: 'Review code style and eliminate unused libraries.' },
            ],
            resources: [
              { title: 'Tech Interview Handbook', url: 'https://github.com/yangshun/tech-interview-handbook', type: 'Guide', platform: 'GitHub' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'data-ml-specialist',
    title: 'Machine Learning & Data Specialist',
    matchPercentage: 88,
    fitRationale:
      'Your Python coding and relational database experience are the right starting points. The main transition is learning feature pipelines, model evaluation, and deployment.',
    summary:
      'Builds data extraction pipelines, prepares datasets, and trains predictive models for operational decision making.',
    salaryRange: '$98,000 – $135,000 / yr',
    jobGrowth: 'Steady hiring in analytics and operations',
    keyStrengths: ['Python Scripting', 'Relational Schemas', 'Structured Thinking', 'Curiosity'],
    radarSkills: [
      { skill: 'Data Pipelines', current: 50, required: 85 },
      { skill: 'Applied Machine Learning', current: 40, required: 85 },
      { skill: 'Deep Learning Basics', current: 30, required: 75 },
      { skill: 'SQL & Warehousing', current: 65, required: 90 },
      { skill: 'Data Visualization', current: 70, required: 80 },
      { skill: 'Model Monitoring', current: 25, required: 75 },
    ],
    missingSkills: [
      {
        id: 'dms-1',
        name: 'Feature Engineering & Pipelines',
        priority: 'High',
        category: 'Data Science',
        reason: 'Essential for cleaning and transforming raw tables into reliable model training features.',
      },
      {
        id: 'dms-2',
        name: 'Model Evaluation Metrics',
        priority: 'High',
        category: 'Applied ML',
        reason: 'Crucial for measuring precision, recall, and false positive rates under class imbalance.',
      },
      {
        id: 'dms-3',
        name: 'High-Volume SQL Queries',
        priority: 'Medium',
        category: 'Data Systems',
        reason: 'Needed to aggregate data efficiently using window functions and partition logic.',
      },
      {
        id: 'dms-4',
        name: 'Model Tracking & Packaging',
        priority: 'Low',
        category: 'Tooling',
        reason: 'Ensures model versions, hyperparameters, and checkpoints are tracked systematically.',
      },
    ],
    roadmap: [
      {
        phaseNumber: 1,
        phaseName: 'Phase 1: Advanced SQL & Exploratory Analysis',
        weekRange: 'Weeks 1 – 4',
        focus: 'Window functions, reproducible data exploration, and statistical summaries.',
        miniProject: {
          title: 'Cohort Retention Analysis',
          description: 'Analyze an anonymized dataset to calculate retention curves and highlight key drop-off points.',
          deliverable: 'A clean Jupyter notebook and concise findings summary.',
        },
        weeks: [
          {
            weekNumber: 1,
            title: 'Window Functions in SQL',
            description: 'Write partition queries to calculate running totals and lagged metrics.',
            tasks: [
              { id: 'dm-w1-t1', text: 'Practice LEAD, LAG, and RANK on mock customer activity tables.' },
              { id: 'dm-w1-t2', text: 'Analyze query execution plans to identify bottlenecks.' },
            ],
            resources: [{ title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/', type: 'Tutorial', platform: 'Mode' }],
          },
          {
            weekNumber: 2,
            title: 'Data Manipulation with Polars and Pandas',
            description: 'Filter, aggregate, and reshape large tables quickly.',
            tasks: [
              { id: 'dm-w2-t1', text: 'Clean missing data using explicit imputation rules.' },
              { id: 'dm-w2-t2', text: 'Profile memory consumption on multi-megabyte CSV files.' },
            ],
            resources: [{ title: 'Polars User Guide', url: 'https://docs.pola.rs/user-guide/', type: 'Docs', platform: 'Polars' }],
          },
          {
            weekNumber: 3,
            title: 'Exploratory Statistics',
            description: 'Identify correlations and distribution skews before fitting any models.',
            tasks: [
              { id: 'dm-w3-t1', text: 'Plot distribution histograms and correlation matrices.' },
              { id: 'dm-w3-t2', text: 'Detect outlier records using interquartile ranges.' },
            ],
            resources: [{ title: 'Data Analysis Fundamentals', url: 'https://www.kaggle.com/learn', type: 'Course', platform: 'Kaggle' }],
          },
          {
            weekNumber: 4,
            title: 'Phase 1 Project Delivery',
            description: 'Synthesize insights from the Cohort Retention Analysis into a 1-page report.',
            tasks: [
              { id: 'dm-w4-t1', text: 'Complete the Cohort Retention Analysis project.' },
              { id: 'dm-w4-t2', text: 'Document key findings in plain language.' },
            ],
            resources: [{ title: 'Technical Writing Guide', url: 'https://developers.google.com/tech-writing', type: 'Docs', platform: 'Google' }],
          },
        ],
      },
      {
        phaseNumber: 2,
        phaseName: 'Phase 2: Supervised Learning & Pipelines',
        weekRange: 'Weeks 5 – 8',
        focus: 'Feature transformations, cross-validation, and gradient-boosted decision trees.',
        miniProject: {
          title: 'Pricing Estimation Service',
          description: 'Train an ensemble model on tabular data and serve predictions via a lightweight API.',
          deliverable: 'Trained model file with a documented prediction endpoint.',
        },
        weeks: [
          {
            weekNumber: 5,
            title: 'Pre-Processing Pipelines',
            description: 'Avoid data leakage by fitting transformers strictly on training splits.',
            tasks: [
              { id: 'dm-w5-t1', text: 'Build a Scikit-Learn pipeline with one-hot encoding and scaling.' },
              { id: 'dm-w5-t2', text: 'Verify no test set data leaks into training transforms.' },
            ],
            resources: [{ title: 'Scikit-Learn Pipeline Guide', url: 'https://scikit-learn.org/stable/', type: 'Docs', platform: 'Scikit-Learn' }],
          },
          {
            weekNumber: 6,
            title: 'Gradient Boosting Models',
            description: 'Train and tune LightGBM or XGBoost models on tabular datasets.',
            tasks: [
              { id: 'dm-w6-t1', text: 'Evaluate models using stratified cross-validation.' },
              { id: 'dm-w6-t2', text: 'Plot precision-recall curves for imbalanced targets.' },
            ],
            resources: [{ title: 'LightGBM Documentation', url: 'https://lightgbm.readthedocs.io/', type: 'Docs', platform: 'LightGBM' }],
          },
          {
            weekNumber: 7,
            title: 'Feature Importance & Explanations',
            description: 'Explain individual predictions using SHAP values.',
            tasks: [
              { id: 'dm-w7-t1', text: 'Generate summary plots showing the top driving features.' },
              { id: 'dm-w7-t2', text: 'Write explanations for single customer predictions.' },
            ],
            resources: [{ title: 'SHAP Guide', url: 'https://shap.readthedocs.io/', type: 'Docs', platform: 'SHAP' }],
          },
          {
            weekNumber: 8,
            title: 'Phase 2 Project Delivery',
            description: 'Package the model with a simple inference endpoint.',
            tasks: [
              { id: 'dm-w8-t1', text: 'Save model weights using ONNX or joblib.' },
              { id: 'dm-w8-t2', text: 'Write a basic test checking prediction outputs for edge-case inputs.' },
            ],
            resources: [{ title: 'FastAPI Serving Tutorial', url: 'https://fastapi.tiangolo.com/', type: 'Docs', platform: 'FastAPI' }],
          },
        ],
      },
      {
        phaseNumber: 3,
        phaseName: 'Phase 3: Deep Learning Basics & Capstone',
        weekRange: 'Weeks 9 – 12',
        focus: 'Neural networks, PyTorch tensors, experiment logs, and your capstone dataset.',
        miniProject: {
          title: 'Text Classification & Triage System (Capstone)',
          description: 'Fine-tune a lightweight transformer model on customer feedback and track experiments systematically.',
          deliverable: 'Reproducible repository with training notebook and evaluation report.',
        },
        weeks: [
          {
            weekNumber: 9,
            title: 'PyTorch Tensors & Training Loops',
            description: 'Understand forward passes, loss calculations, and backpropagation.',
            tasks: [
              { id: 'dm-w9-t1', text: 'Write a standard training loop in PyTorch from scratch.' },
              { id: 'dm-w9-t2', text: 'Implement learning rate scheduling and early stopping.' },
            ],
            resources: [{ title: 'PyTorch 60-Minute Blitz', url: 'https://pytorch.org/tutorials/', type: 'Tutorial', platform: 'PyTorch' }],
          },
          {
            weekNumber: 10,
            title: 'Transfer Learning with Pre-Trained Models',
            description: 'Adapt existing language models for text classification.',
            tasks: [
              { id: 'dm-w10-t1', text: 'Load a lightweight transformer model from Hugging Face.' },
              { id: 'dm-w10-t2', text: 'Fine-tune weights on a labeled classification dataset.' },
            ],
            resources: [{ title: 'Hugging Face Course', url: 'https://huggingface.co/learn/nlp-course', type: 'Course', platform: 'Hugging Face' }],
          },
          {
            weekNumber: 11,
            title: 'Experiment Tracking & Metrics',
            description: 'Log loss curves and compare model checkpoints.',
            tasks: [
              { id: 'dm-w11-t1', text: 'Track runs with MLflow to compare hyperparameter choices.' },
              { id: 'dm-w11-t2', text: 'Record latency differences across batch sizes.' },
            ],
            resources: [{ title: 'MLflow Quickstart', url: 'https://mlflow.org/docs/latest/', type: 'Docs', platform: 'MLflow' }],
          },
          {
            weekNumber: 12,
            title: 'Capstone Review & Technical Presentation',
            description: 'Finalize your capstone repository and document evaluation methodology.',
            tasks: [
              { id: 'dm-w12-t1', text: 'Finalize the Text Classification & Triage System repository.' },
              { id: 'dm-w12-t2', text: 'Write a 2-page project review summarizing design decisions.' },
            ],
            resources: [{ title: 'Machine Learning Systems Design', url: 'https://github.com/chiphuyen/machine-learning-systems-design', type: 'Guide', platform: 'GitHub' }],
          },
        ],
      },
    ],
  },
  {
    id: 'cloud-infrastructure-specialist',
    title: 'Cloud Infrastructure Specialist',
    matchPercentage: 82,
    fitRationale:
      'If you enjoy understanding how systems connect, run reliably, and scale without manual intervention, cloud infrastructure and DevOps are high-impact paths.',
    summary:
      'Automates deployment pipelines, configures server networks, and maintains system uptime across cloud providers.',
    salaryRange: '$95,000 – $135,000 / yr',
    jobGrowth: 'Consistent industry need for reliable automation',
    keyStrengths: ['Scripting Comfort', 'Command Line Habits', 'Systematic Debugging', 'Process Focus'],
    radarSkills: [
      { skill: 'Linux & Shell', current: 55, required: 90 },
      { skill: 'Containers (Docker)', current: 40, required: 90 },
      { skill: 'Orchestration (K8s)', current: 15, required: 80 },
      { skill: 'Infrastructure as Code', current: 20, required: 85 },
      { skill: 'CI/CD Pipelines', current: 45, required: 85 },
      { skill: 'Cloud Networks', current: 30, required: 80 },
    ],
    missingSkills: [
      {
        id: 'cms-1',
        name: 'Infrastructure as Code (Terraform)',
        priority: 'High',
        category: 'Infrastructure',
        reason: 'Standard tool for defining reproducible cloud networks and servers via version-controlled code.',
      },
      {
        id: 'cms-2',
        name: 'Container Orchestration',
        priority: 'High',
        category: 'Systems',
        reason: 'Essential for running multi-container applications with automatic restarts and rollouts.',
      },
      {
        id: 'cms-3',
        name: 'Network Debugging & DNS',
        priority: 'Medium',
        category: 'Networking',
        reason: 'Required for troubleshooting connection errors, SSL certificates, and routing policies.',
      },
      {
        id: 'cms-4',
        name: 'System Monitoring & Alerts',
        priority: 'Low',
        category: 'Observability',
        reason: 'Helps track server CPU, memory consumption, and notify the team before outages occur.',
      },
    ],
    roadmap: [
      {
        phaseNumber: 1,
        phaseName: 'Phase 1: Linux Administration & Containers',
        weekRange: 'Weeks 1 – 4',
        focus: 'Command line fluency, file permissions, shell automation, and building lean container images.',
        miniProject: {
          title: 'Automated Local Service Environment',
          description: 'A multi-container Docker Compose setup with a reverse proxy, web service, and database.',
          deliverable: 'A clean repository that starts the full stack with a single command.',
        },
        weeks: [
          {
            weekNumber: 1,
            title: 'Linux Systems & Shell Scripting',
            description: 'Work comfortably in terminal environments and write reliable shell scripts.',
            tasks: [
              { id: 'cm-w1-t1', text: 'Write a bash script with error traps and argument handling.' },
              { id: 'cm-w1-t2', text: 'Configure a systemd service with automatic restart rules.' },
            ],
            resources: [{ title: 'Linux Journey', url: 'https://linuxjourney.com/', type: 'Tutorial', platform: 'LinuxJourney' }],
          },
          {
            weekNumber: 2,
            title: 'Web Protocols & Networking',
            description: 'Understand TCP ports, DNS lookups, and TLS certificate validation.',
            tasks: [
              { id: 'cm-w2-t1', text: 'Debug HTTP requests using curl with verbose header inspection.' },
              { id: 'cm-w2-t2', text: 'Configure a local Nginx reverse proxy.' },
            ],
            resources: [{ title: 'Cloudflare Learning Center', url: 'https://www.cloudflare.com/learning/', type: 'Docs', platform: 'Cloudflare' }],
          },
          {
            weekNumber: 3,
            title: 'Docker Image Optimization',
            description: 'Build small, secure multi-stage container images.',
            tasks: [
              { id: 'cm-w3-t1', text: 'Write a multi-stage Dockerfile to minimize image size.' },
              { id: 'cm-w3-t2', text: 'Run containers as non-root users for improved security.' },
            ],
            resources: [{ title: 'Docker Best Practices', url: 'https://docs.docker.com/develop/develop-images/dockerfile_best-practices/', type: 'Docs', platform: 'Docker' }],
          },
          {
            weekNumber: 4,
            title: 'Phase 1 Project Delivery',
            description: 'Verify your multi-container environment starts and passes health checks.',
            tasks: [
              { id: 'cm-w4-t1', text: 'Complete the Automated Local Service Environment project.' },
              { id: 'cm-w4-t2', text: 'Document network routes and configuration options.' },
            ],
            resources: [{ title: 'Docker Compose Guide', url: 'https://docs.docker.com/compose/', type: 'Docs', platform: 'Docker' }],
          },
        ],
      },
      {
        phaseNumber: 2,
        phaseName: 'Phase 2: Infrastructure as Code & Automation',
        weekRange: 'Weeks 5 – 8',
        focus: 'Declarative infrastructure with Terraform and automated CI/CD pipelines.',
        miniProject: {
          title: 'Reproducible Cloud Network Module',
          description: 'A modular Terraform setup that provisions a secure virtual private cloud and database.',
          deliverable: 'Clean Terraform code with parameter files for different environments.',
        },
        weeks: [
          {
            weekNumber: 5,
            title: 'Terraform Declarations & State',
            description: 'Define cloud servers and state locks declaratively.',
            tasks: [
              { id: 'cm-w5-t1', text: 'Write Terraform configurations to create storage buckets and roles.' },
              { id: 'cm-w5-t2', text: 'Set up remote state storage with concurrency locks.' },
            ],
            resources: [{ title: 'HashiCorp Terraform Tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials', type: 'Interactive', platform: 'HashiCorp' }],
          },
          {
            weekNumber: 6,
            title: 'Modular Infrastructure Design',
            description: 'Extract reusable modules to prevent duplicated infrastructure code.',
            tasks: [
              { id: 'cm-w6-t1', text: 'Create an isolated network module with configurable CIDR blocks.' },
              { id: 'cm-w6-t2', text: 'Set up development and staging workspaces.' },
            ],
            resources: [{ title: 'Terraform Best Practices', url: 'https://www.terraform-best-practices.com/', type: 'Docs', platform: 'Community' }],
          },
          {
            weekNumber: 7,
            title: 'CI/CD Pipelines with GitHub Actions',
            description: 'Automate linting, tests, and preview plans on pull requests.',
            tasks: [
              { id: 'cm-w7-t1', text: 'Write a workflow to run tests automatically on code push.' },
              { id: 'cm-w7-t2', text: 'Configure automated pull request previews for infrastructure changes.' },
            ],
            resources: [{ title: 'GitHub Actions Documentation', url: 'https://docs.github.com/en/actions', type: 'Docs', platform: 'GitHub' }],
          },
          {
            weekNumber: 8,
            title: 'Phase 2 Project Delivery',
            description: 'Run security checks against your Terraform code.',
            tasks: [
              { id: 'cm-w8-t1', text: 'Run security scans to identify misconfigured permissions.' },
              { id: 'cm-w8-t2', text: 'Publish a clean architecture diagram of the provisioned network.' },
            ],
            resources: [{ title: 'Checkov Security Scanner', url: 'https://www.checkov.io/', type: 'Docs', platform: 'Checkov' }],
          },
        ],
      },
      {
        phaseNumber: 3,
        phaseName: 'Phase 3: Orchestration, Monitoring & Capstone',
        weekRange: 'Weeks 9 – 12',
        focus: 'Deploying workloads to Kubernetes and configuring operational dashboards.',
        miniProject: {
          title: 'Resilient Microservice Deployment (Capstone)',
          description: 'A cluster setup that runs a containerized service with automated rollouts, health probes, and dashboard metrics.',
          deliverable: 'A documented Git repository ready for technical interview discussion.',
        },
        weeks: [
          {
            weekNumber: 9,
            title: 'Kubernetes Pods, Deployments & Services',
            description: 'Learn the core declarative objects for container orchestration.',
            tasks: [
              { id: 'cm-w9-t1', text: 'Write a Deployment manifest with liveness and readiness probes.' },
              { id: 'cm-w9-t2', text: 'Expose services using ClusterIP and Ingress routing rules.' },
            ],
            resources: [{ title: 'Kubernetes Basics', url: 'https://kubernetes.io/docs/tutorials/', type: 'Docs', platform: 'Kubernetes' }],
          },
          {
            weekNumber: 10,
            title: 'Config Management & Secrets',
            description: 'Manage environment configuration outside of container images.',
            tasks: [
              { id: 'cm-w10-t1', text: 'Store non-sensitive environment variables in ConfigMaps.' },
              { id: 'cm-w10-t2', text: 'Manage database credentials safely without plaintext in Git.' },
            ],
            resources: [{ title: 'Kubernetes Secrets Guide', url: 'https://kubernetes.io/docs/concepts/configuration/secret/', type: 'Docs', platform: 'Kubernetes' }],
          },
          {
            weekNumber: 11,
            title: 'Metrics & System Dashboards',
            description: 'Track request counts, error rates, and resource consumption.',
            tasks: [
              { id: 'cm-w11-t1', text: 'Collect container CPU and memory metrics.' },
              { id: 'cm-w11-t2', text: 'Set up an alert rule when memory exceeds 80% threshold.' },
            ],
            resources: [{ title: 'Prometheus Introduction', url: 'https://prometheus.io/docs/introduction/overview/', type: 'Docs', platform: 'Prometheus' }],
          },
          {
            weekNumber: 12,
            title: 'Capstone Review & Portfolio Packaging',
            description: 'Document system recovery steps and write a clear technical retrospective.',
            tasks: [
              { id: 'cm-w12-t1', text: 'Test that application recovers automatically when a pod is deleted.' },
              { id: 'cm-w12-t2', text: 'Publish repository documentation detailing system architecture.' },
            ],
            resources: [{ title: 'DevOps Roadmap', url: 'https://roadmap.sh/devops', type: 'Guide', platform: 'Roadmap.sh' }],
          },
        ],
      },
    ],
  },
];
