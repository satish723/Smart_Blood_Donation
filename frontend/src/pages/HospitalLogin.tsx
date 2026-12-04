
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Building2 } from 'lucide-react';
import axios from 'axios';

const HospitalLogin: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }

    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
        setLoading(true);

        const response = await axios.post(
            'https://smart-blood-donation-3wc8.onrender.com/hospitals/login',
            {
                email: formData.email,
                password: formData.password
            },
            {
                withCredentials: true
            }
        );

        const result = response.data?.data;
        const hospital = result?.hospital;
        const token = result?.token;

        if (!hospital || !token) {
            console.error('Invalid hospital login response:', response.data);
            throw new Error('Hospital information or token missing from server response');
        }

        const hospitalData = {
            id: hospital._id,
            hospitalName: hospital.name,
            email: hospital.email,
            phone: hospital.contactNumber,
            address: hospital.location,
            registeredAt: hospital.createdAt || new Date().toISOString(),
            status: hospital.status || 'Active',
            verificationStatus: hospital.verificationStatus || 'pending'
        };

        localStorage.setItem('hospitalToken', token);
        localStorage.setItem('hospitalData', JSON.stringify(hospitalData));
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userType', 'hospital');

        alert('Login successful!');

        navigate('/hospital/dashboard', { replace: true });

    } catch (error: unknown) {
        console.error('Hospital login error:', error);

        if (axios.isAxiosError(error)) {
            alert(
                error.response?.data?.message ||
                'Login failed. Please check your credentials.'
            );
        } else if (error instanceof Error) {
            alert(error.message);
        } else {
            alert('Login failed. Please try again.');
        }
    } finally {
        setLoading(false);
    }
};


  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              Hospital Login
            </h2>

            <p className="text-gray-600 mt-2">
              Access your hospital dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                <Mail className="w-4 h-4 inline mr-2" />
                Email Address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="hospital@example.com"
              />

              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                <Lock className="w-4 h-4 inline mr-2" />
                Password
              </label>

              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your password"
              />

              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login to Dashboard'}
            </button>

          </form>

          <div className="text-center mt-6 space-y-2">
            <p className="text-gray-600">
              Not registered yet?{' '}
              <Link
                to="/hospital/register"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Register here
              </Link>
            </p>

            <p className="text-sm text-gray-500">
              <a href="#" className="hover:text-blue-600">
                Forgot Password?
              </a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HospitalLogin;
