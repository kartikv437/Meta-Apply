import type { Core } from '@strapi/strapi';

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: [
        "http://localhost:3000",
        "https://next-frontend-hwa6c8h5cbhgfkh2.centralindia-01.azurewebsites.net",
        "https://staging.metaapply.io",
        "https://metaapply.io",
        "http://next-frontend-staging-eageb7g7eze6arg8.centralindia-01.azurewebsites.net"
      ],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      headers: '*',
      credentials: true,
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
