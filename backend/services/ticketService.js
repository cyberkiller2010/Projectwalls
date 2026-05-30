const { db } = require('../config/firebase');
const Ticket = require('../models/Ticket');

class TicketService {
  static async generateTicket(ticketData) {
    try {
      const ticketNumber = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      const ticket = await Ticket.create({
        ...ticketData,
        ticketNumber,
        generatedAt: new Date(),
        status: 'active',
      });

      return ticket;
    } catch (error) {
      throw error;
    }
  }

  static async validateTicket(ticketId) {
    try {
      const ticket = await Ticket.getById(ticketId);
      return ticket && ticket.status === 'active';
    } catch (error) {
      throw error;
    }
  }

  static async cancelTicket(ticketId) {
    try {
      await Ticket.update(ticketId, { status: 'cancelled' });
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = TicketService;
