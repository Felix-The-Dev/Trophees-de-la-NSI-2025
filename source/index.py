import cgi
print("Content-type: text/html; charset=UTF-8\n")

html = """
<!DOCTYPE html>
<html lang="fr">
<head>
	<meta charset="UTF-8">
	<title> Ma page </title>
    <script src="source/code/code.js"></script>
</head>
<body>
	<h1> Bienvenue</h1>
	<form method="post" action="resultats.py">
    	<p>
			<input type="text" name="username">
			<input type="text" name="age">
    		<input type="submit" value="Envoyer">
		</p>
    </form>
</body>
</html>
"""

print(html)