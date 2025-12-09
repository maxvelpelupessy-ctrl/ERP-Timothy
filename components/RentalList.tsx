
import React, { useState, useRef, useCallback } from 'react';
import { INITIAL_RENTALS } from '../constants';
import type { Rental } from '../types';
import { RentalStatus } from '../types';
import { UploadIcon } from './icons/Icons';

const getStatusBadge = (status: RentalStatus) => {
    switch (status) {
        case RentalStatus.ONGOING:
            return 'bg-blue-100 text-blue-800';
        case RentalStatus.COMPLETED:
            return 'bg-green-100 text-green-800';
        case RentalStatus.UPCOMING:
            return 'bg-yellow-100 text-yellow-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

const RentalList: React.FC = () => {
    const [rentals, setRentals] = useState<Rental[]>(INITIAL_RENTALS);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result as string;
            if (!text) {
                alert('File is empty or could not be read.');
                return;
            }
            parseAndImportCSV(text);
        };
        reader.onerror = () => {
            alert('Error reading file.');
        };
        reader.readAsText(file);
        
        // Reset file input value to allow re-uploading the same file
        event.target.value = '';
    }, []);
    
    const parseAndImportCSV = useCallback((csvText: string) => {
        const lines = csvText.trim().split(/\r?\n/);
        if (lines.length < 2) {
            alert('CSV must have a header and at least one data row.');
            return;
        }

        const headerLine = lines.shift()?.toLowerCase().split(',').map(h => h.trim().replace(/"/g, ''));
        if (!headerLine) {
            alert('Invalid CSV header.');
            return;
        }
        
        const keyMap: { [key: string]: keyof Rental } = {
          'customer name': 'customerName',
          'customername': 'customerName',
          'no telp': 'customerPhone',
          'customerphone': 'customerPhone',
          'motor id': 'motorId',
          'motorid': 'motorId',
          'motor name': 'motorName',
          'motorname': 'motorName',
          'start date': 'startDate',
          'startdate': 'startDate',
          'end date': 'endDate',
          'enddate': 'endDate',
          'total price': 'totalPrice',
          'totalprice': 'totalPrice',
          'status': 'status',
        };

        const newRentals: Rental[] = [];
        let errors = 0;

        lines.forEach((line, index) => {
            if (!line.trim()) return;
            const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
            const rentalData: Partial<Rental> = {};

            headerLine.forEach((header, i) => {
                const mappedKey = keyMap[header];
                if (mappedKey) {
                    const value = values[i];
                    if (mappedKey === 'totalPrice') {
                        (rentalData[mappedKey] as any) = parseInt(value, 10) || 0;
                    } else if (mappedKey === 'status') {
                         const statusValue = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
                         if (Object.values(RentalStatus).includes(statusValue as RentalStatus)) {
                             rentalData[mappedKey] = statusValue as RentalStatus;
                         }
                    } else {
                         (rentalData[mappedKey] as any) = value;
                    }
                }
            });

            if (rentalData.customerName && rentalData.motorId && rentalData.startDate && rentalData.endDate && rentalData.status) {
                newRentals.push({
                    id: `R${Date.now() + index}`,
                    ...rentalData
                } as Rental);
            } else {
                errors++;
                console.warn(`Skipping invalid row ${index + 2}:`, line);
            }
        });
        
        if (newRentals.length > 0) {
            setRentals(prev => [...newRentals, ...prev]);
            alert(`Successfully imported ${newRentals.length} rentals.${errors > 0 ? ` ${errors} rows were skipped due to missing data.` : ''}`);
        } else {
            alert('No valid rental data found in the file.');
        }

    }, []);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">Daftar Transaksi Sewa</h3>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".csv"
                    className="hidden"
                />
                <button
                    onClick={handleImportClick}
                    className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                    <UploadIcon className="w-5 h-5 mr-2" />
                    Import from CSV
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No.</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Motor</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal Sewa</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Harga</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {rentals.map((rental, index) => (
                            <tr key={rental.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{rental.no || index + 1}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{rental.customerName}</div>
                                    <div className="text-sm text-gray-500">{rental.customerPhone}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{rental.motorName}</div>
                                    <div className="text-sm text-gray-500">ID: {rental.motorId}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(rental.startDate).toLocaleDateString('id-ID')} - {new Date(rental.endDate).toLocaleDateString('id-ID')}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">Rp {rental.totalPrice.toLocaleString('id-ID')}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(rental.status)}`}>
                                        {rental.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RentalList;
