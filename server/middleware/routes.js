export function internalDatabaseError(response, err) {
    console.error(err);
    response.status(500).json({ error: 'An internal database error occured.' });
} 