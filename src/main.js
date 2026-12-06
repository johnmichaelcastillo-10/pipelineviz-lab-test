import { server, VERSION } from './server.js'

const port = Number(process.env.PORT ?? 3000) + 1
server.listen(port, () => console.log(`cart service ${VERSION} on :${port}`))
