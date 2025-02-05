from wsgiref.simple_server import make_server
import socket
import os
import importlib.util

def load_module_from_file(file_path):
    # Charger dynamiquement un module Python à partir d'un fichier
    module_name = os.path.splitext(os.path.basename(file_path))[0]
    spec = importlib.util.spec_from_file_location(module_name, file_path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

def simple_app(environ, start_response):
    path = environ.get('PATH_INFO', '/').lstrip('/')
    if path and os.path.exists(path):
        try:
            module = load_module_from_file(path)
            if hasattr(module, 'handle_request'):
                status = '200 OK'
                headers = [('Content-type', 'text/html; charset=utf-8')]
                start_response(status, headers)
                return [module.handle_request(environ)]
        except Exception as e:
            status = '500 Internal Server Error'
            headers = [('Content-type', 'text/plain; charset=utf-8')]
            start_response(status, headers)
            return [f"Internal Server Error: {str(e)}".encode('utf-8')]

    status = '404 Not Found'
    headers = [('Content-type', 'text/plain; charset=utf-8')]
    start_response(status, headers)
    return [b"404 Not Found"]

def launch_serveur(localhost=True):
    ipv4 = socket.gethostbyname(socket.gethostname())
    port = 8051

    if localhost:
        access = "\"localhost:8051\""
        address = ("", port)
    else:
        access = f"\"{ipv4}:{port}\""
        address = (ipv4, port)

    httpd = make_server(address[0], address[1], simple_app)

    print(f"\n\n Serveur démarré sur le PORT {port} de l'adresse IP : {ipv4} (Pour accéder au jeu, tapez {access})")

    httpd.serve_forever()

launch_serveur(localhost=True)