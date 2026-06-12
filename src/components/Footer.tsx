import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-4 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-dark-border mt-auto">
      <p>JSON to TypeScript Interface Code Transformer &copy; {new Date().getFullYear()}</p>
    </footer>
  );
};

export default Footer;
