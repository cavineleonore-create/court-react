const jsonServer = require('json-server');

const server = jsonServer.create();
const router = jsonServer.router('src/models/db.json');

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

server.use('/users', (_request, response) => response.sendStatus(404));

server.post('/login', (request, response) => {
  const { username, password } = request.body || {};

  if (
    typeof username !== 'string' ||
    typeof password !== 'string' ||
    username.length > 150 ||
    password.length > 1024
  ) {
    return response.status(400).json({ message: 'Identifiants manquants ou invalides.' });
  }

  const user = router.db.get('users').find({ username }).value();
  const authenticated = user?.password === password;

  if (!authenticated) {
    return response.status(401).json({ authenticated: false });
  }

  return response.status(200).json({
    authenticated: true,
    user: { id: user.id, username: user.username },
  });
});

server.use(router);

server.listen(3001, '127.0.0.1', () => {
  console.log('API JSON Server disponible sur http://127.0.0.1:3001');
});
