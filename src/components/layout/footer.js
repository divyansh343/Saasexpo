import { Container } from '@/components/ui/containers';
import Link from 'next/link';

const Footer = () => {
  const ByCategories = [
    {
      title: ' Tools By Categories',
      categories: [
        { name: 'Productivity ', href: '/productivity' },
        { name: 'Development ', href: '/development' },
        { name: 'Design ', href: '/design' },
        { name: 'Marketing ', href: '/marketing' },
        { name: 'AI ', href: '/ai-tools' },
        { name: 'Data Science ', href: '/data-science' },
        { name: 'Security ', href: '/security' },
        { name: 'Analytics ', href: '/analytics' },
        { name: 'Finance ', href: '/finance' },
        { name: 'Education ', href: '/education' },
        // { name: 'Entertainment ', href: '/entertainment' },
        // { name: 'Social Media ', href: '/social-media' },
        // { name: 'E-commerce ', href: '/e-commerce' },
        // { name: 'Health ', href: '/health' },
        // { name: 'Fitness ', href: '/fitness' },
        // { name: 'Music ', href: '/music' },
        // { name: 'Video Editing ', href: '/video-editing' },
        // { name: 'Project Management ', href: '/project-management' },
        // { name: 'Communication ', href: '/communication' },
        // { name: 'File Management ', href: '/file-management' },
        // { name: 'SEO ', href: '/seo' },
        // { name: 'CRM ', href: '/crm' },
        { name: 'Sales ', href: '/sales' },
        { name: 'Human Resources ', href: '/human-resources' },
        { name: 'Legal ', href: '/legal' },
        { name: 'Customer Support ', href: '/customer-support' },
        { name: 'Collaboration ', href: '/collaboration' },
        { name: 'Automation ', href: '/automation' },
        { name: 'Testing ', href: '/testing' },
        { name: 'Gaming ', href: '/gaming' },
      ],
    },
    {
      title: 'Tools By Tasks',
      tasks: [
        { name: 'Task Management ', href: '/task-management' },
        { name: 'Code Compilation ', href: '/code-compilation' },
        { name: 'Graphic Design ', href: '/graphic-design' },
        { name: 'Email Campaigns ', href: '/email-campaigns' },
        { name: 'Chatbots ', href: '/chatbots' },
        { name: 'Data Analysis ', href: '/data-analysis' },
        { name: 'Vulnerability Scanning ', href: '/vulnerability-scanning' },
        { name: 'Website Tracking ', href: '/website-tracking' },
        { name: 'Financial Reporting ', href: '/financial-reporting' },
        { name: 'Online Courses ', href: '/online-courses' },
        { name: 'Streaming ', href: '/streaming' },
        { name: 'Content Scheduling ', href: '/content-scheduling' },
        { name: 'Product Listing ', href: '/product-listing' },
        { name: 'Telemedicine ', href: '/telemedicine' },
        { name: 'Workout Plans ', href: '/workout-plans' },
        { name: 'Audio Mixing ', href: '/audio-mixing' },
        { name: 'Video Cutting ', href: '/video-cutting' },
        // { name: 'Gantt Charts ', href: '/gantt-charts' },
        // { name: 'Team Communication ', href: '/team-communication' },
        // { name: 'Cloud Storage ', href: '/cloud-storage' },
        // { name: 'Keyword Optimization ', href: '/keyword-optimization' },
        // { name: 'Lead Tracking ', href: '/lead-tracking' },
        // { name: 'Sales Forecasting ', href: '/sales-forecasting' },
        // { name: 'Employee Onboarding ', href: '/employee-onboarding' },
        // { name: 'Document Signing ', href: '/document-signing' },
        // { name: 'Customer Query Resolution ', href: '/customer-query-resolution' },
        // { name: 'Team Collaboration ', href: '/team-collaboration' },
        // { name: 'Automated Workflows ', href: '/automated-workflows' },
        // { name: 'Software Testing ', href: '/software-testing' },
        // { name: 'Game Development ', href: '/game-development' },
      ],
    },
  ];

  return (
    <footer className="py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ByCategories.map((column, index) => (
            <div key={index} className="">
              <h3 className="text-lg font-semibold mb-4">{column.title}</h3>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {column.categories
                  ? column.categories.map((category, index) => (
                      <li key={index}>
                        <Link href={`/categories${category.href}`} className="hover:text-gray-400">
                          {category.name}
                        </Link>
                      </li>
                    ))
                  : column.tasks.map((task, index) => (
                      <li key={index}>
                        <Link href={`/tasks${task.href}`} className="hover:text-gray-400">
                          {task.name}
                        </Link>
                      </li>
                    ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 flex items-center justify-between">
          
          <p className="text-gray-400">© 2025. All rights reserved.</p>
          <div>
            <a href="#" className="text-gray-400 hover:text-white mr-4">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;