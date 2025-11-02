// frontend/src/components/AdminForm.tsx

import React, { useState, useEffect } from 'react';
import { addSweet, updateSweet, restockSweet, fetchSweets } from '../api/sweets'; // Assuming you added restockSweet to api/sweets.ts

interface Sweet {
    id: string;
    name: string;
    category: string;
    price: number;
    quantity: number;
}

interface AdminFormProps {
    onUpdate: () => void; // Function to trigger dashboard refresh
}

const initialFormState: Omit<Sweet, 'id'> = {
    name: '',
    category: '',
    price: 0,
    quantity: 0
};

// Co-authored-by: AI Tool Name <AI@users.noreply.github.com>
const AdminForm: React.FC<AdminFormProps> = ({ onUpdate }) => {
    const [formData, setFormData] = useState(initialFormState);
    const [sweetsList, setSweetsList] = useState<Sweet[]>([]);
    const [selectedSweetId, setSelectedSweetId] = useState('');
    const [restockQuantity, setRestockQuantity] = useState(0);
    const [isEditMode, setIsEditMode] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Load the list of sweets for the Edit/Restock dropdown
        const loadList = async () => {
            try {
                const list = await fetchSweets();
                setSweetsList(list);
            } catch (error) {
                console.error("Failed to load sweets list for admin form:", error);
            }
        };
        loadList();
    }, [onUpdate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) : value
        }));
    };

    const handleSelectSweet = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const id = e.target.value;
        setSelectedSweetId(id);
        const sweetToEdit = sweetsList.find(s => s.id === id);
        
        if (sweetToEdit) {
            setFormData(sweetToEdit);
            setIsEditMode(true);
        } else {
            setFormData(initialFormState);
            setIsEditMode(false);
        }
    };

    const handleAddUpdateSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        try {
            if (isEditMode) {
                // Update sweet (PUT)
                await updateSweet(selectedSweetId, formData);
                setMessage(`Sweet "${formData.name}" updated successfully.`);
            } else {
                // Add new sweet (POST)
                await addSweet(formData);
                setMessage(`Sweet "${formData.name}" added successfully.`);
            }
            setFormData(initialFormState);
            setIsEditMode(false);
            setSelectedSweetId('');
            onUpdate(); // Refresh the dashboard and dropdown list
        } catch (error) {
            setMessage(`Operation failed: ${error.message}`);
        }
    };
    
    const handleRestockSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        if (!selectedSweetId || restockQuantity <= 0) {
            setMessage("Please select a sweet and enter a positive quantity.");
            return;
        }

        try {
            // Restock sweet (POST /restock)
            await restockSweet(selectedSweetId, restockQuantity);
            setMessage(`Restocked ${restockQuantity} units of ${formData.name} successfully.`);
            setRestockQuantity(0);
            onUpdate(); // Refresh the dashboard and dropdown list
        } catch (error) {
            setMessage(`Restock failed: ${error.message}`);
        }
    };

    return (
        <div style={{ margin: '30px', padding: '20px', border: '2px solid #333', borderRadius: '10px' }}>
            <h3>🍬 {isEditMode ? `Edit Sweet: ${formData.name}` : 'Add New Sweet'}</h3>
            <p style={{ color: message.includes('failed') ? 'red' : 'green' }}>{message}</p>

            {/* Form for Add/Update */}
            <form onSubmit={handleAddUpdateSubmit}>
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} required />
                <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required step="0.01" />
                <input type="number" name="quantity" placeholder="Initial Quantity" value={formData.quantity} onChange={handleChange} required min="0" />
                <button type="submit" style={{ marginLeft: '10px' }}>{isEditMode ? 'Update Sweet' : 'Add Sweet'}</button>
                {isEditMode && <button type="button" onClick={() => { setIsEditMode(false); setFormData(initialFormState); }} style={{ marginLeft: '10px' }}>Cancel Edit</button>}
            </form>

            <hr style={{ margin: '20px 0' }} />

            {/* UI for Edit/Restock Selection */}
            <h3>📦 Select Sweet for Edit or Restock</h3>
            <select value={selectedSweetId} onChange={handleSelectSweet} style={{ padding: '8px' }}>
                <option value="">-- Select a Sweet --</option>
                {sweetsList.map(sweet => (
                    <option key={sweet.id} value={sweet.id}>
                        {sweet.name} (Stock: {sweet.quantity})
                    </option>
                ))}
            </select>

            {/* Form for Restock */}
            {selectedSweetId && (
                <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #aaa', borderRadius: '5px' }}>
                    <h4>Restock Inventory</h4>
                    <form onSubmit={handleRestockSubmit}>
                        <input 
                            type="number" 
                            placeholder="Restock Quantity" 
                            value={restockQuantity} 
                            onChange={(e) => setRestockQuantity(parseInt(e.target.value) || 0)} 
                            min="1" 
                            required 
                        />
                        <button type="submit" style={{ marginLeft: '10px' }}>Restock Sweet</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminForm;