const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Project = require('../models/Project');

dotenv.config();

const projects = [
  {
    title: 'Simple E-commerce Store',
    description:
      'A full-stack e-commerce website with product browsing, shopping cart functionality, user registration and login, and order processing.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    category: 'Full Stack',
    image: '',
    githubUrl:
      'https://github.com/sathvikushettigar1805-ux/simple-e-commerce-store',
    liveUrl: '',
    featured: true,
    order: 1,
  },

  {
    title: 'Social Media Platform',
    description:
      'A full-stack social media platform where users can create posts, manage profiles, follow other users, and interact with content.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    category: 'Full Stack',
    image: '',
    githubUrl:
      'https://github.com/sathvikushettigar1805-ux/Social-Media-Platform.git',
    liveUrl: '',
    featured: true,
    order: 2,
  },

  {
    title: 'Weather Forecast App',
    description:
      'A responsive weather application that uses a weather API to display current weather conditions and forecast information for different locations.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'REST API',
    ],
    category: 'Frontend',
    image: '',
    githubUrl:
      'https://github.com/sathvikushettigar1805-ux/weather-forecast-web-app.git',
    liveUrl: '',
    featured: true,
    order: 3,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Project.deleteMany();
    console.log('Existing projects cleared.');

    await Project.insertMany(projects);
    console.log(`${projects.length} projects seeded successfully.`);

    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();