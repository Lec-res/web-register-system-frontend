'use client';

import React, { useState } from 'react';
import { Users, UserPlus, Edit, Trash2, Shield, User, LogOut } from 'lucide-react';

interface UserType {
    id: number;
    username: string;
    password: string;
    role: 'user' | 'admin';
}

interface LoginForm {
    username: string;
    password: string;
}

interface RegisterForm {
    username: string;
    password: string;
    role: 'user' | 'admin';
}

const LoginSystem = () => {
    const [currentView, setCurrentView] = useState<'login' | 'register' | 'userDashboard' | 'adminDashboard'>('login');
    const [currentUser, setCurrentUser] = useState<UserType | null>(null);
    const [loginForm, setLoginForm] = useState<LoginForm>({ username: '', password: '' });
    const [registerForm, setRegisterForm] = useState<RegisterForm>({
        username: '',
        password: '',
        role: 'user'
    });
    const [editingUser, setEditingUser] = useState<UserType | null>(null);
    const [message, setMessage] = useState<string>('');

    // 模拟用户数据
    const [users, setUsers] = useState<UserType[]>([
        { id: 1, username: 'admin', password: '123456', role: 'admin' },
        { id: 2, username: 'user1', password: '123456', role: 'user' },
        { id: 3, username: 'user2', password: '123456', role: 'user' }
    ]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const user = users.find(u =>
            u.username === loginForm.username && u.password === loginForm.password
        );

        if (user) {
            setCurrentUser(user);
            setCurrentView(user.role === 'admin' ? 'adminDashboard' : 'userDashboard');
            setMessage('登录成功！');
        } else {
            setMessage('用户名或密码错误');
        }
    };

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        if (users.some(u => u.username === registerForm.username)) {
            setMessage('用户名已存在');
            return;
        }

        const newUser: UserType = {
            id: users.length + 1,
            username: registerForm.username,
            password: registerForm.password,
            role: registerForm.role
        };

        setUsers([...users, newUser]);
        setMessage('注册成功！');
        setRegisterForm({ username: '', password: '', role: 'user' });
    };

    const handleDeleteUser = (userId: number) => {
        setUsers(users.filter(u => u.id !== userId));
        setMessage('用户删除成功');
    };

    const handleEditUser = (user: UserType) => {
        setEditingUser(user);
    };

    const handleUpdateUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingUser) {
            setUsers(users.map(u => u.id === editingUser.id ? editingUser : u));
            setEditingUser(null);
            setMessage('用户信息更新成功');
        }
    };

    const logout = () => {
        setCurrentUser(null);
        setCurrentView('login');
        setMessage('已退出登录');
    };

    // 登录页面
    if (currentView === 'login') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                    <div className="text-center mb-8">
                        <Shield className="mx-auto text-indigo-600 w-12 h-12 mb-4" />
                        <h1 className="text-2xl font-bold text-gray-900">用户登录系统</h1>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                用户名
                            </label>
                            <input
                                type="text"
                                value={loginForm.username}
                                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                密码
                            </label>
                            <input
                                type="password"
                                value={loginForm.password}
                                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                        </div>
                        <button
                            onClick={handleLogin}
                            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-200"
                        >
                            登录
                        </button>
                    </div>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setCurrentView('register')}
                            className="text-indigo-600 hover:text-indigo-800 text-sm"
                        >
                            没有账户？点击注册
                        </button>
                    </div>

                    {message && (
                        <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 text-blue-700">
                            {message}
                        </div>
                    )}

                    <div className="mt-6 text-xs text-gray-500">
                        <p>测试账户：</p>
                        <p>管理员: admin / 123456</p>
                        <p>普通用户: user1 / 123456</p>
                    </div>
                </div>
            </div>
        );
    }

    // 注册页面
    if (currentView === 'register') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
                <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                    <div className="text-center mb-8">
                        <UserPlus className="mx-auto text-emerald-600 w-12 h-12 mb-4" />
                        <h1 className="text-2xl font-bold text-gray-900">用户注册</h1>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                用户名
                            </label>
                            <input
                                type="text"
                                value={registerForm.username}
                                onChange={(e) => setRegisterForm({...registerForm, username: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                密码
                            </label>
                            <input
                                type="password"
                                value={registerForm.password}
                                onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                用户类型
                            </label>
                            <select
                                value={registerForm.role}
                                onChange={(e) => setRegisterForm({...registerForm, role: e.target.value as 'user' | 'admin'})}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="user">普通用户</option>
                                <option value="admin">管理员</option>
                            </select>
                        </div>
                        <button
                            onClick={handleRegister}
                            className="w-full bg-emerald-600 text-white py-2 px-4 rounded-md hover:bg-emerald-700 transition duration-200"
                        >
                            注册
                        </button>
                    </div>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setCurrentView('login')}
                            className="text-emerald-600 hover:text-emerald-800 text-sm"
                        >
                            已有账户？返回登录
                        </button>
                    </div>

                    {message && (
                        <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-400 text-green-700">
                            {message}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // 普通用户仪表板
    if (currentView === 'userDashboard') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
                <nav className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <User className="text-purple-600 w-8 h-8 mr-3" />
                                <h1 className="text-xl font-semibold text-gray-900">用户中心</h1>
                            </div>
                            <div className="flex items-center">
                                <span className="text-gray-700 mr-4">欢迎, {currentUser?.username}</span>
                                <button
                                    onClick={logout}
                                    className="flex items-center text-gray-600 hover:text-gray-900"
                                >
                                    <LogOut className="w-5 h-5 mr-1" />
                                    退出
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">个人信息</h2>
                        <div className="space-y-3">
                            <div>
                                <span className="font-medium text-gray-700">用户名：</span>
                                <span className="text-gray-900">{currentUser?.username}</span>
                            </div>
                            <div>
                                <span className="font-medium text-gray-700">用户类型：</span>
                                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  普通用户
                </span>
                            </div>
                            <div>
                                <span className="font-medium text-gray-700">登录状态：</span>
                                <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  已登录
                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">功能菜单</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                                <h4 className="font-medium text-gray-900">个人设置</h4>
                                <p className="text-gray-600 text-sm mt-1">修改个人信息和偏好设置</p>
                            </div>
                            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                                <h4 className="font-medium text-gray-900">我的订单</h4>
                                <p className="text-gray-600 text-sm mt-1">查看和管理我的订单</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // 管理员仪表板
    if (currentView === 'adminDashboard') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100">
                <nav className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <Shield className="text-orange-600 w-8 h-8 mr-3" />
                                <h1 className="text-xl font-semibold text-gray-900">管理员控制台</h1>
                            </div>
                            <div className="flex items-center">
                                <span className="text-gray-700 mr-4">管理员: {currentUser?.username}</span>
                                <button
                                    onClick={logout}
                                    className="flex items-center text-gray-600 hover:text-gray-900"
                                >
                                    <LogOut className="w-5 h-5 mr-1" />
                                    退出
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    {message && (
                        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-400 text-blue-700">
                            {message}
                        </div>
                    )}

                    <div className="bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                                    <Users className="w-6 h-6 mr-2" />
                                    用户管理
                                </h2>
                                <button
                                    onClick={() => setCurrentView('register')}
                                    className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition duration-200 flex items-center"
                                >
                                    <UserPlus className="w-4 h-4 mr-2" />
                                    添加用户
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ID
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        用户名
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        用户类型
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        操作
                                    </th>
                                </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {user.id}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {user.username}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                            user.role === 'admin'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-blue-100 text-blue-800'
                        }`}>
                          {user.role === 'admin' ? '管理员' : '普通用户'}
                        </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleEditUser(user)}
                                                    className="text-indigo-600 hover:text-indigo-900 flex items-center"
                                                >
                                                    <Edit className="w-4 h-4 mr-1" />
                                                    编辑
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteUser(user.id)}
                                                    className="text-red-600 hover:text-red-900 flex items-center"
                                                >
                                                    <Trash2 className="w-4 h-4 mr-1" />
                                                    删除
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {editingUser && (
                        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
                            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">编辑用户信息</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            用户名
                                        </label>
                                        <input
                                            type="text"
                                            value={editingUser.username}
                                            onChange={(e) => setEditingUser({...editingUser, username: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            密码
                                        </label>
                                        <input
                                            type="password"
                                            value={editingUser.password}
                                            onChange={(e) => setEditingUser({...editingUser, password: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            用户类型
                                        </label>
                                        <select
                                            value={editingUser.role}
                                            onChange={(e) => setEditingUser({...editingUser, role: e.target.value as 'user' | 'admin'})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        >
                                            <option value="user">普通用户</option>
                                            <option value="admin">管理员</option>
                                        </select>
                                    </div>
                                    <div className="flex space-x-3 pt-4">
                                        <button
                                            onClick={handleUpdateUser}
                                            className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-200"
                                        >
                                            更新
                                        </button>
                                        <button
                                            onClick={() => setEditingUser(null)}
                                            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition duration-200"
                                        >
                                            取消
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return null;
};

export default LoginSystem;