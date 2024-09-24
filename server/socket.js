const defaultSocketResponseHandler = (socket) => {
    socket.on("data", (data) => {
        request = JSON.stringify(data.toString());
        logger.info(request);
        socket.write("HTTP/1.1 200 OK\r\n");
        socket.write("\r\n");
        socket.end();
      });
}


export { defaultSocketResponseHandler };