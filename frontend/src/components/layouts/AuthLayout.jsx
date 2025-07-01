import React from 'react';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-3xl font-bold text-purple-600 text-center mb-6">
          Expense Tracker 💰
        </h2>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
