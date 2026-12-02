export const PROJECTS = [
  {
    id: 'ai-agriculture-system',
    title: 'AI-Powered Agriculture System',
    category: 'AI / ML · Full-Stack',
    filterTags: ['AI / ML', 'Full-Stack'],
    year: '2025',
    summary:
      'An integrated precision-farming intelligence suite offering plant disease detection, crop recommendation, yield prediction, and disease risk forecasting.',
    problem:
      'Small and mid-scale farmers often lack timely access to agronomic diagnostics, leading to preventable crop loss from late disease detection and suboptimal crop selection.',
    solution:
      'Built a React frontend paired with a high-performance FastAPI backend serving trained ML and deep-learning inference models for real-time leaf analysis, soil-based crop recommendations, and predictive yield analytics.',
    features: [
      'Automated leaf disease detection using computer vision models',
      'Data-driven crop recommendation based on NPK, pH, and climate inputs',
      'Historical & seasonal yield prediction dashboard',
      'Proactive disease risk assessment with actionable preventive steps',
    ],
    techStack: ['React', 'Python', 'FastAPI', 'TensorFlow', 'Machine Learning', 'Tailwind CSS'],
    metrics: [
      { label: 'Modules', value: '4 AI Models' },
      { label: 'API Layer', value: 'FastAPI Async' },
    ],
    githubUrl: 'https://github.com/SivalankaBala',
    liveUrl: '',
    accentHue: '#B9F36B',
  },
  {
    id: 'agroconnect',
    title: 'AgroConnect',
    category: 'MERN Stack · Marketplace',
    filterTags: ['Full-Stack'],
    year: '2025',
    summary:
      'A direct farmer-to-buyer digital marketplace eliminating middlemen and enabling transparent pricing, fresh produce discovery, and streamlined order workflows.',
    problem:
      'Traditional agricultural supply chains involve multiple intermediaries that shrink farmer margins while inflating prices for end consumers and institutional buyers.',
    solution:
      'Engineered a full-stack MERN marketplace integrated with Firebase authentication and real-time updates so farmers can list harvests directly and buyers can browse, verify, and place orders seamlessly.',
    features: [
      'Role-based onboarding for farmers and buyers via Firebase Auth',
      'Live crop inventory listing, filtering, and transparent unit pricing',
      'Order tracking and direct producer-to-customer communication flow',
      'Responsive dashboard built for mobile accessibility in rural regions',
    ],
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Firebase'],
    metrics: [
      { label: 'Architecture', value: 'MERN + Firebase' },
      { label: 'User Roles', value: 'Farmer & Buyer' },
    ],
    githubUrl: 'https://github.com/SivalankaBala',
    liveUrl: '',
    accentHue: '#7EF9C2',
  },
  {
    id: 'neural-analytics-sandbox',
    title: 'Predictive Risk & Analytics Lab',
    category: 'Data Science · Hackathon',
    filterTags: ['AI / ML', 'Hackathon'],
    year: '2024',
    summary:
      'Modular experimentation toolkit and interactive dashboard for evaluating ML classification pipelines, confusion matrices, and live API inference latency.',
    problem:
      'Comparing model behavior across preprocessing strategies and threshold tunings during rapid hackathon sprints slows down team iteration.',
    solution:
      'Created a clean React visualization layer connected to Python evaluation scripts that surface feature importance, precision-recall trade-offs, and live endpoint test benches.',
    features: [
      'Interactive feature-importance and metric comparison cards',
      'REST endpoint testing console for rapid JSON payload verification',
      'Lightweight modular structure ready to plug into future ML prototypes',
    ],
    techStack: ['Python', 'Scikit-learn', 'React', 'Postman', 'Vite'],
    metrics: [
      { label: 'Focus', value: 'Rapid Prototyping' },
      { label: 'Pipeline', value: 'End-to-End ML' },
    ],
    githubUrl: 'https://github.com/SivalankaBala',
    liveUrl: '',
    accentHue: '#9EEB54',
  },
];
