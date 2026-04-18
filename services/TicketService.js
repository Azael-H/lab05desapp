const { v4: uuidv4 } = require("uuid");
const TicketRepository = require("../repositories/TicketRepository");
const NotificationService = require("./NotificationService");

class TicketService {
  constructor() {
    this.repo = new TicketRepository();
    this.notificationService = new NotificationService();
  }

  createTicket(data) {
    const ticket = {
      id: uuidv4(),
      title: data.title,
      description: data.description,
      status: "nuevo",
      priority: data.priority || "medium",
      assignedUser: null
    };

    this.repo.save(ticket);
    this.notificationService.create("email", `Nuevo ticket creado: ${ticket.title}`, ticket.id);

    return ticket;
  }

  assignTicket(id, user) {
    return this.repo.update(id, { assignedUser: user });
  }

  changeStatus(id, status) {
    return this.repo.update(id, { status });
  }

  list() {
    return this.repo.findAll();
  }

  deleteTicket(id) {
    const deleted = this.repo.delete(id);
    if (!deleted) throw new Error("No encontrado");
    return true;
  }
}

module.exports = TicketService;