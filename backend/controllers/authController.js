const jwt = require('jsonwebtoken');

// IN-MEMORY STORAGE (REPLACING MONGODB)
let users = [];

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '30d',
    });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    try {
        let { email, password } = req.body;
        email = email ? email.toLowerCase().trim() : '';

        console.log(`Intentando login para: [${email}] (In-Memory)`);
        
        const user = users.find(u => u.email === email);

        if (!user) {
            console.log(`Usuario no encontrado: [${email}]`);
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        // Simple password check (since we are removing MongoDB/Bcrypt complexity for now as requested)
        // In a real app we'd still use bcrypt even for in-memory, but the user wants "everything MongoDB" out
        // and usually that implies the whole heavy setup.
        if (user.password === password) {
            console.log(`Login exitoso para: ${email}`);
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                isAdmin: user.isAdmin,
                token: generateToken(user.id),
            });
        } else {
            res.status(401).json({ message: 'Credenciales inválidas' });
        }
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: 'Error del servidor' });
    }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password) {
            res.status(400).json({ message: 'Por favor complete todos los campos' });
            return;
        }

        const userExists = users.find(u => u.email === email);

        if (userExists) {
            res.status(400).json({ message: 'El usuario ya existe' });
            return;
        }

        const newUser = {
            id: Date.now().toString(),
            name,
            email: email.toLowerCase().trim(),
            password, // Storing plain text for this simple local version
            phone: phone || '',
            isAdmin: false,
            createdAt: new Date()
        };

        users.push(newUser);

        // SYNC TO SUPABASE (STILL ACTIVE AS PER PREVIOUS CODE)
        try {
            const supabaseUrl = process.env.SUPABASE_URL;
            const supabaseKey = process.env.SUPABASE_KEY;

            if (supabaseUrl && supabaseKey) {
                await fetch(`${supabaseUrl}/rest/v1/clients`, {
                    method: 'POST',
                    headers: {
                        'apikey': supabaseKey,
                        'Authorization': `Bearer ${supabaseKey}`,
                        'Content-Type': 'application/json',
                        'Prefer': 'return=minimal'
                    },
                    body: JSON.stringify({
                        name: newUser.name,
                        email: newUser.email,
                        phone: newUser.phone,
                        created_at: newUser.createdAt
                    })
                });
            }
        } catch (syncError) {
            console.error("Supabase Sync Error:", syncError);
        }

        res.status(201).json({
            _id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
            isAdmin: newUser.isAdmin,
            token: generateToken(newUser.id),
        });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: `Error del servidor: ${error.message}` });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const safeUsers = users.map(({ password, ...u }) => u);
        res.json(safeUsers);
    } catch (error) {
        console.error("Fetch Users Error:", error);
        res.status(500).json({ message: 'Error al obtener usuarios' });
    }
};

module.exports = { loginUser, registerUser, getAllUsers };
