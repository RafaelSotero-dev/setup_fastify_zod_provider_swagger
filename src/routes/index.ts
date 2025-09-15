import { FastifyInstance } from 'fastify';
import { createUser } from './create_user';

export const routes = (app: FastifyInstance) => {
  createUser(app);
};
