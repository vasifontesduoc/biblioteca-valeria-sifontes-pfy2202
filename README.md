# 📚 Lecturas para Todos

Este es mi proyecto para la Evaluación Final Transversal de Desarrollo Frontend II (PFY2202).

La idea es ayudar a la biblioteca "Lecturas para Todos" a ver sus préstamos de forma más ordenada, porque con más libros y más usuarios se les estaba complicando llevarlo a mano. La app no tiene login: entras directo al inicio. Además, solo muestra información; no se pueden crear, editar ni borrar datos.

## Qué se puede hacer

- **Inicio:** un resumen con cuántos libros hay, cuántas copias están prestadas o disponibles y cuántos préstamos están atrasados.
- **Libros:** se filtran por género y se muestran máximo 10 por género. En cada libro sale el título, el autor y el ISBN, cuántas copias están prestadas y cuántas disponibles, y quién tiene cada copia.
- **Usuarios:** la lista de usuarios con los libros que tienen prestados, y un buscador.
- **Detalle de un usuario:** sus libros (título, autor e ISBN), con la fecha de préstamo, la fecha de devolución y si está al día, atrasado o devuelto.

## Con qué lo hice

- React con Vite
- Tailwind CSS para los estilos y para que se vea bien en el celular
- React Router para las páginas
- Redux Toolkit para el estado (el género elegido, los libros cargados, los usuarios y la búsqueda)
- MSW para simular el backend, con REST y GraphQL (con Apollo Client)
- Jest y React Testing Library para las pruebas unitarias
- Cypress para las pruebas end to end

## El backend simulado

Todo el backend es mock y está en `src/mocks/handlers.js`.

Por **REST** se pide el catálogo:
- `GET /api/generos`
- `GET /api/libros?genero=novela` (devuelve máximo 10 libros)
- `GET /api/usuarios`

Por **GraphQL** se piden los préstamos, que son los que conectan libros con usuarios:
- `ResumenBiblioteca`: los números del inicio
- `PrestamosDeLibros`: quién tiene cada libro
- `PrestamosActivosPorUsuario`: qué libros tiene cada usuario
- `PrestamosDeUsuario`: el detalle de los préstamos de un usuario

## Cómo correrlo

Necesitas tener Node.js instalado.

```bash
git clone https://github.com/vasifontesduoc/biblioteca-valeria-sifontes-pfy2202.git
cd biblioteca-valeria-sifontes-pfy2202
npm install
npm run dev
```

La app se abre en `http://localhost:3000`.

## Pruebas

### Unitarias (Jest + React Testing Library)

```bash
npm test -- --coverage
```

Son 53 pruebas y pasan todas. La cobertura me dio **99.58%** (se pedía más de 70%). Están en `src/__tests__/` y prueban la API REST, las consultas GraphQL, Redux, los componentes y cada página, incluido lo que pasa cuando una API falla.

### End to end (Cypress)

Se necesitan dos terminales. En la primera:

```bash
npm run dev
```

En la segunda:

```bash
npm run cy:run
```

Son 6 pruebas que recorren la app como lo haría un usuario: el inicio, el filtro por género, pasar de un libro al usuario que lo tiene, la lista de usuarios con el buscador, las páginas que no existen y la vista en celular.

Para medir la cobertura de estas pruebas, en la primera terminal hay que usar `npm run dev:cobertura` en vez de `npm run dev`. Al terminar, Cypress muestra la tabla. Me dio **91.81%** (se pedía más de 50%).

### Linter

```bash
npm run lint
```

## Cómo está organizado

```
src/
├── components/   piezas reutilizables (tarjeta de libro, tabla de préstamos, filtro, mensajes)
├── pages/        Inicio, Libros, Usuarios, detalle de usuario y página 404
├── store/        Redux
├── graphql/      cliente Apollo y consultas
├── services/     llamadas REST
├── mocks/        datos y backend simulado
├── routes/       rutas de la app
├── layouts/      header, menú y footer
├── utils/        fechas y búsqueda sin tildes
└── __tests__/    pruebas unitarias
cypress/e2e/      pruebas end to end
```
