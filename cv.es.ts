import type { CV } from './src/cv';
import { CertificateType, ProjectType } from './src/enums/cvTypes';

export const cv = {
  basics: {
    name: 'Mickel Arroz',
    label: 'Profesional del Desarrollo de Software',
    subLabel: 'No hay nada imposible para quien lo intenta',
    subLabelAuthor: 'Alejandro Magno',
    image: '/images/profile-2025.jpg',
    email: 'arrozmickel@gmail.com',
    phone: '584242382439',
    url: null,
    summary:
      '¡Un placer! Soy Mickel, o Mr.Rice, un amante de la programación, la tecnología y del crecimiento personal. Ingeniero de Software, con experiencia laboral en creación de software y aplicaciones web, análisis de problemas, gestión de proyectos y uso de flujos de IA First. Siguiendo la filosofía de nunca parar de aprender y afrontar los desafíos de forma estoica, impulsándome a crecer y mejorar mis habilidades. Busco crear soluciones que generen impacto y conectar con profesionales.',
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
        'Trabajo como Ingeniero de Software, experto en flujos de trabajo con IA y en escalar el desarrollo de software usando IA. Creo soluciones personalizadas para clientes internacionales, siguiendo patrones de diseño y buenas prácticas de accesibilidad y UX. Destaca mi participación en la obtención del Premio de Oro en la categoría "Experiencia del Cliente" de los Fintech Americas 2026 junto a Mercantil Seguros. También formé parte del desarrollo de sus Landing Pages para Venezuela y Panamá y de diversas aplicaciones "backoffice" para gestionar sus procesos internos.',
      details: `
<p><strong>Avila Tek</strong> es una empresa de desarrollo de software enfocada en soluciones a la medida para clientes empresariales. Comencé en el equipo como <strong>Frontend Engineer Junior</strong> y en agosto de 2026 me ascendieron a <strong>Semi Senior I Software Engineer</strong>, en reconocimiento a mis logros y conocimientos. Me enfoco en construir aplicaciones web de alto rendimiento con un enfoque constante en interfaces responsivas, accesibles y centradas en la <strong>Experiencia del Usuario (UX/UI)</strong>, además de código modular y escalable, preparado para futuras iteraciones y fácil de entender y mantener para quienes se sumen al equipo. Mi objetivo principal es traducir los requisitos del negocio en interfaces funcionales y agradables que satisfacen eficientemente las necesidades específicas de cada cliente.</p>
<p>Trabajo activamente para clientes empresariales internacionales, como <strong>Mercantil Seguros</strong>, donde opero en un entorno de alta demanda que abarca usuarios tanto en <strong>Venezuela</strong> como en <strong>Panamá</strong>. Mis responsabilidades principales incluyen el desarrollo y optimización de <strong>Portales de Clientes</strong> y de <strong>Backoffice</strong> de gestión de la plataforma, colaborando en equipo bajo metodologías ágiles y control de versiones con Git.</p>
<div data-gallery="/images/work/fintech-americas-2026.png" data-alt="Premio de Oro Fintech Americas 2026 - Mercantil Seguros"></div>
<h4>Aportes y valor agregado</h4>
<ul>
  <li><strong>Reconocimiento internacional:</strong> mi contribución al desarrollo de la "Plataforma de Comercialización Digital de Seguros" ayudó a que el proyecto obtuviera el <strong>Premio de Oro</strong> en la categoría "Experiencia del Cliente" en los Premios País a los Innovadores Financieros en las Américas 2026 de <strong>Fintech Americas</strong>, destacando entre más de 350 nominaciones.</li>

  <li><strong>Productos entregados:</strong> participé en la construcción de las <strong>Landing Pages</strong> de Venezuela y Panamá y de múltiples aplicaciones de <strong>backoffice</strong> para la gestión de procesos internos del cliente. Adicionalmente, participé en el rebranding del banco Venezolano de Crédito y su rama Cayman Branch, contribuyendo al desarrollo de las nuevas landing pages.</li>
  <li><strong>Experto en flujos de trabajo con IA:</strong> integro la IA en todo el ciclo de desarrollo, desde aterrizar los requisitos y planificar hasta programar, probar, revisar y documentar. Trabajo con <strong>agentes de código</strong> guiados por especificaciones claras, contexto del proyecto y criterios de aceptación.</li>
  <li><strong>Escalamiento usando IA:</strong> aplico la IA para escalar la capacidad de desarrollo: automatizo tareas repetitivas, divido el trabajo en partes que pueden avanzar en paralelo y convierto lo que funciona en flujos reutilizables. Siempre con revisión humana, para que ir más rápido no le reste calidad ni seguridad al producto.</li>
  <li><strong>Calidad del código:</strong> mi desarrollo sigue rigurosamente patrones de diseño y buenas prácticas de la industria, entregando código limpio, modular y escalable que facilita el mantenimiento y la integración de nuevas funcionalidades.</li>
  <li><strong>Enfoque en el usuario:</strong> combino la destreza técnica con una perspectiva de diseño centrada en la accesibilidad. Al trabajar tanto en la interfaz como en el backend, cuido la experiencia de punta a punta: que cada pantalla sea clara y que lo que hay detrás responda bien.</li>
</ul>
`,
      highlights: ['Next.js', 'TypeScript', 'Tailwind', 'Patrones de Diseño'],
    },
    {
      name: 'PwC Venezuela',
      position: 'Software Development - Associate',
      url: 'https://www.pwc.com/ve/es.html',
      startDate: '08-12-2024',
      endDate: '06-13-2025',
      summary:
        'Me especialicé en el desarrollo, mantenimiento y optimización de aplicaciones web, tanto para uso interno de la empresa como para clientes, asegurando soluciones específicas para cumplir con las necesidades. Además, colaboré en auditorías de procesos tecnológicos en el área de RAS (Risk Assurance Services) para clientes principalmente enfocados en el area bancaria y financiera.',
      details: `
<p>En <strong>PwC Venezuela</strong>, firma miembro de una de las mayores redes de servicios profesionales del mundo, me desempeñé como <strong>Asistente</strong> en el área de <strong>Risk Assurance Services (RAS)</strong>. Me enfoqué en la auditoría de servidores y sistemas informáticos, asegurando la integridad del sistema y el cumplimiento de las mejores prácticas y recomendaciones de seguridad de la información, con especialización en clientes del sector financiero y bancario.</p>
<h4>Logros clave y valor agregado</h4>
<ul>
  <li><strong>Seguridad y cumplimiento:</strong> ejecuté auditorías que garantizaron el cumplimiento normativo y la integridad de los datos en entornos bancarios complejos, fortaleciendo la confiabilidad operativa de nuestros clientes ante los entes reguladores.</li>
  <li><strong>Gestión de datos:</strong> me integré al equipo de manejo y gestión de datos, con foco en la limpieza, depuración y análisis de asientos y cuentas de empresas, entregando cálculos y análisis precisos y fiables para la toma de decisiones estratégicas del cliente.</li>
  <li><strong>Desarrollo de software interno:</strong> asumí el rol de Desarrollador para productos internos de PwC Venezuela, implementando nuevas funcionalidades y realizando mantenimiento esencial que optimizó procesos internos y la eficiencia operativa de la firma.</li>
</ul>
<p>Mi valor agregado reside en esta doble capacidad: garantizar el control de riesgos y la seguridad de la información con conocimiento del sector financiero, complementado con sólidas habilidades analíticas de datos y la capacidad de desarrollar soluciones tecnológicas que impulsan la eficiencia y la innovación.</p>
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
      organization: 'Federación Internacional de Fe y Alegría',
      position: 'Docente',
      url: 'https://www.feyalegria.org/venezuela/',
      startDate: '11-10-2023',
      endDate: '07-01-2024',
      summary:
        'Como parte de mi compromiso con el desarrollo de la comunidad, desempeñé el rol de Docente, impartiendo clases a estudiantes de Educación Secundaria. Con enfoque en enseñar sobre programación web básica, lógica de programación y conceptos básicos de tecnología.',
      details: `
<p><strong>Fe y Alegría</strong> es un movimiento de Educación Popular y Promoción Social presente en Venezuela con más de 350 centros educativos que atienden a más de 100.000 estudiantes en todo el país. Como parte de mi compromiso con el Servicio Comunitario, desempeño el rol de docente en distintos institutos asociados a esta organización ubicados en Caracas, Venezuela, impartiendo clases a estudiantes del liceo/bachillerato. Me especializo en enseñar sobre programación, desarrollo de software y conceptos básicos de la tecnología.</p>
<div data-gallery="/images/work/fe-y-alegria.jpg" data-alt="Impartiendo clases de programación en Fe y Alegría"></div>
<p>En el ámbito de la programación, me enfoco en proporcionar conocimientos sólidos sobre los principios fundamentales de la programación, destacando temas esenciales como el diseño de páginas web y sus elementos constituyentes. Abordo lenguajes clave como HTML para el marcado, CSS para estilos y JavaScript para la programación, utilizando métodos interactivos y dinámicos que mantienen el interés y entusiasmo de los jóvenes.</p>
<p>Paralelamente, en la enseñanza de los componentes de la computadora, les proporciono una comprensión fundamental del funcionamiento interno de una computadora. Exploro la función de cada componente y la relación entre ellos, con el objetivo de que los estudiantes adquieran una noción básica sobre la estructura de una computadora, incluyendo el mantenimiento físico.</p>
<p>Mi enfoque educativo se centra no solo en transmitir información, sino también en fomentar la participación activa y el aprendizaje práctico. Estoy comprometido a proporcionar a los estudiantes no solo conocimientos teóricos, sino también habilidades prácticas esenciales para su desarrollo académico y profesional.</p>
`,
      highlights: ['HTML', 'CSS', 'JavaScript', 'Lógica de Programación'],
    },
  ],
  education: [
    {
      institution: 'Universidad Católica Andrés Bello',
      url: 'https://www.ucab.edu.ve/',
      area: 'Ingeniería en Informática',
      studyType: 'Universidad',
      startDate: null,
      endDate: '03-01-2027',
      details: `
<p>La <strong>Universidad Católica Andrés Bello (UCAB)</strong> es una de las universidades privadas más prestigiosas de Venezuela. Allí me formé en <strong>Ingeniería en Informática</strong>, carrera que me proporciona una base sólida en ingeniería de software y en la resolución analítica de problemas.</p>
<h4>En qué consiste</h4>
<p>Una formación integral que combina fundamentos de ingeniería con especialización en computación y desarrollo de software.</p>
<h4>Habilidades técnicas clave</h4>
<ul>
  <li><strong>Fundamentos analíticos:</strong> dominio de <strong>Cálculo</strong> y <strong>Estadística</strong>, junto a lógica y matemáticas, esenciales para la resolución eficaz de problemas.</li>
  <li><strong>Desarrollo de software:</strong> programación, estructuras de datos y <strong>algoritmos</strong>, con experiencia en <strong>POO</strong> (Java/C++) y desarrollo Front-End (JavaScript, React, Next.js).</li>
  <li><strong>Sistemas:</strong> bases de datos (<strong>SQL/NoSQL</strong>), redes, sistemas operativos, <strong>ciberseguridad</strong> y arquitectura de computadores.</li>
  <li><strong>Ingeniería de software:</strong> <strong>patrones de diseño</strong>, modelado con <strong>UML</strong> y gestión de proyectos.</li>
</ul>
<h4>Valor profesional</h4>
<ul>
  <li>Participación activa en proyectos de desarrollo en equipo, aplicando <strong>metodologías ágiles</strong> y modelado UML.</li>
  <li>Capacidad probada para el análisis profundo de problemas y la respuesta efectiva ante adversidades.</li>
  <li>Mi valor reside en fusionar el <strong>rigor analítico</strong> con la destreza técnica, asegurando la entrega de <strong>soluciones escalables</strong>.</li>
</ul>
`,
      courses: [],
    },
    {
      institution: 'Universidad de Helsinki (Finlandia)',
      url: 'https://fullstackopen.com/en/',
      area: 'FullStackOpen (Certificación Universitaria)',
      studyType: 'Diplomado',
      startDate: null,
      endDate: '01-12-2026',
      details: `
<p>El programa <strong>FullStackOpen</strong> de la <strong>Universidad de Helsinki</strong> es una certificación universitaria en desarrollo web FullStack moderno, gratuita y reconocida internacionalmente, debido a las prestigiosas instituciones que lo respaldan. Enfocada en la enseñanza de las tecnologías más relevantes en el área de desarrollo web, con un enfoque laboral y metodologias agiles.</p>
<div data-gallery="/images/education/fullstackopen.png" data-alt="FullStackOpen - Universidad de Helsinki"></div>
<h4>En qué consiste</h4>
<p>Un recorrido totalmente práctico por el stack de JavaScript, y otras tecnologias complementarias y usadas en el area profesional de gran utilidad, construyendo aplicaciones reales en cada módulo y aplicando buenas prácticas profesionales de la industria y obteniendo herramientas para desembolberme en distintos requerimientos.</p>
<h4>Lo que enseña</h4>
<ul>
  <li>Fundamentos de la web e introducción a <strong>React</strong>: componentes, estado y props.</li>
  <li>Manejo de estado con <strong>Redux</strong> y React Query.</li>
  <li>APIs REST con <strong>Node.js</strong> y Express, con testing y autenticación.</li>
  <li><strong>GraphQL</strong>, <strong>TypeScript</strong> y <strong>React Native</strong>.</li>
  <li><strong>CI/CD</strong>, Docker y bases de datos relacionales.</li>
</ul>
`,
      courses: [
        {
          name: 'Certificado de FullStackOpen',
          url: 'https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/525ba9e396dc76e8602e0022f34eb6e1',
        },
      ],
    },
  ],
  awards: [],
  certificates: [
    {
      name: 'Inmersión Profunda en el Desarrollo Web Moderno',
      type: CertificateType.Primary,
      date: '01-12-2026',
      issuer: 'FullStackOpen',
      issuerUrl: 'https://fullstackopen.com/en/',
      url: 'https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/525ba9e396dc76e8602e0022f34eb6e1',
      summary:
        'Programa académico oficial de la Universidad de Helsinki, centrado en el desarrollo web Full Stack moderno con especialización en React, Node.js, metodologías de testing y despliegue de aplicaciones.',
      details: `
<p>El curso oficial de la <strong>Universidad de Helsinki</strong> (FullStackOpen) es un programa académico gratuito y reconocido internacionalmente, compuesto por <strong>7 módulos</strong> que recorren el desarrollo Full Stack moderno con proyectos prácticos en cada etapa. Está construido sobre el stack de JavaScript y hace especial énfasis en la calidad, el testing y las buenas prácticas profesionales.</p>
<h4>Lo que vi</h4>
<ul>
  <li>Fundamentos de la web e introducción a <strong>React</strong>: componentes, estado y props.</li>
  <li>Comunicación con servidores y manejo de estado con <strong>Redux</strong> y React Query.</li>
  <li>APIs REST con <strong>Node.js</strong> y Express, incluyendo testing de backend y autenticación con tokens.</li>
  <li>Testing en React, custom hooks y herramientas de build modernas.</li>
  <li><strong>GraphQL</strong>, <strong>TypeScript</strong> y desarrollo móvil con <strong>React Native</strong>.</li>
  <li><strong>CI/CD</strong>, contenedores con Docker y bases de datos relacionales.</li>
</ul>
<h4>Lo que me llevé</h4>
<ul>
  <li>Una visión completa de cómo se arma un producto de punta a punta, del front al back.</li>
  <li>Disciplina de testing y despliegue continuo aplicable a proyectos reales.</li>
</ul>
`,
      highlights: ['React', 'Redux', 'Node.js', 'MongoDB', 'Testing', 'CI/CD'],
    },
    {
      name: 'Curso de Productividad',
      type: CertificateType.Secondary,
      date: '03-16-2025',
      issuer: 'Platzi',
      issuerUrl: 'https://platzi.com/',
      url: 'https://platzi.com/p/mickel_arroz/curso/1998-productividad/diploma/detalle/',
      summary:
        'Dominé técnicas para gestionar tiempo, espacio y contexto, diseñando un proyecto de vida basado en hábitos positivos. Estructuré prioridades, metas claras y rutinas que impulsan mi crecimiento personal.',
      details: `
<p>Un curso práctico de <strong>Platzi</strong> sobre cómo <strong>organizar mejor el tiempo</strong> y la energía en el día a día, con un método aplicable tanto a la vida profesional como personal.</p>
<h4>Lo que me llevé</h4>
<ul>
  <li>Armar rutinas apoyadas en <strong>hábitos que suman</strong> y eliminar los que restan.</li>
  <li>Priorizar tareas y plantear metas más claras y medibles.</li>
  <li>Sistemas simples de gestión de tiempo y contexto para mantener el foco.</li>
  <li>Diseñar un proyecto de vida sostenible alineado a mis objetivos.</li>
</ul>
`,
      highlights: ['Gestión del Tiempo', 'Desarrollo Personal'],
    },
    {
      name: 'Curso de Finanzas Personales',
      type: CertificateType.Secondary,
      date: '03-16-2025',
      issuer: 'Platzi',
      issuerUrl: 'https://platzi.com/',
      url: 'https://platzi.com/p/mickel_arroz/curso/2639-presupuesto-personal/diploma/detalle/',
      summary:
        'Adquirí herramientas para crear presupuestos efectivos y gestionar mis finanzas. Aprendí a fijar metas realistas e implementar estrategias para una estabilidad económica sólida y alcanzar objetivos personales.',
      details: `
<p>Un curso de <strong>Platzi</strong> para manejar mejor las <strong>finanzas personales</strong> y tomar decisiones con más calma y criterio.</p>
<h4>Lo que me llevé</h4>
<ul>
  <li>Armar <strong>presupuestos</strong> realistas y sostenibles en el tiempo.</li>
  <li>Plantear metas de dinero alcanzables y hacerles seguimiento.</li>
  <li>Estrategias para construir estabilidad económica y un fondo de emergencia.</li>
</ul>
`,
      highlights: ['Gestión de Inversiones', 'Economía Personal'],
    },
    {
      name: 'Fundamentos de la Gestión de Proyectos',
      type: CertificateType.Secondary,
      date: '02-24-2025',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/795c7a7cd7edeb05c380ff8f37a51db8b3059ca9377bb76acca8b7b0e421c84c',
      summary:
        'Desarrollé habilidades en metodologías clave de gestión de proyectos, incluyendo planificación estratégica, diagramas de Gantt y liderazgo de equipos multidisciplinarios para entregar proyectos dentro de plazos y presupuestos.',
      details: `
<p>Los fundamentos para <strong>planificar y llevar proyectos</strong> sin perder el control del alcance, los tiempos y el presupuesto, con foco en metodologías aplicables al día a día del desarrollo de software.</p>
<h4>Lo que aprendí</h4>
<ul>
  <li>Planificar y hacer seguimiento con <strong>diagramas de Gantt</strong> e hitos.</li>
  <li>Coordinar equipos multidisciplinarios con perfiles distintos.</li>
  <li>Manejar el triángulo de alcance, tiempo y presupuesto.</li>
  <li>Comunicar el avance y gestionar riesgos con los interesados.</li>
</ul>
<p>Me ayuda a ver el proyecto completo, no solo la parte de código.</p>
`,
      highlights: [
        'Gestión de Proyectos',
        'Planificación Estratégica',
        'Liderazgo de Equipos',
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
        'Formación intensiva de +300h con 5 proyectos prácticos. Dominé React/Redux, SASS avanzado y Bootstrap para interfaces cross-device, demostrando habilidad para resolver problemas complejos en entornos reales mediante soluciones optimizadas.',
      details: `
<p>Un programa intensivo de <strong>+300 horas</strong> de <strong>FreeCodeCamp</strong> sobre las librerías más usadas del frontend, acreditado mediante <strong>5 proyectos prácticos</strong> que se construyen y superan pruebas automatizadas.</p>
<h4>Lo que vi</h4>
<ul>
  <li><strong>React</strong>: componentes, JSX, estado y ciclo de vida.</li>
  <li><strong>Redux</strong> para manejar el estado de forma ordenada y predecible.</li>
  <li><strong>SASS</strong>, <strong>Bootstrap</strong> y jQuery para construir la UI.</li>
</ul>
<h4>Lo que me llevé para el trabajo</h4>
<ul>
  <li>Armar <strong>componentes reutilizables</strong> pensando en escalar.</li>
  <li>Entender bien el flujo de datos en una app React.</li>
  <li>Escribir estilos fáciles de mantener y adaptables.</li>
</ul>
`,
      highlights: ['React', 'Redux', 'Bootstrap', 'jQuery', 'Sass'],
    },

    {
      name: 'Cómo y Por Qué Desarrollar una Mentalidad de Aprendizaje Continuo',
      type: CertificateType.Secondary,
      date: '01-08-2025',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/0502958d780f51ec045a3916c148ecff7233cffbf32cb30b883a0752aacc618b',
      summary:
        'Transformé mi enfoque de aprendizaje al adoptar métodos participativos y reflexivos. Cultivé hábitos sostenibles mediante práctica activa y técnicas para retener conocimientos, alejándome de evaluaciones tradicionales.',
      details: `
<p>Un curso sobre cómo <strong>aprender de forma continua</strong>, una habilidad clave en tecnología, donde las herramientas y los frameworks cambian constantemente.</p>
<h4>Lo que me llevé</h4>
<ul>
  <li>Aprender practicando, no solo memorizando.</li>
  <li>Técnicas concretas para retener mejor lo que estudio.</li>
  <li>Mantener el hábito de seguir aprendiendo en el tiempo.</li>
</ul>
<p>Por eso me adapto rápido a herramientas y tecnologías nuevas.</p>
`,
      highlights: ['Aprendizaje Permanente'],
    },
    {
      name: 'Cómo Establecer y Cumplir tus Objetivos Profesionales',
      type: CertificateType.Secondary,
      date: '12-29-2024',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/523f5e56ef17f912b9893ca5ed1a5cf56775e3e4ed1c63c941dc6022ee79e3ac',
      summary:
        'Aprendí estrategias prácticas para definir y alcanzar objetivos profesionales ambiciosos, usando técnicas como rendición de cuentas y seguimiento público, transformando metas en hábitos sostenibles para el éxito.',
      details: `
<p>Estrategias prácticas para <strong>ponerme metas profesionales</strong> y, sobre todo, cumplirlas de forma consistente.</p>
<h4>Lo que me llevé</h4>
<ul>
  <li>Hacer seguimiento real al progreso con métricas simples.</li>
  <li>Convertir metas grandes en <strong>hábitos del día a día</strong>.</li>
  <li>Usar la rendición de cuentas para mantener el foco en el tiempo.</li>
</ul>
`,
      highlights: ['Gestión de Carrera Profesional'],
    },
    {
      name: 'Trucos para Cambiar o Crear Nuevos Hábitos',
      type: CertificateType.Secondary,
      date: '12-23-2024',
      issuer: 'LinkedIn',
      issuerUrl: 'https://www.linkedin.com/learning/',
      url: 'https://www.linkedin.com/learning/certificates/2c9795cce9885ca3d92aa71f09597e1cd798fcdee5c1b5c9b243ab7134f97644',
      summary:
        'Adquirí herramientas para diseñar rutinas efectivas y eliminar hábitos negativos. Comprendí cómo el subconsciente influye en mis hábitos y aprendí a aprovecharlo para lograr cambios sostenibles.',
      details: `
<p>Un curso sobre cómo <strong>crear buenos hábitos</strong> y soltar los que estorban, entendiendo la mecánica detrás de la conducta.</p>
<h4>Ideas que me quedaron</h4>
<ul>
  <li>Cómo el <strong>subconsciente</strong> influye en lo que hacemos a diario.</li>
  <li>Cómo diseñar el entorno para que el buen hábito sea el camino fácil.</li>
  <li>Cambios pequeños que de verdad se sostienen en el tiempo.</li>
</ul>
`,
      highlights: ['Desarrollo Personal'],
    },
    {
      name: 'JavaScript Algorithms and Data Structures',
      type: CertificateType.Primary,
      date: '07-17-2024',
      issuer: 'FreeCodeCamp',
      issuerUrl: 'https://www.freecodecamp.org/',
      url: 'https://www.freecodecamp.org/certification/mickel_arroz/javascript-algorithms-and-data-structures-v8',
      summary:
        'Certificado de +300h que demuestra dominio en JavaScript, incluyendo Programación Orientada a Objetos, Funcional, almacenamiento local e integración con APIs, además de resolver algoritmos complejos y estructuras de datos eficientes.',
      details: `
<p>Certificado de <strong>+300 horas</strong> de <strong>FreeCodeCamp</strong> centrado en las bases del lenguaje JavaScript y en la resolución de problemas mediante algoritmos y estructuras de datos.</p>
<h4>Lo que vi</h4>
<ul>
  <li>JavaScript básico, <strong>ES6</strong>, expresiones regulares y debugging.</li>
  <li>Estructuras de datos y <strong>algoritmos</strong>, de básicos a intermedios.</li>
  <li>Programación <strong>orientada a objetos</strong> y programación funcional.</li>
  <li>Manejo de almacenamiento local e integración con APIs.</li>
</ul>
<h4>Lo que me llevé para el trabajo</h4>
<ul>
  <li>Resolver problemas pensando en la eficiencia y la complejidad.</li>
  <li>Escribir código más claro con OOP y estilo funcional.</li>
  <li>Elegir la estructura de datos correcta según el caso.</li>
</ul>
`,
      highlights: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      name: 'Master CSS: Responsive, SASS, Flexbox, Grid y Bootstrap',
      type: CertificateType.Primary,
      date: '06-23-2024',
      issuer: 'Udemy',
      issuerUrl: 'https://www.udemy.com/',
      url: 'https://www.udemy.com/certificate/UC-17ede252-7945-4310-b2f3-dcd47d9b7a63',
      summary:
        'Dominé técnicas para diseñar sitios web modernos y adaptables usando CSS, SASS, Flexbox, Grid y Bootstrap, aplicando buenas prácticas para una experiencia de usuario excepcional con diseños altamente interactivos.',
      details: `
<p>Un curso completo de <strong>CSS moderno</strong> en Udemy para armar interfaces bien hechas, adaptables y mantenibles.</p>
<h4>Lo que vi</h4>
<ul>
  <li>CSS avanzado y <strong>SASS</strong>: variables, mixins y anidamiento.</li>
  <li><strong>Flexbox</strong> y <strong>CSS Grid</strong> para maquetar layouts complejos.</li>
  <li>Diseño <strong>responsive</strong> con enfoque mobile-first.</li>
  <li>Bootstrap, transiciones y animaciones para pulir la UI.</li>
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
        'Certificado de +300h que acredita mis habilidades en diseño web moderno, accesible y adaptable, dominando técnicas actuales y mejores prácticas de rendimiento junto con estándares de accesibilidad web (WCAG).',
      details: `
<p>Certificado de <strong>+300 horas</strong> de <strong>FreeCodeCamp</strong> sobre cómo armar sitios modernos, accesibles y adaptables a cualquier dispositivo.</p>
<h4>Lo que vi</h4>
<ul>
  <li>HTML semántico y CSS moderno.</li>
  <li><strong>Flexbox</strong> y <strong>CSS Grid</strong> para maquetar.</li>
  <li>Accesibilidad (WCAG) y diseño responsivo.</li>
</ul>
<h4>Lo que me llevé para el trabajo</h4>
<ul>
  <li>Maquetar <strong>mobile-first</strong> para cualquier dispositivo.</li>
  <li>Hacer interfaces <strong>accesibles</strong> para más gente.</li>
  <li>Cuidar el rendimiento para que la página cargue rápido.</li>
</ul>
`,
      highlights: ['HTML', 'CSS'],
    },
    {
      name: 'Adobe XD: Crear Prototipos Profesionales desde 0',
      type: CertificateType.Primary,
      date: '12-27-2019',
      issuer: 'Udemy',
      issuerUrl: 'https://www.udemy.com/',
      url: 'https://www.udemy.com/certificate/UC-TCVS7XGW/',
      summary:
        'Acreditado en diseño UX/UI con Adobe XD, capaz de crear prototipos dinámicos y profesionales para interfaces de sitios web, apps móviles y software, integrando flujos de usuario intuitivos y colaboración en equipo.',
      details: `
<p>Un curso de <strong>diseño UX/UI con Adobe XD</strong> para prototipar ideas antes de programarlas y validar decisiones de diseño temprano.</p>
<h4>Lo que vi</h4>
<ul>
  <li>Wireframes y prototipos <strong>interactivos</strong>.</li>
  <li>Componentes reutilizables y bases de un sistema de diseño.</li>
  <li><strong>Flujos de usuario</strong> y microinteracciones.</li>
  <li>Diseño para web, móvil y software.</li>
</ul>
`,
      highlights: ['Adobe XD', 'Prototipos de interfaces de usuario'],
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
    { language: 'Español', fluency: 'Nivel C2 (Nativo)' },
    { language: 'Inglés', fluency: 'Nivel A2' },
    { language: 'Portugués', fluency: 'Nivel B1+' },
  ],
  interests: [],
  references: [],
  projects: [
    {
      name: 'Bolívar Convert',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/bolivar-convert',
      description:
        'Aplicación web instalable para convertir las tasas de cambio del Bolívar, reuniendo la tasa oficial del BCV y la del mercado paralelo en un mismo lugar. Incluye conversor de monedas, divisor de facturas y una billetera para el control de tus finanzas, con tus datos sincronizados en la nube.',
      details: `
<p>Un proyecto personal completo: una app web <strong>instalable (PWA)</strong> para consultar y trabajar con las tasas de cambio del <strong>Bolívar venezolano</strong> en tiempo real, resolviendo un problema real del día a día en Venezuela.</p>
<p>En Venezuela, saber cuánto cuesta algo de verdad implica revisar varias tasas y sacar la cuenta a mano. Aquí tienes <strong>la tasa oficial y la del mercado paralelo en un solo lugar</strong>, conviertes el monto al instante y decides con números claros. ¿Saliste a comer con los panas? También te divide la cuenta, con IVA y propina incluidos, para que cada quien pague lo que le toca.</p>
<p>Y va más allá de convertir: te permite <strong>llevar el control de tu plata</strong> en Bs, USD y EUR, saber en qué se te va y apartar para tus metas. La instalas como cualquier app, puedes consultar la última tasa aunque te quedes sin internet y, al iniciar sesión, tienes tu billetera en todos tus dispositivos.</p>
<h4>Qué construí</h4>
<ul>
  <li><strong>Scraper propio en Python</strong>: obtiene la tasa oficial del <strong>BCV</strong> y calcula la <strong>mediana del P2P de Binance</strong> sobre el top 20 de comerciantes verificados, evitando que los valores atípicos distorsionen el precio real del mercado.</li>
  <li><strong>Conversor y divisor de cuentas</strong>: conversión entre Bs, USD y EUR, y reparto de la cuenta entre varias personas incluyendo IVA y propina de forma proporcional.</li>
  <li><strong>Billetera personal</strong>: gestión de cuentas, ingresos y gastos con categorías, estadísticas y traspasos con conversión automática.</li>
  <li><strong>Planificación financiera</strong>: presupuestos mensuales, planes de ahorro con metas, listas de compras y consejos generados con IA a partir de tu historial.</li>
  <li><strong>Autenticación y nube</strong> con <strong>Supabase</strong>, migración de datos locales a la nube y caché del histórico de tasas en <strong>Redis</strong>.</li>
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
        '¿Tienes una idea buenísima pero no sabes por dónde arrancar? Suéltala aquí tal como te venga: la organizas en un árbol y la IA te la devuelve convertida en un plan claro, con tareas y criterios para saber cuándo está lista. De la idea al plan, sin tanto enredo.',
      details: `
<p>Muchas ideas buenas se quedan en una nota del teléfono porque pasar de <strong>se me ocurrió algo</strong> a <strong>ya sé cómo construirlo</strong> cuesta un montón. RICE(0) nació para echarte una mano justo ahí: es una <strong>app instalable (PWA)</strong> pensada primero para el teléfono, para que anotes la idea donde te agarre.</p>
<p>Te permite <strong>pasar de una idea suelta a un plan que se puede construir</strong>: qué se va a hacer, en qué orden y cómo saber que quedó listo. La IA no solo te responde, también te pregunta por lo que dejaste en el aire, así que terminas entendiendo mejor tu propia idea.</p>
<p>Eso <strong>le abre la puerta a más gente</strong>. Planificar bien un software suele pedir experiencia, y aquí un estudiante o alguien que está emprendiendo puede arrancar con un plan ordenado y no con una hoja en blanco. Aclarar todo antes de escribir código también ayuda a no botar tiempo ni plata, y tus ideas siguen siendo tuyas: solo tú ves tus proyectos.</p>
<h4>Qué construí</h4>
<ul>
  <li><strong>Editor en árbol</strong>: dos vistas de las mismas ideas, un registro de texto y un <strong>canvas interactivo</strong> con distribución automática.</li>
  <li><strong>Análisis con IA</strong>: genera una especificación y tickets con criterios verificables, exportables como prompt en Markdown.</li>
  <li><strong>Versiones e historial</strong>: cada proyecto admite versiones independientes y conserva sus análisis anteriores.</li>
  <li><strong>Backend intercambiable</strong>: arquitectura de puertos y adaptadores que permite alternar entre <strong>Neon</strong> y <strong>Supabase</strong> sin tocar el código de la aplicación.</li>
</ul>
<h4>Calidad técnica</h4>
<ul>
  <li>Aislamiento de datos por usuario con políticas <strong>RLS</strong> en PostgreSQL.</li>
  <li>Tests unitarios y de contrato con <strong>Vitest</strong>, y de punta a punta con <strong>Playwright</strong>.</li>
  <li>Decisiones de arquitectura documentadas (ADR).</li>
</ul>
`,
      highlights: ['Next.js', 'TypeScript', 'PostgreSQL', 'IA', 'PWA'],
      url: 'https://rice-zero.vercel.app',
    },
    {
      name: 'To-Do Priority',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/to-do-priority',
      description:
        'Para esos días en que tienes mil cosas encima y no sabes por cuál empezar. Te ayuda a separar lo urgente de lo importante, a agarrarles el ritmo a tus hábitos y a concentrarte con Pomodoro, con consejos diarios de IA basados en lo que de verdad estás haciendo.',
      details: `
<p>Todos hemos terminado el día reventados y con la sensación de no haber avanzado en lo importante. To-Do Priority es una <strong>app instalable (PWA)</strong> que ataca ese problema: en vez de darte otra lista infinita, te ayuda a decidir <strong>qué va primero</strong> y qué puede esperar.</p>
<p>Al ver tus pendientes ordenados por prioridad, <strong>te quitas de encima el peso de tener todo en la cabeza</strong> y puedes concentrarte en una sola cosa a la vez. Te sirve igual si estudias, trabajas o haces las dos: tareas, hábitos y concentración viven en el mismo lugar.</p>
<p>También te ayuda a <strong>ser constante sin castigarte</strong>: los días en que un hábito no te pedía nada no te rompen la racha. Y cada día recibes un empujoncito con consejos que salen de tus propias tareas y hábitos, no de frases genéricas.</p>
<h4>Qué construí</h4>
<ul>
  <li><strong>Matriz de Eisenhower</strong>: tareas ordenadas en cuatro niveles de prioridad, con soporte para tareas recurrentes.</li>
  <li><strong>Hábitos con rachas</strong>: el progreso se calcula según las tareas vinculadas a cada hábito.</li>
  <li><strong>Consejos con IA</strong>: <strong>Gemini</strong> genera recomendaciones diarias en español e inglés; si no está disponible, la app sigue funcionando.</li>
  <li><strong>Pomodoro</strong>, modo claro/oscuro e interfaz bilingüe.</li>
</ul>
<h4>Calidad técnica</h4>
<ul>
  <li>Autenticación con <strong>Supabase</strong> y Google, con sesión en cookies httpOnly.</li>
  <li>API propia protegida, con <strong>RLS</strong> como segunda capa de seguridad.</li>
  <li>Tests con <strong>Vitest</strong> y <strong>Playwright</strong>.</li>
</ul>
`,
      highlights: ['Next.js', 'TypeScript', 'Supabase', 'IA', 'PWA'],
      url: 'https://rice-to-do-priority.vercel.app',
    },
    {
      name: 'Rice Tech News',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/rice-tech-news',
      description:
        'Ponte al día con la tecnología en lo que te tomas un cafecito. Cada día reúne lo más importante de Hacker News, TechCrunch, The Verge y Ars Technica, y la IA te lo resume en español e inglés, clarito y con sus fuentes.',
      details: `
<p>La tecnología se mueve rapidísimo y buena parte de las noticias sale primero en inglés, regada en un montón de páginas. Rice Tech News te hace la tarea: junta todo, lo resume y te lo deja <strong>en español e inglés</strong>, con una estética de terminal cyberpunk bien chévere. Y lo mejor es que <strong>se actualiza solo</strong>.</p>
<p>En vez de revisar cuatro páginas, <strong>lees un solo resumen y sigues con tu día</strong>. Si te perdiste algo, ahí tienes los últimos 7 días, y no necesitas crear una cuenta: entras y lees.</p>
<p>Lo más valioso es que <strong>rompe la barrera del idioma</strong>: quien todavía no domina el inglés también puede enterarse de lo que está pasando en el mundo tech. Y como cada historia enlaza a sus fuentes originales, puedes comprobar la información por tu cuenta y no quedarte solo con lo que dice la IA.</p>
<h4>Cómo funciona</h4>
<ul>
  <li><strong>Recolección continua</strong>: un proceso en <strong>GitHub Actions</strong> reúne noticias cada hora y evita duplicados.</li>
  <li><strong>Resumen con IA</strong>: <strong>Gemini</strong> agrupa las noticias del día en historias y las resume en ambos idiomas.</li>
  <li><strong>Tolerancia a fallos</strong>: varios intentos diarios y modelos de respaldo si la IA está saturada.</li>
  <li><strong>Sitio ligero</strong>: página estática en <strong>Astro</strong> con una isla de <strong>React</strong> y datos en <strong>Redis</strong>.</li>
</ul>
`,
      highlights: ['Astro', 'React', 'TypeScript', 'Redis', 'IA'],
      url: 'https://rice-tech-news.vercel.app',
    },
    {
      name: 'Ecommerce BackEnd',
      type: ProjectType.Practice,
      github: 'https://github.com/mickel-arroz/avila-back-mickel_arroz',
      description:
        '(PRUEBA TÉCNICA) API REST escalable para una plataforma de comercio electrónico ficticia. Incluye autenticación JWT, gestión de productos, procesamiento de pedidos, documentación con Swagger UI y pruebas unitarias con Jest.',
      details: `
<p><strong>(Prueba técnica)</strong> Una API REST para un ecommerce, diseñada con una arquitectura pensada para escalar y mantenerse en el tiempo.</p>
<h4>Qué tiene</h4>
<ul>
  <li>Autenticación y autorización con <strong>JWT</strong>.</li>
  <li>Gestión de productos y procesamiento de <strong>pedidos</strong>.</li>
  <li>Documentación interactiva con <strong>Swagger UI</strong>.</li>
  <li>Pruebas unitarias con <strong>Jest</strong> para asegurar la calidad.</li>
</ul>
<p>Aquí puse en práctica TypeScript, MongoDB y buenas prácticas de diseño de APIs REST.</p>
`,
      highlights: ['Express.js', 'TypeScript', 'MongoDB', 'Jest'],
      url: null,
    },
    {
      name: 'Globetrotter',
      type: ProjectType.Practice,
      github: 'https://github.com/mickel-arroz/avila-front-mickel_arroz',
      description:
        '(PRUEBA TÉCNICA) Aplicación FrontEnd de reservas de viajes conectada a una API REST. Ofrece un formulario multistep con validaciones, cálculo dinámico de precios, soporte para múltiples viajeros y animaciones sutiles.',
      details: `
<p><strong>(Prueba técnica)</strong> Un frontend de reservas de viajes conectado a una API REST, con foco en que la experiencia se sienta fluida y clara.</p>
<h4>Qué tiene</h4>
<ul>
  <li>Formulario <strong>multistep</strong> con validaciones en cada paso.</li>
  <li>Cálculo de precios en tiempo real según las opciones elegidas.</li>
  <li>Soporte para varios viajeros en una misma reserva.</li>
  <li>Animaciones sutiles que guían al usuario.</li>
</ul>
<p>Hecho con Next.js, TypeScript y Tailwind, y desplegado en Vercel.</p>
`,
      highlights: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
      url: 'https://avila-front-mickel-arroz.vercel.app/',
    },
    {
      name: 'Arcade Arkanoid',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/arkanoid-mickel_arroz',
      description:
        "(Desktop) Proyecto web del clásico juego retro Arkanoid. Cuenta con un diseño retro inspirado en las máquinas Arcade, con una experiencia de juego que evoca la nostalgia de los años 90's.",
      details: `
<p>Una versión web del clásico <strong>Arkanoid</strong>, con estética retro inspirada en las máquinas Arcade de los 90's.</p>
<h4>Detalles</h4>
<ul>
  <li>El juego se renderiza con <strong>Canvas</strong>.</li>
  <li>Física de colisiones, niveles y puntuación en <strong>JavaScript</strong> puro.</li>
  <li>Bastante cuidado en el estilo retro y la sensación de juego.</li>
</ul>
<p>Un proyecto que mezcla nostalgia, lógica de programación y diversión.</p>
`,
      highlights: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
      url: 'https://mickel-arroz.github.io/arkanoid-mickel_arroz',
    },
    {
      name: 'SpaceX Launches',
      type: ProjectType.Primary,
      github: 'https://github.com/mickel-arroz/SpaceXPageAPI',
      description:
        'Proyecto web de páginas estáticas y responsivas, el cual consume una API que posee información de SpaceX, para mostrar detalles de lanzamientos de sus cohetes y todos los datos relacionados con ellos.',
      details: `
<p>Un sitio estático y responsivo que consume la <strong>API pública de SpaceX</strong> con información real de sus misiones y lanzamientos.</p>
<h4>Qué muestra</h4>
<ul>
  <li>Detalles de los <strong>lanzamientos</strong> de cohetes.</li>
  <li>Datos de cada misión de forma clara y ordenada.</li>
  <li>Hecho con <strong>Astro</strong> y Tailwind para un render rápido.</li>
</ul>
<p>Un buen ejemplo de consumo de APIs y renderizado eficiente.</p>
`,
      highlights: ['HTML', 'Tailwind', 'JavaScript', 'Astro'],
      url: 'https://space-x-mickel-arroz.vercel.app/',
    },
    {
      name: 'Shrek Flowers',
      type: ProjectType.Practice,
      github: 'https://github.com/mickel-arroz/yellow-flowers',
      description:
        'Proyecto simple de una página web estática bella, creada como detalle de la costumbre de regalar flores amarillas el 21 de Septiembre en Venezuela, acompañado de la frase célebre de la película Shrek.',
      details: `
<p>Una web hecha como detalle por la costumbre venezolana de <strong>regalar flores amarillas el 21 de Septiembre</strong>.</p>
<h4>Sobre el proyecto</h4>
<ul>
  <li>Diseño simple, limpio y bonito.</li>
  <li>Un guiño a la frase célebre de <em>Shrek</em>.</li>
  <li>Desplegado en GitHub Pages.</li>
</ul>
<p>Me gusta que el código también sirva para estos detalles humanos.</p>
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
        'Proyecto web de un portafolio minimalista y responsivo, el cual mediante un archivo JSON se puede personalizar completamente los datos dinámicamente a mostrar del usuario y todos los apartados del portafolio.',
      details: `
<p>Un portafolio <strong>minimalista y personalizable</strong>: justo este sitio que estás viendo ahora mismo.</p>
<div data-gallery="/images/projects/portfolio/1.png|/images/projects/portfolio/2.png" data-alt="Portfolio Web"></div>
<h4>Lo que tiene de especial</h4>
<ul>
  <li>Todo el contenido sale de un solo archivo de datos <strong>tipado</strong>.</li>
  <li>Cada sección se configura sin tocar la interfaz.</li>
  <li>Soporte de tema claro/oscuro y sitio <strong>bilingüe</strong> (ES/EN).</li>
  <li>Hecho con <strong>Astro</strong>, cuidando rendimiento, SEO y accesibilidad.</li>
</ul>
<p>Pensado para reutilizarse fácilmente por cualquier persona.</p>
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
        'Proyecto universitario de un sistema de control de alejamiento y protección entre usuarios de tipo víctima y agresor. Mi contribución se enfocó en el diseño e implementación del módulo web del administrador, así como en la integración con la API correspondiente.',
      details: `
<p>Proyecto de la universidad: un sistema de control de alejamiento y protección entre usuarios de tipo <strong>víctima</strong> y <strong>agresor</strong>, con un propósito social claro.</p>
<h4>Qué hice yo</h4>
<ul>
  <li>Diseñé y construí el <strong>módulo web del administrador</strong>.</li>
  <li>Lo integré con la <strong>API</strong> del sistema.</li>
  <li>Apliqué patrones de diseño con Next.js y Tailwind.</li>
</ul>
<p>Tecnología con un propósito social, desarrollada en equipo.</p>
`,
      highlights: ['HTML', 'CSS', 'Tailwind', 'Next.js', 'Patrones de Diseño'],
      url: null,
    },
  ],
  openGraph: {
    titleOG: 'Portfolio - Mickel Arroz',
    description:
      '¡Un Placer! Soy Mickel Arroz, un amante de la tecnología e Ingeniero de Software. Este es mi portafolio profesional. Espero lo disfrutes. ¡Contáctame sin pena!',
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
