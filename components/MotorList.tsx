
import React, { useState, useCallback } from 'react';
import { INITIAL_MOTORS } from '../constants';
import type { Motor } from '../types';
import { MotorStatus } from '../types';
import MotorModal from './MotorModal';
import { PencilIcon, TrashIcon, PlusIcon } from './icons/Icons';

const getStatusBadge = (status: MotorStatus) => {
    switch (status) {
        case MotorStatus.AVAILABLE:
            return 'bg-green-100 text-green-800';
        case MotorStatus.RENTED:
            return 'bg-yellow-100 text-yellow-800';
        case MotorStatus.MAINTENANCE:
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

const MotorList: React.FC = () => {
    const [motors, setMotors] = useState<Motor[]>(INITIAL_MOTORS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMotor, setEditingMotor] = useState<Motor | null>(null);

    const handleOpenModal = useCallback((motor: Motor | null) => {
        setEditingMotor(motor);
        setIsModalOpen(true);
    }, []);

    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false);
        setEditingMotor(null);
    }, []);

    const handleSaveMotor = useCallback((motorToSave: Motor) => {
        if (editingMotor) {
            setMotors(motors.map(m => m.id === motorToSave.id ? motorToSave : m));
        } else {
            const newMotor = { ...motorToSave, id: `M${Date.now()}` };
            setMotors([newMotor, ...motors]);
        }
        handleCloseModal();
    }, [motors, editingMotor, handleCloseModal]);

    const handleDeleteMotor = useCallback((motorId: string) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus motor ini?')) {
            setMotors(motors.filter(m => m.id !== motorId));
        }
    }, [motors]);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">Daftar Motor</h3>
                <button
                    onClick={() => handleOpenModal(null)}
                    className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Tambah Motor
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Motor</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No. Polisi</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harga/Hari</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {motors.map((motor) => (
                            <tr key={motor.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-10 w-10">
                                            <img className="h-10 w-10 rounded-full object-cover" src={motor.imageUrl} alt={motor.name} />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-gray-900">{motor.name}</div>
                                            <div className="text-sm text-gray-500">{motor.brand} / {motor.year}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{motor.plateNumber}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Rp {motor.price.daily.toLocaleString('id-ID')}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(motor.status)}`}>
                                        {motor.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="flex items-center space-x-4">
                                        <button onClick={() => handleOpenModal(motor)} className="text-blue-600 hover:text-blue-900">
                                            <PencilIcon className="w-5 h-5"/>
                                        </button>
                                        <button onClick={() => handleDeleteMotor(motor.id)} className="text-red-600 hover:text-red-900">
                                            <TrashIcon className="w-5 h-5"/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <MotorModal
                    motor={editingMotor}
                    onSave={handleSaveMotor}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};

export default MotorList;
