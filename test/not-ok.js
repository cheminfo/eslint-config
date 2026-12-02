'use strict';

import { fileURLToPath } from 'node:url';
// Wrong import name order and missing node: protocol.
import { join, dirname } from 'path';

import notExistPackage from 'not-exist';

import '/absolute/path';

import notExistLocal from './not_exist.js';

console.log('abc');

let a;

var x = 'b';
var x;

x = {
  useless: 'quotes',
};

let y = 1,
  z;

function A() {
  this.x = 1;
}

['a', 'b', 'c'].reduce((previous, current) => {
  previous[current] = true;
  return previous;
});

function destructuring(parameters) {
  const { a, b } = parameters;
  return a + b * parameters.b;
}

const dir = dirname(fileURLToPath(import.meta.url));
