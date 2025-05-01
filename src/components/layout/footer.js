import { Container } from '@/components/ui/containers';
import Link from 'next/link';

const Footer = () => {
  const ByCategories = [
    {
      title: 'Tools By Categories',
      categories: [
        { name: 'Productivity', href: '/productivity' },
        { name: 'Development', href: '/development' },
        { name: 'Design', href: '/design' },
        { name: 'Marketing', href: '/marketing' },
        { name: 'AI', href: '/ai-tools' },
        { name: 'Data Science', href: '/data-science' },
        { name: 'Security', href: '/security' },
        { name: 'Analytics', href: '/analytics' },
        { name: 'Finance', href: '/finance' },
        { name: 'Education', href: '/education' },
        { name: 'Sales', href: '/sales' },
        { name: 'Human Resources', href: '/human-resources' },
        { name: 'Legal', href: '/legal' },
        { name: 'Customer Support', href: '/customer-support' },
        { name: 'Collaboration', href: '/collaboration' },
        { name: 'Automation', href: '/automation' },
        { name: 'Testing', href: '/testing' },
        { name: 'Gaming', href: '/gaming' },
      ],
    },
    {
      title: 'Tools By Tasks',
      tasks: [
        { name: 'Task Management', href: '/task-management' },
        { name: 'Code Compilation', href: '/code-compilation' },
        { name: 'Graphic Design', href: '/graphic-design' },
        { name: 'Email Campaigns', href: '/email-campaigns' },
        { name: 'Chatbots', href: '/chatbots' },
        { name: 'Data Analysis', href: '/data-analysis' },
        { name: 'Vulnerability Scanning', href: '/vulnerability-scanning' },
        { name: 'Website Tracking', href: '/website-tracking' },
        { name: 'Financial Reporting', href: '/financial-reporting' },
        { name: 'Online Courses', href: '/online-courses' },
        { name: 'Streaming', href: '/streaming' },
        { name: 'Content Scheduling', href: '/content-scheduling' },
        { name: 'Product Listing', href: '/product-listing' },
        { name: 'Telemedicine', href: '/telemedicine' },
        { name: 'Workout Plans', href: '/workout-plans' },
        { name: 'Audio Mixing', href: '/audio-mixing' },
        { name: 'Video Cutting', href: '/video-cutting' },
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {ByCategories.map((column, idx) => (
            <div key={idx}>
              <h4 className="text-xl font-bold mb-6 text-white">{column.title}</h4>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                {(column.categories || column.tasks).map((item, i) => (
                  <li key={i}>
                    <Link
                      href={`${column.categories ? '/categories' : '/tasks'}${item.href}`}
                      className="hover:text-white transition-colors duration-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between text-sm">
          <p className="mb-4 md:mb-0">© SaasExpo 2025. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
