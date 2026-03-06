import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:4200',
    credentials: true,
  },
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('ping')
  handlePing(client: Socket): void {
    client.emit('pong', { time: Date.now() });
  }

  emit(event: string, data: unknown) {
    this.server.emit(event, data);
  }

  // Domain events
  emitClasseChange(action: 'created' | 'updated' | 'deleted', payload: unknown) {
    this.server.emit('classe:' + action, payload);
  }

  emitEleveChange(action: 'created' | 'updated' | 'deleted', payload: unknown) {
    this.server.emit('eleve:' + action, payload);
  }

  emitMatiereChange(action: 'created' | 'updated' | 'deleted', payload: unknown) {
    this.server.emit('matiere:' + action, payload);
  }

  emitNoteChange(action: 'created' | 'updated' | 'deleted', payload: unknown) {
    this.server.emit('note:' + action, payload);
  }

  emitCreneauChange(action: 'created' | 'updated' | 'deleted', payload: unknown) {
    this.server.emit('creneau:' + action, payload);
  }

  emitSalleChange(action: 'created' | 'updated' | 'deleted', payload: unknown) {
    this.server.emit('salle:' + action, payload);
  }
}
