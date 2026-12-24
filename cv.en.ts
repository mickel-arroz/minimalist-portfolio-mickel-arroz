import type { CV } from './src/cv';
import { CertificateType, ProjectType } from './src/enums/cvTypes';

export const cv = {
  basics: {
    name: 'Mickel Arroz',
    label: 'Software Development Professional',
    subLabel: 'Nothing is impossible for the one who tries',
    subLabelAuthor: 'Alexander the Great',
    image: '/images/profile-2025.jpg',
    email: 'arrozmickel@gmail.com',
    phone: '584242382439',
    url: null,
    summary:
      'Nice to meet you! I am Mickel, or Mr.Rice, a lover of programming, technology and personal growth. A Software Engineer with professional experience in software and web application development, problem analysis, project management and AI-first workflows. Following the philosophy of never ceasing to learn and facing challenges stoically, pushing myself to grow and sharpen my skills. I aim to build solutions that make an impact and to connect with fellow professionals.',
    location: {
      city: 'Caracas',
      region: 'Venezuela',
    },
    profiles: [
      {
        network: 'GitHub',
        username: 'mickel-arroz',
        url: 'https://github.com/mickel-arroz',
      },
      {
        network: 'LinkedIn',
        username: 'mickel_arroz',
        url: 'https://linkedin.com/in/mickel-arroz',
      },
      {
        network: 'FreeCodeCamp',
        username: 'mickel_arroz',
        url: 'https://www.freecodecamp.org/espanol/mickel_arroz',
      },
    ],
  },
  work: [
    {
      name: 'Avila Tek',
      position: 'Semi Senior I Software Engineer',
      url: 'https://www.avilatek.com/',
      startDate: '06-16-2025',
      endDate: null,
      summary:
        'I work as a Software Engineer, an expert in AI workflows and in scaling software development with AI. I build tailor-made solutions for international clients, following design patterns and accessibility and UX best practices. I contributed to winning the Gold Award in the "Customer Experience" category at Fintech Americas 2026 alongside Mercantil Seguros. I also helped develop their Landing Pages for Venezuela and Panama and several "backoffice" applications for their internal processes.',
      details: `
<p><strong>Avila Tek</strong> is a software development company focused on custom, tailor-made solutions for enterprise clients. I joined the team as a <strong>Frontend Engineer Junior</strong> and in August 2026 I was promoted to <strong>Semi Senior I Software Engineer</strong>, in recognition of my achievements and knowledge. I focus on building high-performance web applications with a constant focus on responsive, accessible interfaces centered on <strong>User Experience (UX/UI)</strong>, along with modular and scalable code ready for future iterations that future teammates can easily maintain and understand. My main goal is to translate business requirements into functional, pleasant interfaces that efficiently meet each client's specific needs.</p>
<p>I actively work for international enterprise clients, such as <strong>Mercantil Seguros</strong>, operating in a high-demand environment that serves users in both <strong>Venezuela</strong> and <strong>Panama</strong>. My core responsibilities include developing and optimizing <strong>Customer Portals</strong> and the management <strong>Backoffice</strong> of the platform, collaborating as a team under agile methodologies and version control with Git.</p>
<div data-gallery="/images/work/fintech-americas-2026.png" data-alt="Gold Award Fintech Americas 2026 - Mercantil Seguros"></div>
<h4>Contributions and added value</h4>
<ul>
  <li><strong>International recognition:</strong> my contribution to the "Digital Insurance Distribution Platform" helped the project win the <strong>Gold Award</strong> in the "Customer Experience" category at the Fintech Americas 2026 Country Awards for Financial Innovators in the Americas, standing out among more than 350 nominations.</li>

  <li><strong>Delivered products:</strong> I took part in building the <strong>Landing Pages</strong> for Venezuela and Panama and several <strong>backoffice</strong> applications to manage the client's internal processes. Additionally, I took part in the rebranding of Venezolano de Crédito bank and its Cayman Branch, contributing to the development of the new landing pages.</li>
  <li><strong>Expert in AI workflows:</strong> I integrate AI across the whole development cycle, from shaping requirements and planning to coding, testing, reviewing and documenting. I work with <strong>coding agents</strong> guided by clear specs, project context and acceptance criteria.</li>
  <li><strong>Scaling with AI:</strong> I apply AI to scale development capacity: I automate repetitive tasks, split work into parts that can move forward in parallel and turn what works into reusable workflows. Always with human review, so that moving faster does not take away from product quality or security.</li>
  <li><strong>Code quality:</strong> my work rigorously follows design patterns and industry best practices, delivering clean, modular and scalable code that eases maintenance and the integration of new features.</li>
  <li><strong>User-centered focus:</strong> I blend technical skill with an accessibility-driven design perspective. By working on both the interface and the backend, I take care of the experience end to end: every screen should be clear, and what sits behind it should respond well.</li>
</ul>
`,
      highlights: ['Next.js', 'TypeScript', 'Tailwind', 'Design Patterns'],
    },
    {
      name: 'PwC Venezuela',
      position: 'Software Development - Associate',
      url: 'https://www.pwc.com/ve/es.html',
      startDate: '08-12-2024',
      endDate: '06-13-2025',
      summary:
        'I specialized in the development, maintenance and optimization of web applications, both for the company’s internal use and for clients, ensuring specific solutions to meet their needs. I also collaborated on technology process audits in the RAS (Risk Assurance Services) area for clients mainly focused on the banking and financial sector.',
      details: `
<p>At <strong>PwC Venezuela</strong>, a member firm of one of the world's largest professional services networks, I worked as an <strong>Associate</strong> in the <strong>Risk Assurance Services (RAS)</strong> area. I focused on auditing servers and information systems, ensuring system integrity and compliance with information-security best practices, specializing in clients from the financial and banking sector.</p>
<h4>Key achievements and added value</h4>
<ul>
  <li><strong>Security and compliance:</strong> I ran audits that ensured regulatory compliance and data integrity in complex banking environments, strengthening our clients' operational reliability before regulators.</li>
  <li><strong>Data management:</strong> I joined the data-handling team, focusing on cleaning, refining and analyzing company entries and accounts, delivering accurate and reliable calculations for the client's strategic decision-making.</li>
  <li><strong>Internal software development:</strong> I took on the role of Developer for PwC Venezuela's internal products, implementing new features and performing essential maintenance that optimized internal processes and the firm's operational efficiency.</li>
</ul>
<p>My added value lies in this dual capability: ensuring risk control and information security with knowledge of the financial sector, combined with strong data-analysis skills and the ability to build technology solutions that drive efficiency and innovation.</p>
`,
      highlights: [
        'Angular',
        'Express.js',
        'Bootstrap',
        'Alteryx Designer',
        'Assurance',
      ],
    },
  ],
  volunteer: [
    {
      organization: 'Fe y Alegría International Federation',
      position: 'Teacher',
      url: 'https://www.feyalegria.org/venezuela/',
      startDate: '11-10-2023',
      endDate: '07-01-2024',
      summary:
        'As part of my commitment to community development, I served as a Teacher, giving classes to secondary-school students. Focused on teaching basic web programming, programming logic and fundamental technology concepts.',
      details: `
<p><strong>Fe y Alegría</strong> is a Popular Education and Social Promotion movement present in Venezuela with more than 350 educational centers serving over 100,000 students across the country. As part of my commitment to Community Service, I serve as a teacher at several institutes associated with this organization located in Caracas, Venezuela, teaching high-school students. I specialize in teaching programming, software development and the fundamentals of technology.</p>
<div data-gallery="/images/work/fe-y-alegria.jpg" data-alt="Teaching programming classes at Fe y Alegría"></div>
<p>In the programming area, I focus on providing a solid understanding of the fundamental principles of programming, highlighting essential topics such as web page design and its building blocks. I cover key languages like HTML for markup, CSS for styling and JavaScript for programming, using interactive and dynamic methods that keep young people engaged and motivated.</p>
<p>In parallel, when teaching computer components, I give them a fundamental understanding of how a computer works internally. I explore the role of each component and how they relate to one another, so that students gain a basic notion of a computer's structure, including physical maintenance.</p>
<p>My teaching approach is centered not only on conveying information, but also on encouraging active participation and hands-on learning. I am committed to giving students not just theoretical knowledge, but also the practical skills essential for their academic and professional growth.</p>
`,
      highlights: ['HTML', 'CSS', 'JavaScript', 'Programming Logic'],
    },
  ],
  education: [
    {
      institution: 'Andrés Bello Catholic University',
      url: 'https://www.ucab.edu.ve/',
      area: 'Computer Engineering',
      studyType: 'University',
      startDate: null,
      endDate: '03-01-2027',
      details: `
<p><strong>Andrés Bello Catholic University (UCAB)</strong> is one of the most prestigious private universities in Venezuela. There I studied <strong>Computer Engineering</strong>, an education that gives me a solid foundation in software engineering and analytical problem-solving.</p>
<h4>What it is</h4>
<p>A comprehensive education that combines engineering foundations with a specialization in computing and software development.</p>
<h4>Key technical skills</h4>
<ul>
  <li><strong>Analytical foundations:</strong> command of <strong>Calculus</strong> and <strong>Statistics</strong>, along with logic and mathematics, essential for effective problem-solving.</li>
  <li><strong>Software development:</strong> programming, data structures and <strong>algorithms</strong>, with experience in <strong>OOP</strong> (Java/C++) and Front-End development (JavaScript, React, Next.js).</li>
  <li><strong>Systems:</strong> databases (<strong>SQL/NoSQL</strong>), networks, operating systems, <strong>cybersecurity</strong> and computer architecture.</li>
  <li><strong>Software engineering:</strong> <strong>design patterns</strong>, <strong>UML</strong> modeling and project management.</li>
</ul>
<h4>Professional value</h4>
<ul>
  <li>Active participation in team development projects, applying <strong>agile methodologies</strong> and UML modeling.</li>
  <li>Proven ability for deep problem analysis and effective response to adversity.</li>
  <li>My value lies in merging <strong>analytical rigor</strong> with technical skill, ensuring the delivery of <strong>scalable solutions</strong>.</li>
</ul>
`,
      courses: [],
    },
    {
      institution: 'University of Helsinki (Finland)',
      url: 'https://fullstackopen.com/en/',
      area: 'FullStackOpen (University Certification)',
      studyType: 'Diploma',
      startDate: null,
      endDate: '01-12-2026',
      details: `
<p>The <strong>FullStackOpen</strong> program by the <strong>University of Helsinki</strong> is a free, internationally recognized university certification in modern FullStack web development, backed by the prestigious institutions that support it. Focused on teaching the most relevant technologies in web development, with a job-oriented approach and agile methodologies.</p>
<div data-gallery="/images/education/fullstackopen.png" data-alt="FullStackOpen - University of Helsinki"></div>
<h4>What it is</h4>
<p>A fully hands-on journey through the JavaScript stack, along with other highly useful complementary technologies used in the professional field, building real applications in every module, applying professional industry best practices and gaining tools to handle a wide range of requirements.</p>
<h4>What it teaches</h4>
<ul>
  <li>Web fundamentals and an introduction to <strong>React</strong>: components, state and props.</li>
  <li>State management with <strong>Redux</strong> and React Query.</li>
  <li>REST APIs with <strong>Node.js</strong> and Express, with testing and authentication.</li>
  <li><strong>GraphQL</strong>, <strong>TypeScript</strong> and <strong>React Native</strong>.</li>
  <li><strong>CI/CD</strong>, Docker and relational databases.</li>
</ul>
`,
      courses: [
        {
          name: 'FullStackOpen Certificate',
          url: 'https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/525ba9e396dc76e8602e0022f34eb6e1',
        },
      ],
    },
  ],
  awards: [],
  certificates: [
    {
      name: 'Deep Dive into Modern Web Development',
      type: CertificateType.Primary,
      date: '01-12-2026',
      issuer: 'FullStackOpen',
      issuerUrl: 'https://fullstackopen.com/en/',
      url: 'https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/525ba9e396dc76e8602e0022f34eb6e1',
      summary:
        'Official academic program from the University of Helsinki, focused on modern Full Stack web development with a specialization in React, Node.js, testing methodologies and application deployment.',
      details: `
<p>The official <strong>University of Helsinki</strong> course (FullStackOpen) is a free, internationally recognized academic program made up of <strong>7 modules</strong> covering modern Full Stack development with hands-on projects at every stage. It is built on the JavaScript stack and puts special emphasis on quality, testing and professional best practices.</p>
<h4>What I covered</h4>
<ul>
  <li>Web fundamentals and an introduction to <strong>React</strong>: components, state and props.</li>
  <li>Communicating with servers and state management with <strong>Redux</strong> and React Query.</li>
  <li>REST APIs with <strong>Node.js</strong> and Express, including backend testing and token-based authentication.</li>
  <li>Testing in React, custom hooks and modern build tools.</li>
  <li><strong>GraphQL</strong>, <strong>TypeScript</strong> and mobile development with <strong>React Native</strong>.</li>
  <li><strong>CI/CD</strong>, containers with Docker and relational databases.</li>
</ul>
<h4>What I took away</h4>
<ul>
  <li>A complete view of how a product is built end to end, from front to back.</li>
  <li>Testing and continuous-deployment discipline applicable to real projects.</li>
</ul>
`,
      highlights: ['React', 'Redux', 'Node.js', 'MongoDB', 'Testing', 'CI/CD'],
    },
    {
      name: 'Productivity Course',
      type: CertificateType.Secondary,
      date: '03-16-2025',
      issuer: 'Platzi',
      issuerUrl: 'https://platzi.com/',
      url: 'https://platzi.com/p/mickel_arroz/curso/1998-productividad/diploma/detalle/',
      summary:
        'I mastered techniques to manage time, space and context, designing a life project based on positive habits. I structured priorities, clear goals and routines that drive my personal growth.',
      details: `
<p>A hands-on <strong>Platzi</strong> course on how to <strong>better organize time</strong> and energy day to day, with a method that applies to both professional and personal life.</p>
<h4>What I took away</h4>
<ul>
  <li>Building routines supported by <strong>habits that add up</strong> and dropping the ones that don't.</li>
  <li>Prioritizing tasks and setting clearer, measurable goals.</li>
  <li>Simple time- and context-management systems to stay focused.</li>
  <li>Designing a sustainable life project aligned with my goals.</li>
</ul>
`,
      highlights: ['Time Management', 'Personal Development'],
    },
    {
      name: 'Personal Finance Course',
      type: CertificateType.Secondary,
      date: '03-16-2025',
      issuer: 'Platzi',
      issuerUrl: 'https://platzi.com/',
      url: 'https://platzi.com/p/mickel_arroz/curso/2639-presupuesto-personal/diploma/detalle/',
      summary:
        'I gained tools to create effective budgets and manage my finances. I learned to set realistic goals and implement strategies for solid economic stability and to reach personal objectives.',
      details: `
<p>A <strong>Platzi</strong> course on how to better manage <strong>personal finances</strong> and make decisions more calmly and thoughtfully.</p>
<h4>What I took away</h4>
<ul>
  <li>Building realistic <strong>budgets</strong> that are sustainable over time.</li>
  <li>Setting achievable money goals and tracking them.</li>
  <li>Strategies to build economic stability and an emergency fund.</li>
</ul>
`,
      highlights: ['Investment Management', 'Personal Finance'],
    },
    {
      name: 'Project Management Foundations',
      type: CertificateType.Secondary,
      date: '02-24-2025',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/795c7a7cd7edeb05c380ff8f37a51db8b3059ca9377bb76acca8b7b0e421c84c',
      summary:
        'I developed skills in key project-management methodologies, including strategic planning, Gantt charts and leading multidisciplinary teams to deliver projects on time and on budget.',
      details: `
<p>The foundations for <strong>planning and running projects</strong> without losing control of scope, time and budget, focused on methodologies that apply to day-to-day software development.</p>
<h4>What I learned</h4>
<ul>
  <li>Planning and tracking with <strong>Gantt charts</strong> and milestones.</li>
  <li>Coordinating multidisciplinary teams with different profiles.</li>
  <li>Managing the scope, time and budget triangle.</li>
  <li>Communicating progress and managing risks with stakeholders.</li>
</ul>
<p>It helps me see the whole project, not just the coding part.</p>
`,
      highlights: [
        'Project Management',
        'Strategic Planning',
        'Team Leadership',
      ],
    },
    {
      name: 'Front-End Development Libraries',
      type: CertificateType.Primary,
      date: '02-09-2025',
      issuer: 'FreeCodeCamp',
      issuerUrl: 'https://www.freecodecamp.org/',
      url: 'https://www.freecodecamp.org/certification/mickel_arroz/front-end-development-libraries',
      summary:
        'Intensive +300h training with 5 hands-on projects. I mastered React/Redux, advanced SASS and Bootstrap for cross-device interfaces, proving my ability to solve complex problems in real environments through optimized solutions.',
      details: `
<p>An intensive <strong>+300-hour</strong> <strong>FreeCodeCamp</strong> program on the most widely used frontend libraries, certified through <strong>5 hands-on projects</strong> that are built and pass automated tests.</p>
<h4>What I covered</h4>
<ul>
  <li><strong>React</strong>: components, JSX, state and lifecycle.</li>
  <li><strong>Redux</strong> to manage state in an orderly, predictable way.</li>
  <li><strong>SASS</strong>, <strong>Bootstrap</strong> and jQuery to build the UI.</li>
</ul>
<h4>What I took away for work</h4>
<ul>
  <li>Building <strong>reusable components</strong> designed to scale.</li>
  <li>Understanding data flow in a React app well.</li>
  <li>Writing styles that are easy to maintain and adaptable.</li>
</ul>
`,
      highlights: ['React', 'Redux', 'Bootstrap', 'jQuery', 'Sass'],
    },

    {
      name: 'How and Why to Develop a Continuous Learning Mindset',
      type: CertificateType.Secondary,
      date: '01-08-2025',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/0502958d780f51ec045a3916c148ecff7233cffbf32cb30b883a0752aacc618b',
      summary:
        'I transformed my approach to learning by adopting participatory and reflective methods. I cultivated sustainable habits through active practice and knowledge-retention techniques, moving away from traditional assessments.',
      details: `
<p>A course on how to <strong>learn continuously</strong>, a key skill in technology, where tools and frameworks change constantly.</p>
<h4>What I took away</h4>
<ul>
  <li>Learning by practicing, not just memorizing.</li>
  <li>Concrete techniques to better retain what I study.</li>
  <li>Keeping the habit of continuous learning over time.</li>
</ul>
<p>That is why I adapt quickly to new tools and technologies.</p>
`,
      highlights: ['Lifelong Learning'],
    },
    {
      name: 'How to Set and Achieve Your Career Goals',
      type: CertificateType.Secondary,
      date: '12-29-2024',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/523f5e56ef17f912b9893ca5ed1a5cf56775e3e4ed1c63c941dc6022ee79e3ac',
      summary:
        'I learned practical strategies to define and reach ambitious career goals, using techniques such as accountability and public tracking, turning goals into sustainable habits for success.',
      details: `
<p>Practical strategies to <strong>set career goals</strong> and, above all, achieve them consistently.</p>
<h4>What I took away</h4>
<ul>
  <li>Tracking real progress with simple metrics.</li>
  <li>Turning big goals into <strong>day-to-day habits</strong>.</li>
  <li>Using accountability to stay focused over time.</li>
</ul>
`,
      highlights: ['Career Management'],
    },
    {
      name: 'Tips to Change or Build New Habits',
      type: CertificateType.Secondary,
      date: '12-23-2024',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/2c9795cce9885ca3d92aa71f09597e1cd798fcdee5c1b5c9b243ab7134f97644',
      summary:
        'I gained tools to design effective routines and remove negative habits. I understood how the subconscious influences my habits and learned to leverage it to achieve sustainable change.',
      details: `
<p>A course on how to <strong>build good habits</strong> and let go of the ones that get in the way, understanding the mechanics behind behavior.</p>
<h4>Ideas that stuck with me</h4>
<ul>
  <li>How the <strong>subconscious</strong> influences what we do every day.</li>
  <li>How to design the environment so the good habit is the easy path.</li>
  <li>Small changes that truly stick over time.</li>
</ul>
`,
      highlights: ['Personal Development'],
    },
    {
      name: 'JavaScript Algorithms and Data Structures',
      type: CertificateType.Primary,
      date: '07-17-2024',
      issuer: 'FreeCodeCamp',
      issuerUrl: 'https://www.freecodecamp.org/',
      url: 'https://www.freecodecamp.org/certification/mickel_arroz/javascript-algorithms-and-data-structures-v8',
      summary:
        'A +300h certificate proving mastery of JavaScript, including Object-Oriented and Functional Programming, local storage and API integration, as well as solving complex algorithms and efficient data structures.',
      details: `
<p>A <strong>+300-hour</strong> <strong>FreeCodeCamp</strong> certificate focused on the fundamentals of the JavaScript language and on problem solving through algorithms and data structures.</p>
<h4>What I covered</h4>
<ul>
  <li>Basic JavaScript, <strong>ES6</strong>, regular expressions and debugging.</li>
  <li>Data structures and <strong>algorithms</strong>, from basic to intermediate.</li>
  <li><strong>Object-oriented</strong> and functional programming.</li>
  <li>Handling local storage and API integration.</li>
</ul>
<h4>What I took away for work</h4>
<ul>
  <li>Solving problems with efficiency and complexity in mind.</li>
  <li>Writing clearer code with OOP and a functional style.</li>
  <li>Choosing the right data structure for each case.</li>
</ul>
`,
      highlights: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      name: 'Master CSS: Responsive, SASS, Flexbox, Grid and Bootstrap',
      type: CertificateType.Primary,
      date: '06-23-2024',
      issuer: 'Udemy',
      issuerUrl: 'https://www.udemy.com/',
      url: 'https://www.udemy.com/certificate/UC-17ede252-7945-4310-b2f3-dcd47d9b7a63',
      summary:
        'I mastered techniques to design modern, adaptable websites using CSS, SASS, Flexbox, Grid and Bootstrap, applying best practices for an exceptional user experience with highly interactive designs.',
      details: `
<p>A complete <strong>modern CSS</strong> course on Udemy for building well-crafted, adaptable and maintainable interfaces.</p>
<h4>What I covered</h4>
<ul>
  <li>Advanced CSS and <strong>SASS</strong>: variables, mixins and nesting.</li>
  <li><strong>Flexbox</strong> and <strong>CSS Grid</strong> for complex layouts.</li>
  <li><strong>Responsive</strong> design with a mobile-first approach.</li>
  <li>Bootstrap, transitions and animations to polish the UI.</li>
</ul>
`,
      highlights: ['HTML', 'CSS', 'Sass', 'Bootstrap'],
    },
    {
      name: 'Responsive Web Design',
      type: CertificateType.Primary,
      date: '04-27-2024',
      issuer: 'FreeCodeCamp',
      issuerUrl: 'https://www.freecodecamp.org/',
      url: 'https://www.freecodecamp.org/espanol/certification/mickel_arroz/responsive-web-design',
      summary:
        'A +300h certificate that accredits my skills in modern, accessible and adaptable web design, mastering current techniques and performance best practices along with web accessibility standards (WCAG).',
      details: `
<p>A <strong>+300-hour</strong> <strong>FreeCodeCamp</strong> certificate on building modern, accessible and adaptable sites for any device.</p>
<h4>What I covered</h4>
<ul>
  <li>Semantic HTML and modern CSS.</li>
  <li><strong>Flexbox</strong> and <strong>CSS Grid</strong> for layout.</li>
  <li>Accessibility (WCAG) and responsive design.</li>
</ul>
<h4>What I took away for work</h4>
<ul>
  <li>Building <strong>mobile-first</strong> for any device.</li>
  <li>Making <strong>accessible</strong> interfaces for more people.</li>
  <li>Caring about performance so the page loads fast.</li>
</ul>
`,
      highlights: ['HTML', 'CSS'],
    },
    {
      name: 'Adobe XD: Build Professional Prototypes from Scratch',
      type: CertificateType.Primary,
      date: '12-27-2019',
      issuer: 'Udemy',
      issuerUrl: 'https://www.udemy.com/',
      url: 'https://www.udemy.com/certificate/UC-TCVS7XGW/',
      summary:
        'Accredited in UX/UI design with Adobe XD, able to create dynamic, professional prototypes for website, mobile app and software interfaces, integrating intuitive user flows and team collaboration.',
      details: `
<p>An <strong>Adobe XD UX/UI design</strong> course to prototype ideas before coding them and validate design decisions early.</p>
<h4>What I covered</h4>
<ul>
  <li>Wireframes and <strong>interactive</strong> prototypes.</li>
  <li>Reusable components and the basics of a design system.</li>
  <li><strong>User flows</strong> and microinteractions.</li>
  <li>Design for web, mobile and software.</li>
</ul>
`,
      highlights: ['Adobe XD', 'UI Prototyping'],
    },
  ],
  publications: [],
  skills: [
    'TypeScript',
    'Tailwind',
    'Node.js',
    'React',
    'Next.js',
    'Angular',
    'Astro',
    'SQL',
    'MySQL',
    'PostgreSQL',
    'Python',
    'Git',
    'Express.js',
    'MongoDB',
    'Supabase',
    'Redis',
    'GraphQL',
    'Vitest',
    'Playwright',
    'GitHub Actions',
  ],
  languages: [
    { language: 'Spanish', fluency: 'Level C2 (Native)' },
    { language: 'English', fluency: 'Level A2' },
    { language: 'Portuguese', fluency: 'Level B1+' },
  ],
  interests: [],
  references: [],
  projects: [
    {
      name: 'Bolívar Convert',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/bolivar-convert',
      description:
        'Installable web app to convert the Venezuelan Bolívar exchange rates, bringing the official BCV rate and the parallel-market rate together in one place. It includes a currency converter, a bill splitter and a wallet for the control of your finances, with your data synced in the cloud.',
      details: `
<p>A complete personal project: an <strong>installable web app (PWA)</strong> to check and work with the <strong>Venezuelan Bolívar</strong> exchange rates in real time, solving a real day-to-day problem in Venezuela.</p>
<p>In Venezuela, knowing what something really costs means checking several rates and doing the math by hand. Here you have <strong>the official and parallel-market rates in one place</strong>, convert the amount instantly and decide with clear numbers. Out for dinner with friends? It also splits the bill, VAT and tip included, so everyone pays their share.</p>
<p>And it goes beyond converting: it lets you <strong>keep track of your money</strong> in Bs, USD and EUR, see where it goes and set some aside for your goals. You install it like any other app, you can check the last known rate even without internet and, once you sign in, your wallet is available on all your devices.</p>
<h4>What I built</h4>
<ul>
  <li><strong>Custom Python scraper</strong>: fetches the official <strong>BCV</strong> rate and computes the <strong>median of Binance P2P</strong> over the top 20 verified merchants, preventing outliers from distorting the real market price.</li>
  <li><strong>Converter and bill splitter</strong>: conversion between Bs, USD and EUR, and splitting the bill among several people including VAT and tip proportionally.</li>
  <li><strong>Personal wallet</strong>: managing accounts, income and expenses with categories, statistics and transfers with automatic conversion.</li>
  <li><strong>Financial planning</strong>: monthly budgets, savings plans with goals, shopping lists and AI-generated advice based on your history.</li>
  <li><strong>Authentication and cloud</strong> with <strong>Supabase</strong>, local-to-cloud data migration and rate-history caching in <strong>Redis</strong>.</li>
</ul>
<div data-gallery="/images/projects/bolivar-convert/1.png|/images/projects/bolivar-convert/2.png|/images/projects/bolivar-convert/3.png" data-alt="Bolívar Convert"></div>
`,
      highlights: ['Next.js', 'TypeScript', 'Python', 'Supabase', 'PWA'],
      url: 'https://bolivar-convert.vercel.app',
    },
    {
      name: 'RICE(0)',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/rice-zero',
      description:
        'Got a great idea but no clue where to start? Drop it here just as it comes: you organize it as a tree and AI hands it back as a clear plan, with tasks and criteria to know when it is done. From idea to plan, without the hassle.',
      details: `
<p>Plenty of good ideas end up forgotten in a phone note because going from <strong>I just thought of something</strong> to <strong>I know how to build it</strong> is hard. RICE(0) was born to lend a hand right there: an <strong>installable app (PWA)</strong> designed for the phone first, so you can write the idea down wherever it catches you.</p>
<p>It lets you <strong>go from a loose idea to a plan that can be built</strong>: what will be done, in what order and how to know it is finished. The AI does not just answer, it also asks about what you left up in the air, so you end up understanding your own idea better.</p>
<p>That <strong>opens the door to more people</strong>. Planning software well usually takes experience, and here a student or someone starting a business can begin with an organized plan instead of a blank page. Getting everything clear before writing code also helps save time and money, and your ideas remain yours: only you see your projects.</p>
<h4>What I built</h4>
<ul>
  <li><strong>Tree editor</strong>: two views of the same ideas, a text outline and an <strong>interactive canvas</strong> with automatic layout.</li>
  <li><strong>AI analysis</strong>: generates a spec and tickets with verifiable criteria, exportable as a Markdown prompt.</li>
  <li><strong>Versions and history</strong>: each project supports independent versions and keeps its previous analyses.</li>
  <li><strong>Swappable backend</strong>: a ports and adapters architecture that allows switching between <strong>Neon</strong> and <strong>Supabase</strong> without touching the application code.</li>
</ul>
<h4>Technical quality</h4>
<ul>
  <li>Per-user data isolation with <strong>RLS</strong> policies in PostgreSQL.</li>
  <li>Unit and contract tests with <strong>Vitest</strong>, and end-to-end tests with <strong>Playwright</strong>.</li>
  <li>Documented architecture decisions (ADR).</li>
</ul>
`,
      highlights: ['Next.js', 'TypeScript', 'PostgreSQL', 'AI', 'PWA'],
      url: 'https://rice-zero.vercel.app',
    },
    {
      name: 'To-Do Priority',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/to-do-priority',
      description:
        'For those days when you have a thousand things on your plate and no idea which one to tackle first. It helps you separate the urgent from the important, build up your habits and focus with Pomodoro, with daily AI advice based on what you are actually doing.',
      details: `
<p>We have all ended a day exhausted, feeling we made no progress on what matters. To-Do Priority is an <strong>installable app (PWA)</strong> that tackles that problem: instead of giving you another endless list, it helps you decide <strong>what comes first</strong> and what can wait.</p>
<p>By seeing your tasks sorted by priority, you <strong>take off the weight of keeping everything in your head</strong> and can focus on one thing at a time. It works whether you study, work or do both: tasks, habits and focus live in the same place.</p>
<p>It also helps you <strong>stay consistent without punishing yourself</strong>: days when a habit asked nothing of you do not break your streak. And every day you get a little push with advice that comes from your own tasks and habits, not from generic quotes.</p>
<h4>What I built</h4>
<ul>
  <li><strong>Eisenhower matrix</strong>: tasks sorted into four priority levels, with support for recurring tasks.</li>
  <li><strong>Habits with streaks</strong>: progress is calculated from the tasks linked to each habit.</li>
  <li><strong>AI advice</strong>: <strong>Gemini</strong> generates daily recommendations in Spanish and English; if it is unavailable, the app keeps working.</li>
  <li><strong>Pomodoro</strong>, light/dark mode and a bilingual interface.</li>
</ul>
<h4>Technical quality</h4>
<ul>
  <li>Authentication with <strong>Supabase</strong> and Google, with the session in httpOnly cookies.</li>
  <li>Protected custom API, with <strong>RLS</strong> as a second security layer.</li>
  <li>Tests with <strong>Vitest</strong> and <strong>Playwright</strong>.</li>
</ul>
`,
      highlights: ['Next.js', 'TypeScript', 'Supabase', 'AI', 'PWA'],
      url: 'https://rice-to-do-priority.vercel.app',
    },
    {
      name: 'Rice Tech News',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/rice-tech-news',
      description:
        'Catch up on technology over a cup of coffee. Every day it gathers the highlights from Hacker News, TechCrunch, The Verge and Ars Technica, and AI sums them up in Spanish and English, plain and clear, with their sources.',
      details: `
<p>Technology moves fast, and much of the news comes out first in English, scattered across many sites. Rice Tech News does the homework for you: it gathers everything, sums it up and leaves it ready <strong>in Spanish and English</strong>, with a cool cyberpunk terminal look. Best of all, <strong>it updates itself</strong>.</p>
<p>Instead of checking four sites, <strong>you read a single summary and get on with your day</strong>. If you missed something, the last 7 days are there, and you do not need an account: just come in and read.</p>
<p>Its greatest value is that it <strong>breaks the language barrier</strong>: people who are not yet fluent in English can also find out what is going on in the tech world. And since every story links to its original sources, you can check the information yourself instead of relying only on what the AI says.</p>
<h4>How it works</h4>
<ul>
  <li><strong>Continuous collection</strong>: a <strong>GitHub Actions</strong> process gathers news every hour and avoids duplicates.</li>
  <li><strong>AI summary</strong>: <strong>Gemini</strong> groups the news of the day into stories and summarizes them in both languages.</li>
  <li><strong>Fault tolerance</strong>: several daily attempts and fallback models if the AI is overloaded.</li>
  <li><strong>Lightweight site</strong>: a static <strong>Astro</strong> page with a <strong>React</strong> island and data in <strong>Redis</strong>.</li>
</ul>
`,
      highlights: ['Astro', 'React', 'TypeScript', 'Redis', 'AI'],
      url: 'https://rice-tech-news.vercel.app',
    },
    {
      name: 'Ecommerce BackEnd',
      type: ProjectType.Practice,
      github: 'https://github.com/mickel-arroz/avila-back-mickel_arroz',
      description:
        '(TECHNICAL TEST) Scalable REST API for a fictional e-commerce platform. It includes JWT authentication, product management, order processing, documentation with Swagger UI and unit tests with Jest.',
      details: `
<p><strong>(Technical test)</strong> A REST API for an e-commerce, designed with an architecture built to scale and last over time.</p>
<h4>What it has</h4>
<ul>
  <li>Authentication and authorization with <strong>JWT</strong>.</li>
  <li>Product management and <strong>order</strong> processing.</li>
  <li>Interactive documentation with <strong>Swagger UI</strong>.</li>
  <li>Unit tests with <strong>Jest</strong> to ensure quality.</li>
</ul>
<p>Here I put into practice TypeScript, MongoDB and REST API design best practices.</p>
`,
      highlights: ['Express.js', 'TypeScript', 'MongoDB', 'Jest'],
      url: null,
    },
    {
      name: 'Globetrotter',
      type: ProjectType.Practice,
      github: 'https://github.com/mickel-arroz/avila-front-mickel_arroz',
      description:
        '(TECHNICAL TEST) FrontEnd travel-booking application connected to a REST API. It offers a multistep form with validations, dynamic price calculation, support for multiple travelers and subtle animations.',
      details: `
<p><strong>(Technical test)</strong> A travel-booking frontend connected to a REST API, focused on making the experience feel fluid and clear.</p>
<h4>What it has</h4>
<ul>
  <li>A <strong>multistep</strong> form with validations at every step.</li>
  <li>Real-time price calculation based on the chosen options.</li>
  <li>Support for several travelers in a single booking.</li>
  <li>Subtle animations that guide the user.</li>
</ul>
<p>Built with Next.js, TypeScript and Tailwind, and deployed on Vercel.</p>
`,
      highlights: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
      url: 'https://avila-front-mickel-arroz.vercel.app/',
    },
    {
      name: 'Arcade Arkanoid',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/arkanoid-mickel_arroz',
      description:
        "(Desktop) Web project of the classic retro game Arkanoid. It features a retro design inspired by Arcade machines, with a gameplay experience that evokes the nostalgia of the 90's.",
      details: `
<p>A web version of the classic <strong>Arkanoid</strong>, with a retro look inspired by the Arcade machines of the 90's.</p>
<h4>Details</h4>
<ul>
  <li>The game is rendered with <strong>Canvas</strong>.</li>
  <li>Collision physics, levels and scoring in plain <strong>JavaScript</strong>.</li>
  <li>Careful attention to the retro style and game feel.</li>
</ul>
<p>A project that blends nostalgia, programming logic and fun.</p>
`,
      highlights: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
      url: 'https://mickel-arroz.github.io/arkanoid-mickel_arroz',
    },
    {
      name: 'SpaceX Launches',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/SpaceXPageAPI',
      description:
        'Web project of static, responsive pages that consumes an API with SpaceX information to show details of its rocket launches and all the related data.',
      details: `
<p>A static, responsive site that consumes the <strong>public SpaceX API</strong> with real information about its missions and launches.</p>
<h4>What it shows</h4>
<ul>
  <li>Details of the rocket <strong>launches</strong>.</li>
  <li>Data for each mission in a clear, organized way.</li>
  <li>Built with <strong>Astro</strong> and Tailwind for fast rendering.</li>
</ul>
<p>A good example of API consumption and efficient rendering.</p>
`,
      highlights: ['HTML', 'Tailwind', 'JavaScript', 'Astro'],
      url: 'https://space-x-mickel-arroz.vercel.app/',
    },
    {
      name: 'Shrek Flowers',
      type: ProjectType.Practice,
      github: 'https://github.com/mickel-arroz/yellow-flowers',
      description:
        'A simple, beautiful static web page created as a gesture for the Venezuelan custom of giving yellow flowers on September 21st, accompanied by the famous quote from the movie Shrek.',
      details: `
<p>A web page made as a gesture for the Venezuelan custom of <strong>giving yellow flowers on September 21st</strong>.</p>
<h4>About the project</h4>
<ul>
  <li>Simple, clean and pretty design.</li>
  <li>A nod to the famous <em>Shrek</em> quote.</li>
  <li>Deployed on GitHub Pages.</li>
</ul>
<p>I like that code can also serve these human gestures.</p>
`,
      highlights: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
      url: 'https://mickel-arroz.github.io/yellow-flowers',
    },
    {
      name: 'Portfolio Web',
      type: ProjectType.Primary,
      github:
        'https://github.com/mickel-arroz/minimalist-portfolio-mickel-arroz',
      description:
        'Web project of a minimalist, responsive portfolio in which, through a JSON file, you can fully customize the user data displayed and every section of the portfolio dynamically.',
      details: `
<p>A <strong>minimalist and customizable</strong> portfolio: exactly the site you are looking at right now.</p>
<div data-gallery="/images/projects/portfolio/1.png|/images/projects/portfolio/2.png" data-alt="Portfolio Web"></div>
<h4>What makes it special</h4>
<ul>
  <li>All the content comes from a single <strong>typed</strong> data file.</li>
  <li>Each section is configured without touching the interface.</li>
  <li>Light/dark theme support and a <strong>bilingual</strong> site (ES/EN).</li>
  <li>Built with <strong>Astro</strong>, caring about performance, SEO and accessibility.</li>
</ul>
<p>Designed to be easily reused by anyone.</p>
`,
      highlights: ['HTML', 'CSS', 'JavaScript', 'Astro'],
      url: '/',
    },
    {
      name: 'AttackerVictim',
      type: ProjectType.Practice,
      github:
        'https://github.com/mickel-arroz/DSW_GrupoG_AttackerVictim-DEPLOY-WEB/tree/develop',
      description:
        'University project of a distancing and protection control system between victim- and aggressor-type users. My contribution focused on the design and implementation of the administrator web module, as well as its integration with the corresponding API.',
      details: `
<p>A university project: a distancing and protection control system between <strong>victim</strong> and <strong>aggressor</strong> users, with a clear social purpose.</p>
<h4>What I did</h4>
<ul>
  <li>Designed and built the <strong>administrator web module</strong>.</li>
  <li>Integrated it with the system's <strong>API</strong>.</li>
  <li>Applied design patterns with Next.js and Tailwind.</li>
</ul>
<p>Technology with a social purpose, developed as a team.</p>
`,
      highlights: ['HTML', 'CSS', 'Tailwind', 'Next.js', 'Design Patterns'],
      url: null,
    },
  ],
  openGraph: {
    titleOG: 'Portfolio - Mickel Arroz',
    description:
      "A pleasure! I'm Mickel Arroz, a technology lover and Software Engineer. This is my professional portfolio. I hope you enjoy it. Don't be shy, reach out!",
    url: 'https://portfolio-mickel-arroz.vercel.app/',
    previewImage: '/images/pagePreview.png',
  },
} satisfies CV;

export const {
  basics,
  work,
  volunteer,
  education,
  awards,
  certificates,
  publications,
  skills,
  languages,
  interests,
  references,
  projects,
  openGraph,
} = cv;

export default cv;
