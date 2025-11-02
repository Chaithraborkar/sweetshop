// frontend/src/components/SweetCard.tsx

import React from 'react';

interface Sweet {
    id: string;
    name: string;
    category: string;
    price: number;
    quantity: number;
}

interface SweetCardProps {
    sweet: Sweet;
    onPurchase: (sweetId: string) => void;
    isAdmin: boolean;
    onDelete?: (sweetId: string) => void; 
}

// Co-authored-by: AI Tool Name <AI@users.noreply.github.com>
const SweetCard: React.FC<SweetCardProps> = ({ sweet, onPurchase, isAdmin, onDelete }) => {
    
    const isOutOfStock = sweet.quantity === 0;

    const handlePurchase = () => {
        if (!isOutOfStock) {
            onPurchase(sweet.id);
        }
    };

    return (
        <div style={{ 
            border: '1px solid #ccc', 
            borderRadius: '8px', 
            padding: '15px', 
            margin: '10px', 
            width: '250px' 
        }}>
            <h3>{sweet.name}</h3>
            <p><strong>Category:</strong> {sweet.category}</p>
            <p><strong>Price:</strong> ${sweet.price.toFixed(2)}</p>
            <p style={{ color: isOutOfStock ? 'red' : 'green' }}>
                **Stock:** {isOutOfStock ? 'Out of Stock' : sweet.quantity}
            </p>

            {/* Purchase button functionality  */}
            <button 
                onClick={handlePurchase} 
                disabled={isOutOfStock}
                style={{ cursor: isOutOfStock ? 'not-allowed' : 'pointer' }}
            >
                {isOutOfStock ? 'Sold Out' : 'Purchase'}
            </button>
            
            {/* Admin Functionality  */}
            {isAdmin && onDelete && (
                <button 
                    onClick={() => onDelete(sweet.id)}
                    style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}
                >
                    Delete
                </button>
            )}
        </div>
    );
};

export default SweetCard;