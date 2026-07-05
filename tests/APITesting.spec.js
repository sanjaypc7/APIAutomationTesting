const { test, expect } = require('@playwright/test');
const ProductsAPI = require('../POM/ProductsAPI');
const details = JSON.parse(JSON.stringify(require('../utils/Details.json')))
const { generateEmail, generatePass } = require('../UniquePassAndUse');

test('API 1: Get All Products List', async ({ request }) => {
  const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.getAllProducts();
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
})

test('API 2: Get All Brands List', async ({ request }) => {
  const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.getAllbrandLists();
  const body = await response.json();
  expect(body.responseCode).toBe(200);
  expect(body.brands.length).toBeGreaterThan(0);
})

test('API 3: POST To All Products List', async ({ request }) => {
  const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.postToAllProductsList();
  const body = await response.json();
  expect(body.responseCode).toBe(405);
  expect(body.message).toBe('This request method is not supported.');
})

test('API 4: PUT To All Brands List', async ({ request }) => {
  const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.putToAllBrandList();
  const body = await response.json();
  expect(body.responseCode).toBe(405);
  expect(body.message).toBe('This request method is not supported.');
})

test('API 11: Create User Account', async ({ request }) => {

  const productsAPI = new ProductsAPI(request);
  const userData = {
    name: details.name,
    email: generateEmail(),
    password: generatePass(),
    title: details.title,
    birth_date: details.birth_date,
    birth_month: details.birth_month,
    birth_year: details.birth_year,
    firstname: details.firstname,
    lastname: details.lastname,
    company: details.company,
    address1: details.address1,
    address2: details.address2,
    country: details.country,
    zipcode: details.zipcode,
    state: details.state,
    city: details.city,
    mobile_number: details.mobile_number
  };
  const response = await productsAPI.createUserAccout(userData);
  const body = await response.json();
  expect(body.responseCode).toBe(201);
  expect(body.message).toBe('User created!');
});
