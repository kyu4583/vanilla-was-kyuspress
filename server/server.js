import net from "net";
function initServer(port, socketHandler, callback, ...callbackArgs) {
  const server = net.createServer(socketHandler);
  return new Promise((resolve) => {
    server.listen(port, () => {
      callback(...callbackArgs);
      resolve(server);
    });
  });
}

export { initServer };
