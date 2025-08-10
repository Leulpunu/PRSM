// Mock authentication service

const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    id: 2,
    name: 'Regular User',
    email: 'user@example.com',
    password: 'user123',
    role: 'user'
  }
];

export const login = async ({ email, password }) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Invalid credentials');
  }
  localStorage.setItem('currentUser', JSON.stringify(user));
  return user;
};

export const logout = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  localStorage.removeItem('currentUser');
};

export const getCurrentUser = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const userJson = localStorage.getItem('currentUser');
  return userJson ? JSON.parse(userJson) : null;
};