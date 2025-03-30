# Projet Prison of knowledge


## Présentation  
Notre projet est un jeu qui permet à la fois de tester sa culture générale sur différents thèmes dont l’art, tout en profitant d’une introduction amusante présentant des personnages étonnants !


## Installation  
- Clonez le dépôt


## Modules à installer
- http.server
- wsgiref.simple_server
- os
- mimetypes
- urllib.parse
- json
- datetime
- cgi


## Utilisation
- Via un IDE Python tel que Spyder, exécuter le fichier main.py
- Ouvrir un navigateur (Chrome, Firefox...)
- Dans la barre d'adresse du navigateur, entrer : localhost/index.py
- Profitez du jeu ! :)


## Description détaillée (s'y référer en cas de bug pour connaitre le comportement attendu)
Lorsque le joueur entre dans le jeu, il se retrouve face à un questionnaire lui demandant son nom, son age, l'accord qui le désigne (=genre) ainsi que
son estimation de sa propre culture générale.
Après avoir envoyé le formulaire, un popup s'affiche et lui confirme les données qu'il a entré précédent. Puis, la phrase énygmatique "Voulez vous tester cette culture générale ?" apparait. 
Si le joueur répond oui, il est transporté vers la page map.py, sinon, le programme fait mine de planter et le renvoie tout de même à la prochaine page (eh oui il est têtu ^^ )

La page map.py se présente sous la forme d'un monde ouvert dans lequel le joueur incarne un petit personnage qui peut se déplacer sur la terre. Une carte réduite (minimap) lui indique la zone autour de lui. 
Pour se déplacer, il doit utiliser soit les **touche ZQSD**, soit les **flèches directionnelles**. La minimap est masquable en appuyant sur **M**.

Après avoir suivi le chemin qui se présente à lui, le joueur rencontre un autre personnage qui évolue lui aussi tranquillement. Lorsque le joueur s'approche de lui, ce dernier s'arrête et une bulle apparait au dessus du joueur. Il est désormais possible de parler à ce personnage en appuyant sur
la touche **Espace**. Le dialogue s'engage alors, ce personnage s'appelle Platon et il explique au joueur l'objectif qu'il doit accomplir dans ce monde. Il devra trouver une certaine Livia Des Fontaines qui lui fera passer un test de culture générale. Le joueur peut répondre au personnage lorsque celui ci a fini de parler en **cliquant** sur les propositions de réponse à sa disposition ou en appuyant sur les **touches 1, 2 et 3** (croissant du haut vers le bas). Si jamais un personnage rencontré raconte une tirade un peu trop longue au goût du joueur, il peut lui demander d'accélérer son propos en **cliquant** directement n'importe où dans la zone de dialogue.

Après avoir compris qu'il doit chercher la fameuse Livia des Fontaines, le joueur explore son environnement. Quatre zones sont à sa disposition. 

- La forêt au nord-ouest où se trouve la dite Samia Axolotiti. Même si sa manière de parler n'est pas toujours très claire, le joueur comprend avec un peu de mal que Livia des Fontaines se situerai plus à l'est.

- La colline-montagne au sud. Le joueur y rencontre le vieux Gustin, qui tient beaucoup à son chapeau apparement. Celui ci nous indique que Livia se trouverait dans le village au nord ouest. Mais lorsque le joueur lui reparle, il a déjà oublié sa dernière conversation et indique un lieu completement différent ! Son information n'a pas l'air d'une grande fiabilité...

- Le labyrinthe végétal à l'est. Le joueur aimerait bien y accéder mais l'entrée semble barrée par un gros buisson...

- Le village au nord est. C'est là que se trouve un certain Félix, proclamé maire du village par défaut vu qu'il est son seul habitant ! Après avoir été questionné, celui ci apprend au joueur que Livia Des Fontaines se situe derrière le fameux labyrinthe à l'est. Il lui propose même de lui prêter ses cisailles pour dégager l'accès ! 
Le joueur accepte et s'empresse donc d'aller couper le buisson. 
/!\ les cisailles n'apparaissent pas (encore) visuelement, mais une fois que Félix a accepté de les prêter, le joueur les a bien en sa possession. Il lui faut intéragir avec le buisson (**espace**) puis décider de le couper. Il se peut ici qu'un bug se produise, voir "Bugs qui pourraient survenir"

Le joueur s'engage donc dans le labyrinthe. Si il ne se perd pas, il réussi à sortir et découvre un peu plus à l'est une autre maison cachée devant laquelle se situe la fameuse Livia des Fontaines ! Il lui parle et accepte son défi de culture générale. 

Il est ammené à la page "boss3.py". Là, il peut choisir un thème pour son questionnaire. Il a à sa disposition des questions d'art, d'histoire, de science ou des trois à la fois ! L'objectif est maintenant de réussir dix niveaux. Attention, le joueur ne doit pas faire plus de 3 fautes dans un même niveau, sinon, c'est retour à la case départ ! Si le joueur parvient à accéder au dixième niveau, il a gagné: des feux d'artifices apparaissent et on lui propose de rejouer.


[Commandes secretes] ^^ : 
- Si le joueur souhaite quitter le dialogue alors que le personnage parle, il peut utiliser la touche **échap** pour couper court à la discussion (utile aussi si jamais un bug se produit).
- Pour courir sur la carte, il est possible d'appuyer sur **CTRL** (contrôle) en même temps que d'avancer. Le joueur peut même aller encore plus vite en maintenant à la fois **SHIFT (majuscule) et CTRL** ! Cela lui permet avec un peu d'effort de traverser les murs et d'explorer les endroits inaccessibles auparavant.
- Pour zoomer ou dézoomer sur la minimap, il est possible d'appuyer sur **+ et -**.
- Pour zoomer ou dézoomer la vue principale, on peut maintenir la touche **CTRL** tout en appuyant sur **+ ou -**.


## Bugs connus qui pourraient survenir
- Lorsque le joueur se colle un peu trop à certains murs ou à certains personnage (surtout le buisson), il arrive qu'il disparaisse complètement. Ce bug est difficile à résoudre et est du à la physique du jeu utilisée (physique matter). Il est conseillé de parler aux personnages à une distance résonnable, particulièrement avec le buisson. Ce bug peut aussi s'appliquer aux personnages qui se déplacent. 
Si jamais le joueur disparait ou si un des personnages importants disparait, alors, il faut **actualiser la page**. Normalement, la position du joueur est sauvegardée (position d'il y a 3 secondes) cependant, l'épisode des cisailles ne l'es pas. Il faudra donc reparler à Félix pour réobtenir les cisailles et dégager la voie du labyrinthe.
- Il est arrivé qu'au clic des boutons du thème du défi de culture générale, le joueur se retrouve sur une page "Internal server error". Ce n'est pas très grave, il suffit de **revenir en arrière** (boss3.py) et de resélectionner ce thème ou un autre. Si le problème persiste, renouvellez les fichiers du jeu.


## Technologies utilisées
Python 3.10 et les serveurs WSGI 
HTML 5 /CSS 3
JavaScript et la librairie opensource Phaser


## Auteurs
- Samia Gawhari
- Olivia Fuentes
- Gustin Chapellas-Bordas
- Augustin Durand--Lagarrigue (dit Félix)
- Platon Kibalov


## Licence
Ce projet est sous licence GNU - voir le fichier licence.txt pour plus d’informations.  
   