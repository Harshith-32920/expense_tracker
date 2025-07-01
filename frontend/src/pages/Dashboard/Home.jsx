import React, { useState, useEffect, useContext } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { LuTrendingUp, LuTrendingDown, LuDollarSign } from "react-icons/lu";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/userContext";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  Plus, 
  Download, 
  Trash2, 
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Wallet
} from 'lucide-react';

const Home = () => {
  const { user } = useContext(UserContext);
  const [incomeData, setIncomeData] = useState([]);
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal states
  const [showAddIncome, setShowAddIncome] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);
  
  // Form states
  const [incomeForm, setIncomeForm] = useState({
    source: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    icon: '💰'
  });
  
  const [expenseForm, setExpenseForm] = useState({
    category: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    icon: '🛒'
  });

  // Chart data states
  const [incomeChartData, setIncomeChartData] = useState([]);
  const [expenseChartData, setExpenseChartData] = useState([]);
  const [incomeSourceData, setIncomeSourceData] = useState([]);
  const [expenseCategoryData, setExpenseCategoryData] = useState([]);
  const [timeSeriesData, setTimeSeriesData] = useState([]);
  const [summaryData, setSummaryData] = useState([]);

  // Icons for different categories
  const incomeIcons = [
    { icon: '💰', label: 'Salary' },
    { icon: '💼', label: 'Business' },
    { icon: '📈', label: 'Investment' },
    { icon: '🏠', label: 'Rental' },
    { icon: '🎯', label: 'Freelance' },
    { icon: '🎁', label: 'Gift' },
    { icon: '🏆', label: 'Bonus' },
    { icon: '📊', label: 'Other' }
  ];

  const expenseIcons = [
    { icon: '🛒', label: 'Shopping' },
    { icon: '🍽️', label: 'Food' },
    { icon: '🚗', label: 'Transport' },
    { icon: '🏠', label: 'Housing' },
    { icon: '⚡', label: 'Utilities' },
    { icon: '🏥', label: 'Healthcare' },
    { icon: '🎬', label: 'Entertainment' },
    { icon: '📚', label: 'Education' },
    { icon: '👕', label: 'Clothing' },
    { icon: '✈️', label: 'Travel' },
    { icon: '💊', label: 'Medicine' },
    { icon: '📱', label: 'Technology' }
  ];

  // Soft colors for charts
  const INCOME_COLORS = ['#7DD3FC', '#67E8F9', '#22D3EE', '#06B6D4', '#0891B2', '#0E7490', '#155E75', '#164E63'];
  const EXPENSE_COLORS = ['#F97316', '#FDBA74', '#FB923C', '#EA580C', '#DC2626', '#B91C1C', '#991B1B', '#7F1D1D'];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch income data
      const incomeResponse = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);
      const income = incomeResponse.data.income || [];
      setIncomeData(income);

      // Fetch expense data
      const expenseResponse = await axiosInstance.get(API_PATHS.EXPENSE.GET_ALL_EXPENSE);
      const expense = expenseResponse.data.Expense || [];
      setExpenseData(expense);

      // Process chart data
      processChartData(income, expense);

      setError(null);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to fetch dashboard data');
      setIncomeData([]);
      setExpenseData([]);
    } finally {
      setLoading(false);
    }
  };

  const processChartData = (income, expense) => {
    // Process income chart data for bar chart
    const incomeChart = income.map((item, index) => ({
      id: index + 1,
      source: item.source,
      amount: parseFloat(item.amount.toFixed(2)),
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }));

    // Process expense chart data for bar chart
    const expenseChart = expense.map((item, index) => ({
      id: index + 1,
      category: item.category,
      amount: parseFloat(item.amount.toFixed(2)),
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }));

    // Process income source data for pie chart
    const incomeSource = {};
    income.forEach(item => {
      if (!incomeSource[item.source]) {
        incomeSource[item.source] = 0;
      }
      incomeSource[item.source] += item.amount;
    });

    const incomeSourceChart = Object.entries(incomeSource).map(([source, amount]) => ({
      source,
      amount: parseFloat(amount.toFixed(2))
    }));

    // Process expense category data for pie chart
    const expenseCategory = {};
    expense.forEach(item => {
      if (!expenseCategory[item.category]) {
        expenseCategory[item.category] = 0;
      }
      expenseCategory[item.category] += item.amount;
    });

    const expenseCategoryChart = Object.entries(expenseCategory).map(([category, amount]) => ({
      category,
      amount: parseFloat(amount.toFixed(2))
    }));

    // Process time series data for line charts
    const timeSeries = {};
    
    // Group by month for the last 6 months
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthKey = date.toISOString().slice(0, 7); // YYYY-MM format
      months.push({
        month: monthKey,
        label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        income: 0,
        expense: 0
      });
      timeSeries[monthKey] = { income: 0, expense: 0 };
    }

    // Aggregate income by month
    income.forEach(item => {
      const monthKey = item.date.slice(0, 7);
      if (timeSeries[monthKey]) {
        timeSeries[monthKey].income += item.amount;
      }
    });

    // Aggregate expense by month
    expense.forEach(item => {
      const monthKey = item.date.slice(0, 7);
      if (timeSeries[monthKey]) {
        timeSeries[monthKey].expense += item.amount;
      }
    });

    // Convert to array format for charts
    const timeSeriesChart = months.map(month => ({
      month: month.label,
      income: parseFloat(timeSeries[month.month]?.income.toFixed(2) || 0),
      expense: parseFloat(timeSeries[month.month]?.expense.toFixed(2) || 0),
      balance: parseFloat((timeSeries[month.month]?.income || 0) - (timeSeries[month.month]?.expense || 0)).toFixed(2)
    }));

    // Summary data for overview chart
    const totalIncome = income.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expense.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalIncome - totalExpense;

    const summaryChart = [
      { name: 'Income', value: parseFloat(totalIncome.toFixed(2)), color: '#7DD3FC' },
      { name: 'Expenses', value: parseFloat(totalExpense.toFixed(2)), color: '#F97316' },
      { name: 'Balance', value: parseFloat(balance.toFixed(2)), color: balance >= 0 ? '#10B981' : '#EF4444' }
    ];

    setIncomeChartData(incomeChart);
    setExpenseChartData(expenseChart);
    setIncomeSourceData(incomeSourceChart);
    setExpenseCategoryData(expenseCategoryChart);
    setTimeSeriesData(timeSeriesChart);
    setSummaryData(summaryChart);
  };

  const handleAddIncome = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, incomeForm);
      setShowAddIncome(false);
      setIncomeForm({
        source: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        icon: '💰'
      });
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error adding income:', error);
      setError('Failed to add income');
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, expenseForm);
      setShowAddExpense(false);
      setExpenseForm({
        category: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        icon: '🛒'
      });
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error adding expense:', error);
      setError('Failed to add expense');
    }
  };

  const handleDeleteIncome = async (incomeId) => {
    if (window.confirm('Are you sure you want to delete this income?')) {
      try {
        await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(incomeId));
        fetchDashboardData();
      } catch (error) {
        console.error('Error deleting income:', error);
        setError('Failed to delete income');
      }
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(expenseId));
        fetchDashboardData();
      } catch (error) {
        console.error('Error deleting expense:', error);
        setError('Failed to delete expense');
      }
    }
  };

  // Calculate totals
  const totalIncome = incomeData.reduce((sum, income) => sum + income.amount, 0);
  const totalExpense = expenseData.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = totalIncome - totalExpense;

  if (loading) {
    return (
      <DashboardLayout activeMenu="Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to Your Dashboard</h1>
        <p className="text-lg text-gray-600 mb-8">Let's track your finances, {user?.fullName || 'User'}! 💰</p>
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}
        
        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Income</p>
                <p className="text-2xl font-bold text-blue-600">${totalIncome.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <LuTrendingUp className="text-2xl text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-red-600">${totalExpense.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <LuTrendingDown className="text-2xl text-red-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Balance</p>
                <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${balance.toFixed(2)}
                </p>
              </div>
              <div className={`p-3 rounded-full ${balance >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                <LuDollarSign className={`text-2xl ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Financial Overview Chart */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800">Financial Overview</h2>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={summaryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 14, fill: '#666' }}
                  axisLine={{ stroke: '#e0e0e0' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#666' }}
                  axisLine={{ stroke: '#e0e0e0' }}
                />
                <Tooltip 
                  formatter={(value) => [`$${value}`, 'Amount']}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar 
                  dataKey="value" 
                  radius={[8, 8, 0, 0]}
                >
                  {summaryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Time Series Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Income Time Series */}
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Income Trend (6 Months)</h2>
              <button
                onClick={() => setShowAddIncome(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Plus size={16} />
                Add Income
              </button>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12, fill: '#666' }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: '#666' }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Income']}
                    labelFormatter={(label) => `Month: ${label}`}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="income" 
                    stroke="#7DD3FC" 
                    strokeWidth={3}
                    dot={{ fill: '#7DD3FC', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#7DD3FC', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Expense Time Series */}
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Expense Trend (6 Months)</h2>
              <button
                onClick={() => setShowAddExpense(true)}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Plus size={16} />
                Add Expense
              </button>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12, fill: '#666' }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: '#666' }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Expense']}
                    labelFormatter={(label) => `Month: ${label}`}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="expense" 
                    stroke="#F97316" 
                    strokeWidth={3}
                    dot={{ fill: '#F97316', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#F97316', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Income Section */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800">Income Details</h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Income Bar Chart */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Individual Income Entries</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={incomeChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 10, fill: '#666' }}
                      axisLine={{ stroke: '#e0e0e0' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 10, fill: '#666' }}
                      axisLine={{ stroke: '#e0e0e0' }}
                    />
                    <Tooltip 
                      formatter={(value, name, props) => [
                        `$${value}`, 
                        `${props.payload.source}`
                      ]}
                      labelFormatter={(label) => `Date: ${label}`}
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Bar 
                      dataKey="amount" 
                      fill="#7DD3FC"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Income Pie Chart */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Income by Source</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={incomeSourceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ source, percent }) => `${source} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={60}
                      fill="#3B82F6"
                      dataKey="amount"
                    >
                      {incomeSourceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={INCOME_COLORS[index % INCOME_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Income List */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Income Entries</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {incomeData.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="px-4 py-4 text-center text-gray-500">
                          No income entries found. Add your first income!
                        </td>
                      </tr>
                    ) : (
                      incomeData.slice(0, 5).map((income) => (
                        <tr key={income._id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <span className="text-xl mr-2">{income.icon}</span>
                              <span className="text-sm font-medium text-gray-900">{income.source}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm font-semibold text-blue-600">
                              ${income.amount.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-900">
                              {new Date(income.date).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleDeleteIncome(income._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Expense Section */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800">Expense Details</h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Expense Bar Chart */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Individual Expense Entries</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={expenseChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 10, fill: '#666' }}
                      axisLine={{ stroke: '#e0e0e0' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 10, fill: '#666' }}
                      axisLine={{ stroke: '#e0e0e0' }}
                    />
                    <Tooltip 
                      formatter={(value, name, props) => [
                        `$${value}`, 
                        `${props.payload.category}`
                      ]}
                      labelFormatter={(label) => `Date: ${label}`}
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Bar 
                      dataKey="amount" 
                      fill="#F97316"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Expense Pie Chart */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Expenses by Category</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={expenseCategoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={60}
                      dataKey="amount"
                    >
                      {expenseCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={EXPENSE_COLORS[index % EXPENSE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Expense List */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Expense Entries</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {expenseData.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="px-4 py-4 text-center text-gray-500">
                          No expense entries found. Add your first expense!
                        </td>
                      </tr>
                    ) : (
                      expenseData.slice(0, 5).map((expense) => (
                        <tr key={expense._id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <span className="text-xl mr-2">{expense.icon}</span>
                              <span className="text-sm font-medium text-gray-900">{expense.category}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm font-semibold text-red-600">
                              ${expense.amount.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-900">
                              {new Date(expense.date).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleDeleteExpense(expense._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Add Income Modal */}
        {showAddIncome && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Income</h3>
              <form onSubmit={handleAddIncome} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Income Source
                  </label>
                  <input
                    type="text"
                    value={incomeForm.source}
                    onChange={(e) => setIncomeForm({ ...incomeForm, source: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="e.g., Salary, Freelance"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icon
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {incomeIcons.map((item) => (
                      <button
                        key={item.icon}
                        type="button"
                        onClick={() => setIncomeForm({ ...incomeForm, icon: item.icon })}
                        className={`p-2 text-2xl rounded border ${
                          incomeForm.icon === item.icon
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-300 hover:border-blue-300'
                        }`}
                        title={item.label}
                      >
                        {item.icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount
                  </label>
                  <input
                    type="number"
                    value={incomeForm.amount}
                    onChange={(e) => setIncomeForm({ ...incomeForm, amount: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={incomeForm.date}
                    onChange={(e) => setIncomeForm({ ...incomeForm, date: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors"
                  >
                    Add Income
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddIncome(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-md transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Expense Modal */}
        {showAddExpense && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Expense</h3>
              <form onSubmit={handleAddExpense} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expense Category
                  </label>
                  <input
                    type="text"
                    value={expenseForm.category}
                    onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:outline-none"
                    placeholder="e.g., Food, Transport"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icon
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {expenseIcons.map((item) => (
                      <button
                        key={item.icon}
                        type="button"
                        onClick={() => setExpenseForm({ ...expenseForm, icon: item.icon })}
                        className={`p-2 text-2xl rounded border ${
                          expenseForm.icon === item.icon
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-300 hover:border-red-300'
                        }`}
                        title={item.label}
                      >
                        {item.icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount
                  </label>
                  <input
                    type="number"
                    value={expenseForm.amount}
                    onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:outline-none"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={expenseForm.date}
                    onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md transition-colors"
                  >
                    Add Expense
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddExpense(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-md transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Home;
