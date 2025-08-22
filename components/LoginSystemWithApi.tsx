// components/LoginSystemWithAPI.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { userAPI, User as APIUser, LoginRequest, RegisterRequest } from '../lib/api';

// 类型适配器 - 将API类型适配为组件需要的类型
interface UserType {
    id: number;
    username: string;
    password?: string;
    role: 'user' | 'admin'; // 组件使用的是小写
}

// 类型转换函数
const convertAPIUserToComponent = (apiUser: APIUser): UserType => ({
    id: apiUser.id,
    username: apiUser.username,
    password: apiUser.password,
    role: apiUser.role.toLowerCase() as 'user' | 'admin'
});

const convertComponentUserToAPI = (componentUser: Partial<UserType>): Partial<APIUser> => ({
    id: componentUser.id,
    username: componentUser.username,
    password: componentUser.password,
    role: componentUser.role?.toUpperCase() as 'USER' | 'ADMIN'
});

interface Props {
    // 可以接收原始 LoginSystem 的 props，如果有的话
}

const LoginSystemWithAPI: React.FC<Props> = () => {
    // 状态管理 - 复制原有组件的状态结构
    const [currentView, setCurrentView] = useState<'login' | 'register' | 'userDashboard' | 'adminDashboard'>('login');
    const [currentUser, setCurrentUser] = useState<UserType | null>(null);
    const [loginForm, setLoginForm] = useState({ username: '', password: '' });
    const [registerForm, setRegisterForm] = useState({
        username: '',
        password: '',
        role: 'user' as 'user' | 'admin'
    });
    const [editingUser, setEditingUser] = useState<UserType | null>(null);
    const [message, setMessage] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [users, setUsers] = useState<UserType[]>([]);

    // API 集成的业务逻辑函数
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const credentials: LoginRequest = {
                username: loginForm.username,
                password: loginForm.password
            };

            const response = await userAPI.login(credentials);

            if (response.success) {
                const user = convertAPIUserToComponent(response.data);
                setCurrentUser(user);
                setCurrentView(user.role === 'admin' ? 'adminDashboard' : 'userDashboard');
                setMessage('登录成功！');
                setLoginForm({ username: '', password: '' });

                // 如果是管理员，预加载用户列表
                if (user.role === 'admin') {
                    await loadUsers();
                }
            } else {
                setMessage(response.message || '登录失败');
            }
        } catch (error: any) {
            console.error('Login error:', error);
            setMessage(
                error.response?.data?.message ||
                error.message ||
                '网络错误，请检查服务器连接'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const userData: RegisterRequest = {
                username: registerForm.username,
                password: registerForm.password,
                role: registerForm.role.toUpperCase() as 'USER' | 'ADMIN'
            };

            const response = await userAPI.register(userData);

            if (response.success) {
                setMessage('注册成功！可以返回登录了');
                setRegisterForm({ username: '', password: '', role: 'user' });

                // 如果当前是管理员在管理页面，刷新用户列表
                if (currentUser?.role === 'admin' && currentView === 'adminDashboard') {
                    await loadUsers();
                }
            } else {
                setMessage(response.message || '注册失败');
            }
        } catch (error: any) {
            console.error('Register error:', error);
            setMessage(
                error.response?.data?.message ||
                error.message ||
                '注册失败，请检查输入信息'
            );
        } finally {
            setLoading(false);
        }
    };

    const loadUsers = async () => {
        try {
            setLoading(true);
            const response = await userAPI.getAllUsers();

            if (response.success) {
                const convertedUsers = response.data.map(convertAPIUserToComponent);
                setUsers(convertedUsers);
            } else {
                setMessage(response.message || '获取用户列表失败');
            }
        } catch (error: any) {
            console.error('Load users error:', error);
            setMessage(
                error.response?.data?.message ||
                error.message ||
                '获取用户列表失败'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId: number) => {
        if (!window.confirm('确定要删除这个用户吗？')) {
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            const response = await userAPI.deleteUser(userId);

            if (response.success) {
                setMessage('用户删除成功');
                await loadUsers(); // 重新加载用户列表
            } else {
                setMessage(response.message || '删除用户失败');
            }
        } catch (error: any) {
            console.error('Delete user error:', error);
            setMessage(
                error.response?.data?.message ||
                error.message ||
                '删除用户失败'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleEditUser = (user: UserType) => {
        setEditingUser({ ...user });
    };

    const handleUpdateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingUser) return;

        setLoading(true);
        setMessage('');

        try {
            const updateData = convertComponentUserToAPI(editingUser);
            const response = await userAPI.updateUser(editingUser.id, updateData);

            if (response.success) {
                setMessage('用户信息更新成功');
                setEditingUser(null);
                await loadUsers(); // 重新加载用户列表
            } else {
                setMessage(response.message || '更新用户失败');
            }
        } catch (error: any) {
            console.error('Update user error:', error);
            setMessage(
                error.response?.data?.message ||
                error.message ||
                '更新用户失败'
            );
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setCurrentUser(null);
        setCurrentView('login');
        setUsers([]);
        setMessage('已退出登录');
        setLoginForm({ username: '', password: '' });
        setRegisterForm({ username: '', password: '', role: 'user' });
    };

    // 在这里插入原始 LoginSystem 组件的所有 UI 代码
    // 只需要替换事件处理函数为上面定义的 API 集成版本

    // 为了演示，我们简化展示关键的登录表单部分
    if (currentView === 'login') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="mx-auto w-12 h-12 mb-4 bg-indigo-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-xl">🔐</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">用户登录系统</h1>
                        <p className="text-sm text-gray-500 mt-2">使用独立 API 连接</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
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
                                disabled={loading}
                                placeholder="请输入用户名"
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
                                disabled={loading}
                                placeholder="请输入密码"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? '登录中...' : '登录'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => {setCurrentView('register'); setMessage('');}}
                            className="text-indigo-600 hover:text-indigo-800 text-sm"
                            disabled={loading}
                        >
                            没有账户？点击注册
                        </button>
                    </div>

                    {/* API 连接状态指示 */}
                    <div className="mt-4 p-2 bg-gray-50 rounded text-xs text-gray-600 text-center">
                        API 端点: {process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api'}
                    </div>

                    {/* 消息显示 */}
                    {message && (
                        <div className={`mt-4 p-3 border-l-4 rounded ${
                            message.includes('成功') || message.includes('登录成功')
                                ? 'bg-green-50 border-green-400 text-green-700'
                                : 'bg-red-50 border-red-400 text-red-700'
                        }`}>
                            {message}
                        </div>
                    )}

                    {/* 开发测试信息 */}
                    <div className="mt-6 p-3 bg-blue-50 rounded text-xs">
                        <p className="font-medium text-blue-800 mb-1">API 连接测试:</p>
                        <p className="text-blue-600">确保后端服务运行在 http://localhost:8080</p>
                        <p className="text-blue-600">可以尝试任意用户名密码测试连接</p>
                    </div>
                </div>
            </div>
        );
    }

    // 这里可以继续添加其他视图...
    // 注册页面、用户仪表板、管理员仪表板等

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="text-center">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                    视图开发中: {currentView}
                </h2>
                <p className="text-gray-600 mb-4">当前用户: {currentUser?.username || '未登录'}</p>
                <button
                    onClick={logout}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                    返回登录
                </button>
            </div>
        </div>
    );
};

export default LoginSystemWithAPI;