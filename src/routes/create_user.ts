import { z } from 'zod';
import { FastifyTypedInstance } from '../type_provider';

export const createUser = (app: FastifyTypedInstance) => {
  app.post(
    '/singup',
    {
      schema: {
        tags: ['User'],
        description: 'Create a new user',
        response: {
          201: z.null().describe('User created successfully'),
          400: z.object({
            data: z
              .object({ message: z.string() })
              .or(z.array(z.object({ message: z.string() }))),
          }),
        },
        body: z.object({
          name: z.string().min(2).max(100).describe('Name of the user'),
          email: z.email().describe('Email of the user'),
          password: z.string().min(6).max(100).describe('Password of the user'),
        }),
      },
    },
    async (request, reply) => {
      try {
        const { name, email, password } = request.body;
        console.log({ name, email, password });
        reply.status(201).send();
      } catch (err) {
        reply.status(400).send({ data: { message: 'Error creating user' } });
      }
    },
  );
};
