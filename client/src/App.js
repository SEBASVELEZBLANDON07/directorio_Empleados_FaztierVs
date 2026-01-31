import './App.css';
import { useState, useEffect } from 'react';
import { 
  Container, Table, Button, Modal, Form, Alert, Spinner, OverlayTrigger, Tooltip, Offcanvas, Card, Badge
} from 'react-bootstrap';
import { FaUserPlus, FaEdit, FaTrash, FaEye, FaInfoCircle, FaBars, FaRobot, FaChartLine, FaCogs, FaSearch
} from 'react-icons/fa';

/**
 * funcion para el componente principal de la aplicacion
 */
function App() {
  // Estados para el formulario
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    edad: '',
    pais: '',
    cargo: '',
    anios: '',
    id_tipo_empleado: ''
  });

  // Estados de la aplicación
  const [empleados, setEmpleados] = useState([]);
  const [tiposEmpleado, setTiposEmpleado] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Estados para modales
  const [showFormModal, setShowFormModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showOtroPais, setShowOtroPais] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Lista de países
  const paisesLista = [
    'Colombia',
    'México',
    'Argentina',
    'España',
    'Estados Unidos',
    'Chile',
    'Perú',
    'Venezuela',
    'Ecuador',
    'Brasil',
    'Uruguay',
    'Paraguay',
    'Bolivia',
    'Costa Rica',
    'Panamá',
    'Otro'
  ];

  // Estados para edición y vista
  const [editingEmpleado, setEditingEmpleado] = useState(null);
  const [viewingEmpleado, setViewingEmpleado] = useState(null);
  const [empleadoToDelete, setEmpleadoToDelete] = useState(null);

  // Cargar datos al iniciar
  useEffect(() => {
    cargarDatos();
  }, []);

  // Función para cargar los empleados y tipos
  const cargarDatos = async () => {
    try {
      setLoading(true);
      const [empleadosRes, tiposRes] = await Promise.all([
        fetch('http://localhost:3001/get_empleados'),
        fetch('http://localhost:3001/get_tipos-empleado')
      ]);

      const empleadosData = await empleadosRes.json();
      const tiposData = await tiposRes.json();

      setEmpleados(empleadosData);
      setTiposEmpleado(tiposData);
      setError(null);
    } catch (err) {
      setError('Error al cargar los datos. Verifica que el servidor esté corriendo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Manejar cambios en el formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Manejar cambio de país
    if (name === 'pais' && value === 'Otro') {
      setShowOtroPais(true);
      setFormData(prev => ({
        ...prev,
        [name]: ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Abrir modal para crear empleado
  const handleCreate = () => {
    setFormData({
      nombre: '',
      email: '',
      edad: '',
      pais: '',
      cargo: '',
      anios: '',
      id_tipo_empleado: ''
    });
    setEditingEmpleado(null);
    setShowOtroPais(false);
    setShowFormModal(true);
  };

  // Abrir modal para editar empleado
  const handleEdit = (empleado) => {
    // Verificar si el país está en la lista predefinida
    const paisEnLista = paisesLista.includes(empleado.pais);
    
    setFormData({
      nombre: empleado.nombre,
      email: empleado.email,
      edad: empleado.edad,
      pais: empleado.pais,
      cargo: empleado.cargo,
      anios: empleado.anios,
      id_tipo_empleado: empleado.id_tipo_empleado
    });
    setEditingEmpleado(empleado);
    setShowOtroPais(!paisEnLista);
    setShowFormModal(true);
  };

  // Guardar empleado (crear o actualizar)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingEmpleado 
        ? `http://localhost:3001/put_empleados/${editingEmpleado.id_empleado}`
        : 'http://localhost:3001/post_empleados';
      
      const method = editingEmpleado ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          edad: parseInt(formData.edad),
          anios: parseInt(formData.anios),
          id_tipo_empleado: parseInt(formData.id_tipo_empleado)
        })
      });

      if (response.ok) {
        setSuccess(editingEmpleado 
          ? 'Empleado actualizado correctamente' 
          : 'Empleado creado correctamente'
        );
        setShowFormModal(false);
        cargarDatos();
        
        setTimeout(() => setSuccess(null), 3000);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Error al guardar el empleado');
        setTimeout(() => setError(null), 3000);
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
      setTimeout(() => setError(null), 3000);
      console.error(err);
    }
  };

  // Confirmar eliminación
  const confirmDelete = (empleado) => {
    setEmpleadoToDelete(empleado);
    setShowDeleteModal(true);
  };

  // Eliminar empleado
  const handleDelete = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/delete_empleados/${empleadoToDelete.id_empleado}`,
        { method: 'DELETE' }
      );

      if (response.ok) {
        setSuccess('Empleado eliminado correctamente');
        setShowDeleteModal(false);
        setEmpleadoToDelete(null);
        cargarDatos();
        
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError('Error al eliminar el empleado');
        setTimeout(() => setError(null), 3000);
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
      setTimeout(() => setError(null), 3000);
      console.error(err);
    }
  };

  // Ver detalles de un empleado
  const handleView = (empleado) => {
    setViewingEmpleado(empleado);
    setShowInfoModal(true);
  };

  // Ordenar empleados según coincidencias de búsqueda
  const termino = searchTerm.trim().toLowerCase();
  const empleadosOrdenados = termino
    ? (() => {
        const coincide = (empleado) => {
          const campos = [
            empleado.nombre,
            empleado.email,
            empleado.cargo,
            empleado.nombre_tipo,
            empleado.pais,
            String(empleado.edad ?? ''),
            String(empleado.anios ?? '')
          ];
          return campos.join(' ').toLowerCase().includes(termino);
        };
        const matches = empleados.filter(coincide);
        const rest = empleados.filter((empleado) => !coincide(empleado));
        return [...matches, ...rest];
      })()
    : empleados;

  return (
    <div className="app-container">
      {/* Barra superior */}
      <div className="top-bar">
        <Button 
          variant="link" 
          className="sidebar-toggle"
          onClick={() => setShowSidebar(true)}
        >
          <FaBars size={24} />
        </Button>
        
        <div className="logo-container">
          <img 
            src="/logo.png" 
            alt="FaztierVs" 
            className="app-logo"
          />
          <h1 className="app-title">FaztierVs - Gestión de Empleados</h1>
        </div>
      </div>

      <Container className="main-container">
        {/* Alertas */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError(null)}>
            {error}
          </Alert>
        )}
        
        {success && (
          <Alert variant="success" dismissible onClose={() => setSuccess(null)}>
            {success}
          </Alert>
        )}

        {/* Encabezado con botón de crear */}
        <div className="content-header">
          <h2>Directorio de Empleados</h2>
          <div className="header-actions">
            <div className={`search-box ${searchOpen ? 'open' : ''}`}>
              {searchOpen && (
                <Form.Control
                  type="text"
                  placeholder="Buscar por nombre, email, cargo, país..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                  autoFocus
                />
              )}
              <Button
                variant="secondary"
                className="btn-search"
                onClick={() => {
                  if (searchOpen) {
                    setSearchOpen(false);
                    setSearchTerm('');
                  } else {
                    setSearchOpen(true);
                  }
                }}
              >
                <FaSearch /> {searchOpen ? 'Cerrar' : 'Buscar'}
              </Button>
            </div>
            <OverlayTrigger
              placement="left"
              overlay={<Tooltip>Agregar nuevo empleado</Tooltip>}
            >
              <Button 
                variant="primary" 
                onClick={handleCreate}
                className="btn-create"
              >
                <FaUserPlus /> Nuevo Empleado
              </Button>
            </OverlayTrigger>
          </div>
        </div>

        {/* Tabla de empleados */}
        {loading ? (
          <div className="loading-container">
            <Spinner animation="border" variant="primary" />
            <p>Cargando empleados...</p>
          </div>
        ) : empleados.length === 0 ? (
          <Alert variant="info">
            No hay empleados registrados. ¡Crea el primero!
          </Alert>
        ) : (
          <div className="table-container">
            <Table striped bordered hover responsive className="empleados-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo Electrónico</th>
                  <th>Cargo</th>
                  <th>Profesión</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empleadosOrdenados.map((empleado) => (
                  <tr key={empleado.id_empleado}>
                    <td>{empleado.nombre}</td>
                    <td>{empleado.email}</td>
                    <td>{empleado.cargo}</td>
                    <td>
                      <Badge bg="info">{empleado.nombre_tipo || 'N/A'}</Badge>
                    </td>
                    <td className="text-center action-buttons">
                      <OverlayTrigger
                        placement="top"
                        overlay={<Tooltip>Ver detalles</Tooltip>}
                      >
                        <Button 
                          variant="info" 
                          size="sm"
                          onClick={() => handleView(empleado)}
                        >
                          <FaEye />
                        </Button>
                      </OverlayTrigger>
                      
                      <OverlayTrigger
                        placement="top"
                        overlay={<Tooltip>Editar empleado</Tooltip>}
                      >
                        <Button 
                          variant="warning" 
                          size="sm"
                          onClick={() => handleEdit(empleado)}
                        >
                          <FaEdit />
                        </Button>
                      </OverlayTrigger>
                      
                      <OverlayTrigger
                        placement="top"
                        overlay={<Tooltip>Eliminar empleado</Tooltip>}
                      >
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => confirmDelete(empleado)}
                        >
                          <FaTrash />
                        </Button>
                      </OverlayTrigger>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Container>

      {/* Modal de formulario (Crear/Editar) */}
      <Modal 
        show={showFormModal} 
        onHide={() => setShowFormModal(false)}
        size="lg"
        centered
      >
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title>
            {editingEmpleado ? (
              <>
                <FaEdit /> Editar Empleado
              </>
            ) : (
              <>
                <FaUserPlus /> Crear Nuevo Empleado
              </>
            )}
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre Completo *</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                required
                placeholder="Ej: Sebastina Velez"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Correo Electrónico *</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Ej: sebastina.velez@faztier.com"
              />
            </Form.Group>

            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Edad *</Form.Label>
                  <Form.Control
                    type="number"
                    name="edad"
                    value={formData.edad}
                    onChange={handleInputChange}
                    required
                    min="18"
                    max="100"
                  />
                </Form.Group>
              </div>

              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>País *</Form.Label>
                  {!showOtroPais ? (
                    <Form.Select
                      name="pais"
                      value={formData.pais}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Selecciona un país...</option>
                      {paisesLista.map(pais => (
                        <option key={pais} value={pais}>
                          {pais}
                        </option>
                      ))}
                    </Form.Select>
                  ) : (
                    <>
                      <Form.Control
                        type="text"
                        name="pais"
                        value={formData.pais}
                        onChange={handleInputChange}
                        required
                        placeholder="Escribe el nombre del país"
                      />
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="mt-1 p-0"
                        onClick={() => {
                          setShowOtroPais(false);
                          setFormData(prev => ({ ...prev, pais: '' }));
                        }}
                      >
                        Volver a la lista
                      </Button>
                    </>
                  )}
                </Form.Group>
              </div>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>
                Tipo de Empleado (Puesto General) *
                <OverlayTrigger
                  placement="right"
                  overlay={<Tooltip>Categoría general del empleado en la empresa</Tooltip>}
                >
                  <span className="ms-2">
                    <FaInfoCircle />
                  </span>
                </OverlayTrigger>
              </Form.Label>
              <Form.Select
                name="id_tipo_empleado"
                value={formData.id_tipo_empleado}
                onChange={handleInputChange}
                required
              >
                <option value="">Selecciona un tipo...</option>
                {tiposEmpleado.map(tipo => (
                  <option key={tipo.id_tipo_empleado} value={tipo.id_tipo_empleado}>
                    {tipo.nombre_tipo}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Cargo Específico *
                <OverlayTrigger
                  placement="right"
                  overlay={<Tooltip>Puesto específico dentro de la empresa</Tooltip>}
                >
                  <span className="ms-2">
                    <FaInfoCircle />
                  </span>
                </OverlayTrigger>
              </Form.Label>
              <Form.Control
                type="text"
                name="cargo"
                value={formData.cargo}
                onChange={handleInputChange}
                required
                placeholder="Ej: Desarrollador Full Stack Senior"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Años de Experiencia *</Form.Label>
              <Form.Control
                type="number"
                name="anios"
                value={formData.anios}
                onChange={handleInputChange}
                required
                min="0"
                max="50"
              />
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button 
                variant="secondary" 
                onClick={() => setShowFormModal(false)}
              >
                Cancelar
              </Button>
              <Button variant="primary" type="submit">
                {editingEmpleado ? 'Actualizar Empleado' : 'Crear Empleado'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Modal de información del empleado */}
      <Modal 
        show={showInfoModal} 
        onHide={() => setShowInfoModal(false)}
        centered
      >
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title>
            <FaInfoCircle /> Información del Empleado
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body>
          {viewingEmpleado && (
            <div className="employee-info">
              <Card>
                <Card.Body>
                  <div className="info-row">
                    <strong>Nombre:</strong>
                    <span>{viewingEmpleado.nombre}</span>
                  </div>
                  <div className="info-row">
                    <strong>Correo Electrónico:</strong>
                    <span>{viewingEmpleado.email}</span>
                  </div>
                  <div className="info-row">
                    <strong>Edad:</strong>
                    <span>{viewingEmpleado.edad} años</span>
                  </div>
                  <div className="info-row">
                    <strong>País:</strong>
                    <span>{viewingEmpleado.pais}</span>
                  </div>
                  <div className="info-row">
                    <strong>Tipo de Empleado:</strong>
                    <Badge bg="info">{viewingEmpleado.nombre_tipo || 'N/A'}</Badge>
                  </div>
                  <div className="info-row">
                    <strong>Cargo Específico:</strong>
                    <span>{viewingEmpleado.cargo}</span>
                  </div>
                  <div className="info-row">
                    <strong>Años de Experiencia:</strong>
                    <span>{viewingEmpleado.anios} años</span>
                  </div>
                  <div className="info-row">
                    <strong>Fecha de Registro:</strong>
                    <span>
                      {new Date(viewingEmpleado.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  {viewingEmpleado.tipo_descripcion && (
                    <div className="info-row">
                      <strong>Descripción del Tipo:</strong>
                      <span className="text-muted">{viewingEmpleado.tipo_descripcion}</span>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </div>
          )}
        </Modal.Body>
      </Modal>

      {/* Modal de confirmación de eliminación */}
      <Modal 
        show={showDeleteModal} 
        onHide={() => setShowDeleteModal(false)}
        centered
      >
        <Modal.Header closeButton className="modal-header-danger">
          <Modal.Title>
            <FaTrash /> Confirmar Eliminación
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body>
          {empleadoToDelete && (
            <p>
              ¿Estás seguro de que deseas eliminar al empleado{' '}
              <strong>{empleadoToDelete.nombre}</strong>?
              <br />
              <span className="text-muted">Esta acción no se puede deshacer.</span>
            </p>
          )}
        </Modal.Body>
        
        <Modal.Footer>
          <Button 
            variant="secondary" 
            onClick={() => setShowDeleteModal(false)}
          >
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Panel lateral con información de la empresa */}
      <Offcanvas 
        show={showSidebar} 
        onHide={() => setShowSidebar(false)}
        placement="start"
      >
        <Offcanvas.Header closeButton className="sidebar-header">
          <Offcanvas.Title>
            <img 
              src="/logo.png" 
              alt="FaztierVs" 
              className="sidebar-logo"
            />
            FaztierVs
          </Offcanvas.Title>
        </Offcanvas.Header>
        
        <Offcanvas.Body>
          <div className="company-info">
            <h5>Sobre Nosotros</h5>
            <p className="company-description">
              Somos una startup dedicada a las soluciones tecnológicas, 
              ofreciendo tanto servicios generales como soluciones a la medida.
            </p>

            <div className="service-item">
              <FaCogs className="service-icon" />
              <div>
                <h6>Integración de Software</h6>
                <p>Soluciones tecnológicas integradas</p>
              </div>
            </div>

            <div className="service-item">
              <FaChartLine className="service-icon" />
              <div>
                <h6>Automatización</h6>
                <p>Optimización de procesos empresariales</p>
              </div>
            </div>

            <div className="service-item">
              <FaRobot className="service-icon" />
              <div>
                <h6>Inteligencia Artificial</h6>
                <p>Modelos de IA, analíticas y algoritmos</p>
              </div>
            </div>

            <div className="mt-4">
              <Badge bg="primary" className="w-100 p-2">
                Innovación Tecnológica
              </Badge>
            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
}

export default App;
