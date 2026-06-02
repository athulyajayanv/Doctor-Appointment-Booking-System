import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getAppointments, getPrescriptions } from '../utils/mockData';
import { Appointment, Prescription } from '../types';
import { Calendar, FileText, Clock, User, Activity, AlertCircle, CheckCircle } from 'lucide-react';
import Logo from './Logo';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);

  useEffect(() => {
    if (user) {
      setAppointments(getAppointments(user.id));
      setPrescriptions(getPrescriptions(user.id));
    }
  }, [user]);

  if (!user) return null;

  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'scheduled')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  const recentPrescriptions = prescriptions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            {user.role === 'doctor' 
              ? 'Manage your patients and prescriptions' 
              : 'Keep track of your appointments and prescriptions'}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Appointments</p>
                <p className="text-2xl font-bold text-gray-900">{appointments.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Prescriptions</p>
                <p className="text-2xl font-bold text-gray-900">{prescriptions.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Account Status</p>
                <p className="text-lg font-semibold text-green-600 capitalize">Active</p>
              </div>
            </div>
          </div>
        </div>

        {user.role === 'patient' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upcoming Appointments */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                  Upcoming Appointments
                </h2>
                {upcomingAppointments.length === 0 && (
                  <span className="text-sm text-gray-500">No upcoming appointments</span>
                )}
              </div>

              <div className="space-y-4">
                {upcomingAppointments.length > 0 ? (
                  upcomingAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{appointment.doctorName}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 space-x-4">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(appointment.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {appointment.time}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mt-2">{appointment.reason}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No upcoming appointments</p>
                    <p className="text-sm">Book your first appointment to get started</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Appointments (All Status) */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-purple-600" />
                  Recent Appointments
                </h2>
                {appointments.length === 0 && (
                  <span className="text-sm text-gray-500">No appointments yet</span>
                )}
              </div>

              <div className="space-y-4">
                {appointments.length > 0 ? (
                  appointments
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .slice(0, 5)
                    .map((appointment) => (
                      <div
                        key={appointment.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium text-gray-900">{appointment.doctorName}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 space-x-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(appointment.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {appointment.time}
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mt-2">{appointment.reason}</p>
                        {appointment.status === 'completed' && (
                          <div className="mt-2 flex items-center text-sm text-green-600">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            <span>Appointment completed</span>
                          </div>
                        )}
                        {appointment.status === 'cancelled' && (
                          <div className="mt-2 flex items-center text-sm text-red-600">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            <span>Appointment cancelled</span>
                          </div>
                        )}
                      </div>
                    ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No appointments yet</p>
                    <p className="text-sm">Your appointment history will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {user.role === 'patient' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            {/* Recent Prescriptions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-green-600" />
                  Recent Prescriptions
                </h2>
                {recentPrescriptions.length === 0 && (
                  <span className="text-sm text-gray-500">No prescriptions yet</span>
                )}
              </div>

              <div className="space-y-4">
                {recentPrescriptions.length > 0 ? (
                  recentPrescriptions.map((prescription) => (
                    <div
                      key={prescription.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{prescription.medication}</h3>
                        <span className="text-xs text-gray-500">
                          {new Date(prescription.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        Prescribed by: {prescription.doctorName}
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                        <div>Dosage: {prescription.dosage}</div>
                        <div>Frequency: {prescription.frequency}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No prescriptions yet</p>
                    <p className="text-sm">Your prescriptions will appear here</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <User className="w-5 h-5 mr-2 text-indigo-600" />
                Quick Actions
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-6 h-6 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-blue-900">Book New Appointment</h3>
                      <p className="text-sm text-blue-700">Schedule a consultation with a doctor</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-200 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-6 h-6 text-green-600" />
                    <div>
                      <h3 className="font-medium text-green-900">View All Prescriptions</h3>
                      <p className="text-sm text-green-700">Access your complete medication history</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Activity className="w-6 h-6 text-purple-600" />
                    <div>
                      <h3 className="font-medium text-purple-900">Health Summary</h3>
                      <p className="text-sm text-purple-700">
                        {appointments.filter(a => a.status === 'completed').length} completed visits
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {user.role === 'doctor' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="text-center py-12">
              <div className="flex justify-center mb-6">
                <Logo size="lg" showText={false} />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Doctor Dashboard</h2>
              <p className="text-gray-600 mb-6">
                Welcome to your medical practice dashboard. Manage patient prescriptions and track your appointments.
              </p>
              <div className="flex items-center justify-center space-x-2 text-sm text-green-600">
                <CheckCircle className="w-4 h-4" />
                <span>System is operational</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;