# Student template

[![Coverage Status](https://coveralls.io/repos/github/nuutti14/test_project_28/badge.svg?branch=main)](https://coveralls.io/github/nuutti14/test_project_28?branch=main)

## Purpose of this repository

This is a project template for students participating in Software Testing course
at Tampere University.

The repository only contains the source code that is under testing, `package.json` skeleton
and LICENSE file.

Source code folder contains a separate license file that must **NOT** be removed under any circumstances!
Removing this license file directly violates terms and conditions of the software under testing.
Individuals who remove or modify the license file will also carry the consequences.

## Setup repo and run tests

Run these in the project root:

First install dependecies:
```
npm ci
```
Plain mocha tests:
```
npm run test:cli
```
Tests with mochawesome report:
```
npm run test
```
Tests with coverage:
```
npm run coverage
```

