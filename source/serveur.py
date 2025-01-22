import http.server
import socket

# choisir un port et indiquer l'IP du serveur
ipv4 = socket.gethostbyname(socket.gethostname())
port = 80
address=("", port)

# le serveur
server = http.server.HTTPServer
# Le gestionnaire fonctionne avec l'interface de scripts CGI
handler = http.server.CGIHTTPRequestHandler
# Les scripts seront dans le répertoire racine directement
handler.cgi_directories=["/"]

httpd = server(address, handler)

print(f"\n \n Serveur démarré sur le PORT {port} de l'addresse ip : {ipv4} (Pour accéder au jeu, tapez \"localhost/index.py\")")

httpd.serve_forever()



# def launch_serveur(localhost=True):
#     # choisir un port et indiquer l'IP du serveur
#     ipv4 = socket.gethostbyname(socket.gethostname())
#     port = 80
    
#     if localhost:
#         access = "\"localhost/index.py\""
#         address=("", port)
#     else:
#         access = f"\"{ipv4}:{80}/index.py\""
#         address=(ipv4, port)
        
    
#     # le serveur
#     server = http.server.HTTPServer
#     # Le gestionnaire fonctionne avec l'interface de scripts CGI
#     handler = http.server.CGIHTTPRequestHandler
#     # Les scripts seront dans le répertoire racine et dans game
#     handler.cgi_directories=["/game", "/"]
    
#     httpd = server(address, handler)
    
#     print(f"\n \n Serveur démarré sur le PORT {port} de l'addresse ip : {ipv4} (Pour accéder au jeu, tapez {access})")
    
#     httpd.serve_forever()
    
    
# launch_serveur(localhost=True)