# DeckMaker

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.1.7.

## Development server

Este proyecto utiliza **Nx**. Para ejecutar el servidor de desarrollo, utiliza:

```bash
npm start
```
o
```bash
npx nx serve
```

Una vez que el servidor esté funcionando, abre tu navegador en `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias alguno de los archivos fuente.

> [!NOTE]
> El comando estándar `ng serve` no funcionará directamente porque este es un espacio de trabajo de Nx que utiliza `project.json` en lugar de `angular.json`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Security

This project implements several security best practices to protect the application and its users:

- **SSR Hardening**: The Express server uses `helmet` to set secure HTTP headers, including a strict Content Security Policy (CSP) that allows assets from Scryfall while blocking potential XSS.
- **Rate Limiting**: Protection against brute-force and Denial-of-Service (DoS) attacks using `express-rate-limit`.
- **Parameter Pollution Protection**: Uses `hpp` to prevent HTTP Parameter Pollution attacks.
- **Environment Management**: Secure loading of sensitive configuration from `.env` files using `dotenv`.
- **Dependency Security**: Regular audits are performed to ensure all dependencies are up to date and free of known vulnerabilities.

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

