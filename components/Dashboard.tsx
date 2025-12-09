
import React, { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import Card from './Card';
import { INITIAL_MOTORS } from '../constants';
import { MotorStatus } from '../types';
import { MotorIcon, CheckCircleIcon, ClockIcon, WrenchIcon } from './icons/Icons';

const Dashboard: React.FC = () => {
    const stats = useMemo(() => {
        const total = INITIAL_MOTORS.length;
        const available = INITIAL_MOTORS.filter(m => m.status === MotorStatus.AVAILABLE).length;
        const rented = INITIAL_MOTORS.filter(m => m.status === MotorStatus.RENTED).length;
        const maintenance = INITIAL_MOTORS.filter(m => m.status === MotorStatus.MAINTENANCE).length;
        return { total, available, rented, maintenance };
    }, []);

    const pieData = [
        { name: 'Tersedia', value: stats.available },
        { name: 'Disewa', value: stats.rented },
        { name: 'Perawatan', value: stats.maintenance },
    ];

    const COLORS = ['#34D399', '#F59E0B', '#EF4444'];

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card 
                    title="Total Motor" 
                    value={stats.total} 
                    icon={<MotorIcon className="w-8 h-8"/>}
                />
                <Card 
                    title="Tersedia" 
                    value={stats.available} 
                    icon={<CheckCircleIcon className="w-8 h-8 text-green-500"/>}
                />
                <Card 
                    title="Disewa" 
                    value={stats.rented} 
                    icon={<ClockIcon className="w-8 h-8 text-yellow-500"/>}
                />
                <Card 
                    title="Dalam Perawatan" 
                    value={stats.maintenance} 
                    icon={<WrenchIcon className="w-8 h-8 text-red-500"/>}
                />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Distribusi Status Armada</h3>
                <div style={{ width: '100%', height: 400 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={150}
                                fill="#8884d8"
                                dataKey="value"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value, name) => [`${value} unit`, name]} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
