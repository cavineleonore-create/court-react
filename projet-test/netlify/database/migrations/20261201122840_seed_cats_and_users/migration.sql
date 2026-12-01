-- Données initiales reprises de src/models/db.json
INSERT INTO "cats" ("id", "nom", "niveau", "image", "rarete", "est_capturer") VALUES
  (2, 'Vibing ', 90, '/vibe-cat.gif', 'Ultra Rare', false),
  (3, 'Big Cat', 35, '/big-cat.gif', 'Super Rare', false),
  (5, 'Banane Cat', 100, '/banane-cat.gif', 'Ultra Rare', true),
  (6, 'Eating Cat', 100, '/eating-cat.gif', 'Ultra Rare', true),
  (7, 'Dance Cat', 15, '/dance-cat.gif', 'Commun', true),
  (8, 'Dancing Cat', 50, '/dancing-cat.gif', 'Ultra Rare', false),
  (9, 'Fighting Cat', 20, '/fight-cat.gif', 'Rare', false),
  (10, 'Laughing Cat', 100, '/laughing-cat.gif', 'Rare', true),
  (11, 'Maxwell Cat', 99, '/maxwell-cat.gif', 'Ultra Rare', false),
  (12, 'Oiia Cat', 80, '/oiia-cat.gif', 'Ultra Rare', true),
  (13, 'Patting Cat', 40, '/patting-cat.gif', 'Commun', false),
  (14, 'Popping Cat', 70, '/popping-cat.gif', 'Super Rare', false),
  (15, 'Screaming Cat', 48, '/screaming-cat.gif', 'Super Rare', false),
  (16, 'Standing Cat', 5, '/standing-cat.gif', 'Rare', false),
  (18, 'Happy Cat', 1, '/happy-cat.gif', 'Rare', true),
  (19, 'potiron', 99, '/fight-cat.gif', 'Ultra Rare', true);
--> statement-breakpoint
SELECT setval(pg_get_serial_sequence('cats', 'id'), (SELECT MAX("id") FROM "cats"));
--> statement-breakpoint
INSERT INTO "users" ("id", "username", "password_hash") VALUES
  (1, 'thecat', '9d185acd6940f2797f2acb444ed1aa73:eb7eb2331da710485098d689cffb74ad43f53a329b8b232e4587baa6be641a0f92902a08eb25bb0321bb8279bb0ef7038bf22f65290fdae437c6cdda15ca05c3');
--> statement-breakpoint
SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT MAX("id") FROM "users"));
