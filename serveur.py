import http.server
import socket

# choisir un port et indiquer l'IP du serveur
ipv4 = socket.gethostbyname(socket.gethostname())
port = 80
address=(ipv4, port)

# le serveur
server = http.server.HTTPServer
# Le gestionnaire fonctionne avec l'interface de scripts CGI
handler = http.server.CGIHTTPRequestHandler
# Les scripts seront dans le répertoire racine directement
handler.cgi_directories=["/", "/game"]

httpd = server(address, handler)

print(f"\n \n Serveur démarré sur le PORT {port} de l'addresse ip : {ipv4} (Pour accéder au jeu, tapez \"localhost/index.py\")")

httpd.serve_forever()