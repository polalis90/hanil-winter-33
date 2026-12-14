CREATE TABLE forest_presence (token TEXT PRIMARY KEY, party TEXT NOT NULL, room INTEGER NOT NULL, state TEXT NOT NULL, seen INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX forest_lookup ON forest_presence (party,room,seen);
--> statement-breakpoint
CREATE INDEX forest_age ON forest_presence (seen);
