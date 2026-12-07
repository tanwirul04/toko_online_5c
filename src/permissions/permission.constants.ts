// Daftar action dan subject yang benar-benar dikenal backend.
// Database mengatur siapa yang boleh, tapi nilai yang valid tetap ditentukan di sini.
export const PERMISSION_ACTIONS = ['create', 'read', 'update', 'delete', 'manage'] as const;

export const PERMISSION_SUBJECTS = [
    'Product',
    'Category',
    'Customer',
    'Order',
    'OrderItem',
    'Payment',
    'User',
    'Role',
    'Permission',
] as const;

// satu-satunya placeholder yang boleh dipakai di conditions
export const ALLOWED_PLACEHOLDERS = ['$user.id'] as const;