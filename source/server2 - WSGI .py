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
    path = environ.get('PATH_INFO', '/').lstrip('/')

    # Vérifie si le chemin correspond à un fichier statique
    if path.startswith(('assets/', 'styles/', 'code/')):
        return serve_static_file(environ, start_response, path)

    if not path or path.endswith('.py'):
        if not path:
            path = 'test1.py'  # Page par défaut si aucune page n'est spécifiée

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

httpd = make_server('localhost', 8051, application)
print("Serving on port 8051...")
httpd.serve_forever()