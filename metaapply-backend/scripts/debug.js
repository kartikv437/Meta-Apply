'use strict';

const axios = require('axios');

const STRAPI_URL   = 'https://strapi-backend.azurewebsites.net';
const STRAPI_TOKEN = 'ce2dabaf5086466cfc34209ba33dc8082c8c24578c85a94ff009b61d6e485f885a608aa71988a236b2b0b7693d81fd16f4cf278239e6131b3dc20635992163dd9817e008493c3897443daa031730c2f704349e7caac95396d069a39d1f97a609f54d9d2a42106bb6fc175c89b05228374102a32deb71d165bcdf5674d8832c53';

const headers = { Authorization: `Bearer ${STRAPI_TOKEN}` };

(async () => {
  // Check what the files API actually returns
  const res = await axios.get(`${STRAPI_URL}/api/upload/files`, {
    headers,
    params: { 'pageSize': 3, 'page': 1 },
  });

  const files = res.data;
  console.log('Total returned in one call:', files.length);
  console.log('\nFirst file structure:');
  console.log(JSON.stringify(files[0], null, 2));

  console.log('\nSecond file:');
  console.log(JSON.stringify(files[1], null, 2));

  // Check if there's a total count header or meta
  console.log('\nResponse headers:', res.headers['x-total-count'] || 'no x-total-count header');
})();