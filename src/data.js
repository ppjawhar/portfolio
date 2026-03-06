export const profile = {
  name: 'Jawhar PP',
  role: 'Senior UX Designer',
  location: 'Singapore',
  phone: '+65 8459 0677',
  email: 'ppjawhar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jawhar-pp/',
  website: 'http://jawhar.me/'
}

export const skills = {
  'UX / Product Design': [
    'UX/UI Design',
    'Interaction Design',
    'User Experience Strategy',
    'Information Architecture',
    'Wireframing & Prototyping',
    'UX Research',
    'Usability Improvements'
  ],
  Tools: ['Figma (Advanced)', 'Adobe Photoshop', 'Jira', 'Confluence'],
  'Domain Expertise': [
    'IoT Platforms',
    'Smart Living Applications',
    'Industrial Monitoring Dashboards',
    'Data Visualization Interfaces'
  ]
}

export const caseStudies = [
  {
    slug: 'iotportal-platform',
    name: 'IoTPortal Platform',
    shortDescription:
      'Enterprise IoT monitoring and device management dashboards built for complex industrial and smart living workflows.',
    context:
      'Designed end-to-end dashboard experiences for a platform that collects sensor data, controls devices, and supports automation at scale.',
    responsibilities: [
      'Mapped information architecture for device health, gateway status, and automation flows.',
      'Designed dashboard modules for live metrics, alerts, and trend analysis.',
      'Created reusable UI patterns in Figma to align product and engineering teams.'
    ],
    outcomes: [
      'Improved readability of dense telemetry data with clearer visual hierarchy.',
      'Reduced ambiguity during implementation using structured component and flow documentation.',
      'Enabled faster iteration through reusable design patterns for recurring dashboard use cases.'
    ]
  },
  {
    slug: 'panl-smart-living',
    name: 'PanL Smart Living (PSL)',
    shortDescription:
      'A connected smart living experience for controlling devices, scenes, and home automation across platforms.',
    context:
      'Led UX for a smart home product that required consistency between web and mobile touchpoints while keeping controls intuitive for daily use.',
    responsibilities: [
      'Designed interaction patterns for room-level control, automation setup, and device states.',
      'Standardized visual and behavior patterns across web and mobile screens.',
      'Worked with product and developers to validate feasibility and implementation details early.'
    ],
    outcomes: [
      'Created a more consistent cross-platform user journey for key smart-home tasks.',
      'Improved discoverability of automation controls through clearer structure and labels.',
      'Lowered handoff friction with aligned design documentation and component usage.'
    ]
  },
  {
    slug: 'weigh-bridge-system',
    name: 'Weigh Bridge System',
    shortDescription:
      'Mobile and web interfaces for truck weight measurement operations integrated with industrial weigh bridges.',
    context:
      'Designed workflows for operational teams to record and review vehicle weight data quickly and reliably in industrial environments.',
    responsibilities: [
      'Created guided input flows for measurement capture and validation.',
      'Designed status-oriented interfaces for queue, measurement, and report visibility.',
      'Adapted interaction design for field conditions across mobile and desktop contexts.'
    ],
    outcomes: [
      'Reduced operator confusion with clearer task sequencing and status feedback.',
      'Improved consistency between data entry and reporting views.',
      'Supported operational reliability with focused, low-friction interfaces.'
    ]
  },
  {
    slug: 'modease-modbus-utility',
    name: 'ModEase (ModBus Utility)',
    shortDescription:
      'Configuration and calibration utility for ModBus devices with technical workflows translated into an accessible UI.',
    context:
      'Designed a utility experience that helps teams configure and calibrate device parameters without overwhelming users with protocol complexity.',
    responsibilities: [
      'Organized setup and calibration flows into progressive, easy-to-follow steps.',
      'Designed parameter editing interfaces with clear validation and error states.',
      'Documented interaction behavior for engineering implementation consistency.'
    ],
    outcomes: [
      'Made technical setup tasks easier for mixed-experience user groups.',
      'Reduced trial-and-error in calibration workflows with clearer guidance.',
      'Improved implementation predictability via explicit UX rules and documentation.'
    ]
  }
]

export const experience = [
  {
    role: 'Senior UX Designer',
    company: 'Bridgetek Pte Ltd — Singapore',
    duration: 'Feb 2019 - Present',
    intro:
      'Lead UX design initiatives for enterprise IoT platforms and smart living applications used across industrial and residential environments.',
    points: [
      'Designed user experiences for complex IoT systems involving sensors, gateways, and automation workflows.',
      'Collaborated closely with product managers, developers, and QA teams to ensure smooth implementation.',
      'Translated technical requirements into intuitive dashboards and monitoring interfaces.',
      'Defined design processes and documentation standards to improve cross-team collaboration.',
      'Designed advanced data visualization interfaces for energy usage, device status, and environmental sensors.'
    ],
    projects: caseStudies.map((item) => ({
      name: item.name,
      desc: item.shortDescription,
      slug: item.slug
    })),
    achievements: [
      'Led UX for enterprise-level IoT platform products.',
      'Reduced development rework through structured Figma screen flows and component libraries.',
      'Established design process guidelines and Figma file structure standards across the product team.'
    ]
  },
  {
    role: 'Senior UI/UX Designer & UI Developer',
    company: 'Sparteqz Technologies — Ernakulam, India',
    duration: 'Jun 2018 - Feb 2019',
    points: [
      'Designed responsive web interfaces for business applications.',
      'Developed UI components using Angular, OpenCart, and CodeIgniter.',
      'Collaborated with developers to ensure accurate UI implementation.'
    ]
  },
  {
    role: 'UI/UX Designer & UI Developer',
    company: 'Sparteqz Technologies — Ernakulam, India',
    duration: 'Jun 2014 - Jun 2018',
    points: [
      'Designed responsive user interfaces for web platforms.',
      'Implemented pixel-perfect UI components using modern front-end technologies.',
      'Worked closely with backend developers to integrate UI with application logic.'
    ]
  },
  {
    role: 'UI/UX Designer',
    company: 'Sparteqz Technologies — Ernakulam, India',
    duration: 'Aug 2013 - Jun 2014',
    points: [
      'Designed web and mobile UI screens using Adobe Photoshop.',
      'Created layouts, icons, and interface elements for digital products.'
    ]
  }
]
