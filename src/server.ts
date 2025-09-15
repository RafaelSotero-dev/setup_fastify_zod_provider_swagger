import { fastify } from 'fastify';
import { fastifyCors } from '@fastify/cors';
import {
  hasZodFastifySchemaValidationErrors,
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { fastifySwagger } from '@fastify/swagger';
import { fastifySwaggerUi } from '@fastify/swagger-ui';
import { routes } from './routes';

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyCors, { origin: '*' });

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Fastify + Zod + Swagger Example',
      description: 'A simple example of Fastify with Zod and Swagger',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform,
});

app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
});

app.setErrorHandler((error, request, reply) => {
  console.log(error);
  if (error.code === 'FST_ERR_CTP_INVALID_JSON_BODY') {
    reply.status(400).send({ data: { message: 'Invalid Request!' } });
  }

  if (hasZodFastifySchemaValidationErrors(error)) {
    const validations = error.validation.map((err, idx) => {
      return { message: `${idx + 1}:. ${err.message}!` };
    });
    console.log(validations);
    return reply.status(400).send({ data: validations });
  }
});

app.register(routes);

app.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }

  console.log(`Server listening at ${address}`);
});
