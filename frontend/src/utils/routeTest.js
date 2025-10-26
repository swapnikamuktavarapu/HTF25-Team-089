// Route testing utility
const testRoutes = () => {
  const routes = [
    '/',
    '/login', 
    '/register',
    '/books',
    '/add-book',
    '/profile',
    '/my-books',
    '/exchanges'
  ];

  routes.forEach(route => {
    console.log(`Testing route: ${route}`);
    // In a real test, you would navigate to each route and verify it loads
  });
};

export default testRoutes;
