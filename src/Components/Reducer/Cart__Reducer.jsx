export function cartReducer(state, action) {
    
    switch (action.type) {
        case 'ADD_TO_CART': {
            const product = action.payload;
            const cart = [...state];
            
            const existing = cart.find(item => item.id === product.id);

            if (existing) {
                existing.qty += product.qty || 1;
            } else {
                cart.push({ ...product, qty: product.qty || 1 });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            return cart;
        }
        case 'REMOVE_FROM_CART': {
            const id = action.payload;
        
            const updated = [...state].filter(item => item.id !== id); 
            localStorage.setItem('cart', JSON.stringify(updated));
            return updated;
            
        }
        case 'INIT_CART': {
            const stored = localStorage.getItem('cart');
    
            if (stored) {
                return JSON.parse(stored);
            }
        }
        default:
            return state;
    }
}
    