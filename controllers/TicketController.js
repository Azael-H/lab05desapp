const TicketService = require("../services/TicketService");
const NotificationService = require("../services/NotificationService");

const service = new TicketService();
const notificationService = new NotificationService();

// Crear ticket
exports.create = (req, res, next) => {
  try {
    const ticket = service.createTicket(req.body);
    res.status(201).json(ticket);
  } catch (err) {
    next(err);
  }
};

// Listar tickets (CON PAGINACIÓN)
exports.list = (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const tickets = service.list();

    const start = (page - 1) * limit;
    const end = page * limit;

    const paginated = tickets.slice(start, end);

    res.json({
      page,
      limit,
      total: tickets.length,
      data: paginated
    });
  } catch (err) {
    next(err);
  }
};

// Asignar ticket
exports.assign = (req, res, next) => {
  try {
    const { id } = req.params;
    const { user } = req.body;

    const ticket = service.assignTicket(id, user);

    if (!ticket) {
      const error = new Error("Ticket no encontrado");
      error.status = 404;
      throw error;
    }

    res.json(ticket);
  } catch (err) {
    next(err);
  }
};

// Cambiar estado
exports.changeStatus = (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const ticket = service.changeStatus(id, status);

    if (!ticket) {
      const error = new Error("Ticket no encontrado");
      error.status = 404;
      throw error;
    }

    res.json(ticket);
  } catch (err) {
    next(err);
  }
};

// Eliminar ticket
exports.delete = (req, res, next) => {
  try {
    service.deleteTicket(req.params.id);
    res.json({ message: "Ticket eliminado correctamente" });
  } catch (err) {
    next(err);
  }
};

// 🔔 Obtener notificaciones por ticket
exports.getNotifications = (req, res, next) => {
  try {
    const { id } = req.params;
    const notifications = notificationService.getByTicketId(id);
    res.json(notifications);
  } catch (err) {
    next(err);
  }
};