const exp = require('express');
const cors = require('cors');
const db = require('./db');

const app = exp();

app.use(cors());
app.use(exp.json());

/**
 * Obtener todos los tipos de empleado
 */
app.get('/get_tipos-empleado', (req, res) => {
    console.log('Consultando tipos de empleado');
    const sql = 'SELECT * FROM tipo_empleado ORDER BY nombre_tipo';

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error al consultar tipos:', err);
            return res.status(500).json({ error: 'Error al consultar los tipos de empleado' });
        }
        return res.json(results);
    });
});

/**
 * Obtener todos los empleados con información de tipo
 */
app.get('/get_empleados', (req, res) => {
    console.log('Consultando empleados');
    const sql = `
        SELECT 
            e.id_empleado,
            e.nombre,
            e.email,
            e.edad,
            e.pais,
            e.cargo,
            e.anios,
            e.created_at,
            e.id_tipo_empleado,
            t.nombre_tipo,
            t.descripcion as tipo_descripcion
        FROM empleados e
        LEFT JOIN tipo_empleado t ON e.id_tipo_empleado = t.id_tipo_empleado
        ORDER BY e.created_at DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error al consultar empleados:', err);
            return res.status(500).json({ error: 'Error al consultar los empleados' });
        }
        return res.json(results);
    });
});

/**
 * Obtener un empleado específico por ID
 */
app.get('/get_empleados/:id_empleado', (req, res) => {
    console.log('Consultando empleado por ID');
    const { id_empleado } = req.params;

    const sql = `
        SELECT 
            e.id_empleado,
            e.nombre,
            e.email,
            e.edad,
            e.pais,
            e.cargo,
            e.anios,
            e.created_at,
            e.id_tipo_empleado,
            t.nombre_tipo,
            t.descripcion as tipo_descripcion
        FROM empleados e
        LEFT JOIN tipo_empleado t ON e.id_tipo_empleado = t.id_tipo_empleado
        WHERE e.id_empleado = ?
    `;

    db.query(sql, [id_empleado], (err, result) => {
        if (err) {
            console.error('Error al consultar empleado:', err);
            return res.status(500).json({ error: 'Error al consultar el empleado' });
        }
        if (result.length === 0) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        return res.json(result[0]);
    });
});

/**
 * Crear un nuevo empleado
 */
app.post('/post_empleados', (req, res) => {
    console.log('Insertando nuevo empleado');
    const { nombre, email, edad, pais, cargo, anios, id_tipo_empleado } = req.body;

    if (!nombre || !email || !edad || !pais || !cargo || !anios || !id_tipo_empleado) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const sql = `
        INSERT INTO empleados 
        (nombre, email, edad, pais, cargo, anios, id_tipo_empleado) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [nombre, email, edad, pais, cargo, anios, id_tipo_empleado], (err, result) => {
        if (err) {
            console.error('Error al insertar empleado:', err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'El email ya está registrado' });
            }
            return res.status(500).json({ error: 'Error al crear el empleado' });
        }
        return res.status(201).json({
            message: 'Empleado creado correctamente',
            id_empleado: result.insertId,
            nombre,
            email,
            edad,
            pais,
            cargo,
            anios,
            id_tipo_empleado
        });
    });
});

/**
 * Actualizar un empleado existente
 */
app.put('/put_empleados/:id_empleado', (req, res) => {
    console.log('Actualizando empleado');
    const { id_empleado } = req.params;
    const { nombre, email, edad, pais, cargo, anios, id_tipo_empleado } = req.body;

    if (!nombre || !email || !edad || !pais || !cargo || !anios || !id_tipo_empleado) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const sql = `
        UPDATE empleados 
        SET nombre = ?, email = ?, edad = ?, pais = ?, cargo = ?, anios = ?, id_tipo_empleado = ?
        WHERE id_empleado = ?
    `;

    db.query(sql, [nombre, email, edad, pais, cargo, anios, id_tipo_empleado, id_empleado], (err, result) => {
        if (err) {
            console.error('Error al actualizar empleado:', err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'El email ya está registrado' });
            }
            return res.status(500).json({ error: 'Error al actualizar el empleado' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        return res.json({ message: 'Empleado actualizado correctamente' });
    });
});

/**
 * Eliminar un empleado
 */
app.delete('/delete_empleados/:id_empleado', (req, res) => {
    console.log('Eliminando empleado');
    const { id_empleado } = req.params;

    const sql = 'DELETE FROM empleados WHERE id_empleado = ?';

    db.query(sql, [id_empleado], (err, result) => {
        if (err) {
            console.error('Error al eliminar empleado:', err);
            return res.status(500).json({ error: 'Error al eliminar el empleado' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        return res.json({ message: 'Empleado eliminado correctamente' });
    });
});


/**
 * servidor escuchando en el puerto 3001
 * */
app.listen(3001, () => {
    console.log('Servidor corriendo en puerto 3001');
});

