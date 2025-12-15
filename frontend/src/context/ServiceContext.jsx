
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const API_GATEWAY = 'http://localhost:8080';
const ServiceContext = createContext();

export const useService = () => useContext(ServiceContext);

export const ServiceProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [cars, setCars] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Helper for notifications
  const notify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Axios instance
  const api = axios.create({
    baseURL: API_GATEWAY
  });

  // 1. Fetch data
  const fetchCars = async () => {
    try {
      const res = await api.get('/car-service/cars');
      const carList = res.data._embedded ? res.data._embedded.cars : [];
      setCars(carList);
    } catch (err) {
      console.error("Failed to fetch cars", err);
      if (Array.isArray(res?.data)) setCars(res.data);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/user-service/users');
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  const fetchRentals = async () => {
    if (!currentUser) return;
    try {
      const res = await api.get('/rental-service/rentals');
      const allRentals = res.data._embedded ? res.data._embedded.rentals : (Array.isArray(res.data) ? res.data : []);
      // Client-side filtering
      const myRentals = allRentals.filter(r => r.userId === currentUser.id);
      setRentals(myRentals);
    } catch (err) {
      console.error("Failed to fetch rentals", err);
    }
  };

  // Auth Actions
  const login = (userId) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      notify(`Welcome back, ${user.name}!`);
    } else {
      notify('User not found', 'error');
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setRentals([]);
    notify('Logged out successfully');
  };

  // 2. Actions
  const createUser = async (name, email) => {
    setLoading(true);
    try {
      const res = await api.post('/user-service/users', { name, email });
      notify('User created successfully!');

      if (res.data) {
        setUsers(prev => [...prev, res.data]);
        setCurrentUser(res.data);
        localStorage.setItem('currentUser', JSON.stringify(res.data));
        notify(`Welcome, ${res.data.name}!`);
      }
      fetchUsers();
    } catch (err) {
      console.error(err);
      notify('Failed to create user', 'error');
    } finally {
      setLoading(false);
    }
  };

  const createCar = async (car) => {
    setLoading(true);
    try {
      await api.post('/car-service/cars', car);
      notify('Car added to fleet!');
      fetchCars();
    } catch (err) {
      console.error(err);
      notify('Failed to add car', 'error');
    } finally {
      setLoading(false);
    }
  };

  const rentCar = async (carId, startDate, endDate) => {
    if (!currentUser) {
      notify('Please login to rent a car', 'error');
      return;
    }
    setLoading(true);
    try {
      const payload = { userId: currentUser.id, carId, startDate, endDate };
      const res = await api.post('/rental-service/rentals/rent', payload);

      const status = res.data.status;
      if (status === 'CONFIRMED' || (status && status.startsWith('CREATED_IN_PAYPAL'))) {
        notify('Payment Successful via PayPal! Redirecting...', 'success');
        fetchRentals();
      } else {
        notify(`Rental Failed: ${status}`, 'error');
      }
    } catch (err) {
      console.error(err);
      notify('Rental request failed. Check console.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
    fetchUsers();
  }, []);

  useEffect(() => {
    if (currentUser) {
      fetchRentals();
    }
  }, [currentUser]);

  return (
    <ServiceContext.Provider value={{
      users, cars, rentals, loading, notification, currentUser,
      createUser, createCar, rentCar, login, logout, fetchRentals,
      getAnalytics: async () => {
        try {
          const [occ, rev, stat] = await Promise.all([
            api.get('/analytics-service/analytics/occupancy'),
            api.get('/analytics-service/analytics/revenue'),
            api.get('/analytics-service/analytics/stats')
          ]);
          return {
            occupancy: occ.data,
            revenue: rev.data,
            stats: stat.data
          };
        } catch (err) {
          console.error("Failed to fetch analytics", err);
          return null;
        }
      }
    }}>
      {children}
    </ServiceContext.Provider>
  );
};
