from wsgiref.simple_server import make_server
import os
import mimetypes

def serve_static_file(environ, start_response, path):
    try:
        with open(path, 'rb') as f:
            content = f.read()
        content_type, _ = mimetypes.guess_type(path)
        if content_type is None:
            content_type = 'application/octet-stream'
        start_response('200 OK', [('Content-Type', content_type)])
        return [content]
    except FileNotFoundError:
        start_response('404 Not Found', [('Content-Type', 'text/plain')])
        return [b'File not found']

def application(environ, start_response):
    path = environ.get('PATH_INFO', '/source').lstrip('/')

    # Vérifie si le chemin correspond à un fichier statique (css, js, images...)
    _, ext = os.path.splitext(path)
    if ext not in {".py"}:
        return serve_static_file(environ, start_response, path)


    if not path or path.endswith('.py'):
        if not path:
            path = 'index.py'  # Page par défaut si aucune page n'est spécifiée

        module_name = path.replace('.py', '').replace(os.sep, '.')
        if os.path.exists(module_name + '.py'):
            module = __import__(module_name)
            response = module.app(environ, start_response)
            return response
        else:
            start_response('404 Not Found', [('Content-Type', 'text/plain')])
            return [b'Page not found']
    else:
        start_response('404 Not Found', [('Content-Type', 'text/plain')])
        return [b'Page not found']
    
port = 80
httpd = make_server('localhost', port, application)
print(f"Serveur lancé sur le port {port} Pour accéder au jeu : localhost/index.py ou localhost")
httpd.serve_forever()

