-- ============================================================
-- VIEW FINDER — Seed Data
-- Run this AFTER schema.sql in Supabase SQL Editor
-- ============================================================

-- ── PROFILES ────────────────────────────────────────────────
insert into profiles (id, handle, name, role, avatar_url, bio, location, links) values
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'ayla.frames',
  'Ayla Demir',
  'photographer',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  'Street photographer based in Istanbul. Obsessed with fog and mirrors.',
  'Istanbul, TR',
  '[{"label":"Instagram","href":"https://instagram.com"},{"label":"Behance","href":"https://behance.net"},{"label":"500px","href":"https://500px.com"}]'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'kenji.otsu',
  'Kenji Otsu',
  'photographer',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  'Architecture, lines, light. Tokyo → everywhere.',
  'Tokyo, JP',
  '[{"label":"Website","href":"https://example.com"},{"label":"Instagram","href":"https://instagram.com"}]'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'mara.wild',
  'Mara Lindqvist',
  'photographer',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
  'Landscape & long exposure. Northern Europe. Slow photography.',
  'Stockholm, SE',
  '[{"label":"500px","href":"https://500px.com"},{"label":"Personal site","href":"https://example.com"}]'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567804',
  'june.roams',
  'June Park',
  'lover',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  'Weekend photo walker. Always looking for the next good view.',
  'Seoul, KR',
  '[{"label":"Instagram","href":"https://instagram.com"}]'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'diego.noir',
  'Diego Alvaro',
  'photographer',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'Cinematic street. Mostly Lisbon, sometimes Porto.',
  'Lisbon, PT',
  '[{"label":"Instagram","href":"https://instagram.com"},{"label":"Behance","href":"https://behance.net"}]'
);

-- ── PINS ────────────────────────────────────────────────────
insert into pins (id, title, city, country, lat, lng, description, timing, tags, author_id, cover_url) values
(
  'b1000000-0000-0000-0000-000000000001',
  'Galata Rooftop at Dusk',
  'Istanbul', 'Türkiye', 41.0256, 28.974,
  'The best rooftop to catch the minarets lit up across the horn. Arrive 45 minutes before sunset — the haze lifts and you get clean silhouettes against a pink sky.',
  'sunset',
  array['cityscape','architecture','skyline'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000002',
  'Shibuya Scramble from Above',
  'Tokyo', 'Japan', 35.6595, 139.7005,
  'Shoot from the Mag''s Park rooftop on the 8th floor. Long exposure at night turns the crowd into trails of light. Bring an ND filter.',
  'night',
  array['street','long-exposure','urban'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000003',
  'Lofoten Fjord, Hamnøy Bridge',
  'Lofoten', 'Norway', 67.9327, 13.1142,
  'The red fishing cabins with the jagged peaks behind — the classic Lofoten shot, but go at blue hour in winter. Fewer people, softer snow.',
  'blue',
  array['landscape','winter','nature'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000004',
  'Miradouro da Senhora do Monte',
  'Lisbon', 'Portugal', 38.7196, -9.1321,
  'The highest viewpoint in Lisbon. Best at sunrise — you''ll have it to yourself and the river catches a soft gold. Watch for pickpockets at dusk.',
  'sunrise',
  array['cityscape','skyline','golden'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000005',
  'Brooklyn Bridge from DUMBO',
  'New York', 'USA', 40.7033, -73.9881,
  'Washington Street framed by brick. Get there before 6am to avoid the crowds. Works any time but golden hour is unreal.',
  'golden',
  array['architecture','street','urban'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000006',
  'Reine Overlook Trail',
  'Reine', 'Norway', 67.9308, 13.0899,
  '30 minute hike up steep steps. The view at the top is the one on every Norway postcard — except better because you earned it.',
  'golden',
  array['landscape','hike','nature'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'https://images.unsplash.com/photo-1520769945061-0a448c463865?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000007',
  'Süleymaniye Mosque Courtyard',
  'Istanbul', 'Türkiye', 41.0162, 28.9639,
  'Mimar Sinan''s masterpiece. The courtyard at golden hour is a study in symmetry and warm stone. Go after afternoon prayer.',
  'golden',
  array['architecture','religion','symmetry'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000008',
  'Meiji Shrine Torii Path',
  'Tokyo', 'Japan', 35.6764, 139.6993,
  'Arrive at opening (6am). The forest swallows the city sound and the light comes through the cedars in beams. Monochrome heaven.',
  'sunrise',
  array['nature','religion','quiet'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000009',
  'Alfama Staircase Morning',
  'Lisbon', 'Portugal', 38.7128, -9.13,
  'Narrow stairs, laundry lines, tiles. Weekdays early, before the tram crowds. Shoot wide then tight.',
  'sunrise',
  array['street','architecture','detail'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'https://images.unsplash.com/photo-1528702748617-c64d49f918af?auto=format&fit=crop&w=1600&q=80'
),
(
  'b1000000-0000-0000-0000-000000000010',
  'Central Park Bow Bridge',
  'New York', 'USA', 40.7764, -73.972,
  'In fall, this is the single most photographed bridge in the city — for a reason. Sunrise is the only way to get it empty.',
  'sunrise',
  array['landscape','autumn','bridge'],
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1507941097613-9f2157b69235?auto=format&fit=crop&w=1600&q=80'
);

-- ── PHOTOS ──────────────────────────────────────────────────
insert into photos (id, pin_id, author_id, url, caption, ratio, likes_count, for_sale, price, license) values
-- Pin 1 Galata
(
  'c1000000-0000-0000-0000-000000000001',
  'b1000000-0000-0000-0000-000000000001',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1600&q=80',
  'Evening haze, the way I remember the city', '16:9', 842, true, 45, 'personal'
),
(
  'c1000000-0000-0000-0000-000000000002',
  'b1000000-0000-0000-0000-000000000001',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567804',
  'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1600&q=80',
  'First time here, breathless', '4:3', 312, false, null, null
),
(
  'c1000000-0000-0000-0000-000000000003',
  'b1000000-0000-0000-0000-000000000001',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'https://images.unsplash.com/photo-1602940659805-770d1b3b9911?auto=format&fit=crop&w=1600&q=80',
  'Bosphorus from above, blue hour', '9:16', 501, false, null, null
),
-- Pin 2 Shibuya
(
  'c1000000-0000-0000-0000-000000000004',
  'b1000000-0000-0000-0000-000000000002',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1600&q=80',
  '13 second exposure — the scramble becomes a river', '16:9', 2104, true, 80, 'commercial'
),
(
  'c1000000-0000-0000-0000-000000000005',
  'b1000000-0000-0000-0000-000000000002',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=1600&q=80',
  'Rainy night, neon reflections', '4:3', 1550, false, null, null
),
-- Pin 3 Lofoten
(
  'c1000000-0000-0000-0000-000000000006',
  'b1000000-0000-0000-0000-000000000003',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?auto=format&fit=crop&w=1600&q=80',
  '–12°C, no wind, no one around', '16:9', 3421, true, 120, 'commercial'
),
(
  'c1000000-0000-0000-0000-000000000007',
  'b1000000-0000-0000-0000-000000000003',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=80',
  'Northern lights over Hamnøy', 'pano', 4890, false, null, null
),
-- Pin 4 Lisbon
(
  'c1000000-0000-0000-0000-000000000008',
  'b1000000-0000-0000-0000-000000000004',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1600&q=80',
  'Rooftop gold', '4:3', 902, false, null, null
),
(
  'c1000000-0000-0000-0000-000000000009',
  'b1000000-0000-0000-0000-000000000004',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1600&q=80',
  'Tram 28 rolls past', '1:1', 610, true, 35, 'personal'
),
-- Pin 5 Brooklyn
(
  'c1000000-0000-0000-0000-000000000010',
  'b1000000-0000-0000-0000-000000000005',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&q=80',
  'Manhattan framed', '4:3', 1820, true, 65, 'commercial'
),
-- Pin 6 Reine
(
  'c1000000-0000-0000-0000-000000000011',
  'b1000000-0000-0000-0000-000000000006',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'https://images.unsplash.com/photo-1520769945061-0a448c463865?auto=format&fit=crop&w=1600&q=80',
  'Earned every pixel of this', '16:9', 2670, false, null, null
),
-- Pin 7 Suleymaniye
(
  'c1000000-0000-0000-0000-000000000012',
  'b1000000-0000-0000-0000-000000000007',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1600&q=80',
  'Courtyard symmetry', '1:1', 720, false, null, null
),
-- Pin 8 Meiji
(
  'c1000000-0000-0000-0000-000000000013',
  'b1000000-0000-0000-0000-000000000008',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80',
  'Beams of morning through cedar', '9:16', 1340, false, null, null
),
-- Pin 9 Alfama
(
  'c1000000-0000-0000-0000-000000000014',
  'b1000000-0000-0000-0000-000000000009',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'https://images.unsplash.com/photo-1528702748617-c64d49f918af?auto=format&fit=crop&w=1600&q=80',
  'Alfama waking up', '4:3', 430, false, null, null
),
-- Pin 10 Bow Bridge
(
  'c1000000-0000-0000-0000-000000000015',
  'b1000000-0000-0000-0000-000000000010',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1507941097613-9f2157b69235?auto=format&fit=crop&w=1600&q=80',
  'October in the park', '16:9', 2230, true, 55, 'commercial'
);

-- ── COMMENTS ────────────────────────────────────────────────
insert into comments (id, photo_id, author_id, body, parent_id) values
-- ph1
('d1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567804', 'Insane light here. What time did you shoot?', null),
('d1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567801', 'Right before sunrise — maybe 5:40am. Worth it.', 'd1000000-0000-0000-0000-000000000001'),
('d1000000-0000-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567805', 'Adding to my list. Tripod needed?', null),
-- ph4 Shibuya
('d1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000004', 'a1b2c3d4-e5f6-7890-abcd-ef1234567804', 'How many seconds was this exposure?', null),
('d1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000004', 'a1b2c3d4-e5f6-7890-abcd-ef1234567802', '13 seconds at f/11, ISO 100. ND1000 filter.', 'd1000000-0000-0000-0000-000000000004'),
-- ph6 Lofoten aurora
('d1000000-0000-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000007', 'a1b2c3d4-e5f6-7890-abcd-ef1234567804', 'This cannot be real. Stunning.', null),
('d1000000-0000-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000007', 'a1b2c3d4-e5f6-7890-abcd-ef1234567803', 'KP index was 4 that night. Got lucky.', 'd1000000-0000-0000-0000-000000000006');

-- ── ROUTES ──────────────────────────────────────────────────
insert into routes (id, title, description, city, duration, difficulty, timing, author_id, cover_url, likes_count) values
(
  'e1000000-0000-0000-0000-000000000001',
  'Istanbul Old City Photo Walk',
  'From Eminönü across the bridge, up through Galata, finishing on the rooftop for sunset. Three hours, all the classics.',
  'Istanbul', '3h', 'moderate', 'sunset',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1600&q=80',
  412
),
(
  'e1000000-0000-0000-0000-000000000002',
  'Tokyo Neon Night Loop',
  'Shibuya → Shinjuku → Golden Gai. Long lens, fast legs, tripod in the bag.',
  'Tokyo', '4h', 'moderate', 'night',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1600&q=80',
  890
),
(
  'e1000000-0000-0000-0000-000000000003',
  'Lofoten Winter Loop',
  'Two-day drive from Reine to Hamnøy with three stops. Snow chains, layers, patience.',
  'Lofoten', '2 days', 'hard', 'blue',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?auto=format&fit=crop&w=1600&q=80',
  1240
),
(
  'e1000000-0000-0000-0000-000000000004',
  'Lisbon at First Light',
  'Miradouros and tiled alleys before the city wakes. Easy pace, coffee stops.',
  'Lisbon', '2h', 'easy', 'sunrise',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1600&q=80',
  330
);

-- ── ROUTE STOPS ─────────────────────────────────────────────
insert into route_pins (route_id, pin_id, position) values
('e1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000007', 0),
('e1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 1),
('e1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000002', 0),
('e1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000008', 1),
('e1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000003', 0),
('e1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000006', 1),
('e1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000004', 0),
('e1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000009', 1);

-- ── EVENTS ──────────────────────────────────────────────────
insert into events (id, title, description, theme, city, lat, lng, pin_id, date, max_attendees, host_id, cover_url, visibility) values
(
  'f1000000-0000-0000-0000-000000000001',
  'Golden Hour at the Horn',
  'Meet at the ferry terminal, walk up to Galata for sunset. All levels welcome. Tripods optional.',
  'Cityscape · Golden hour',
  'Istanbul', 41.0256, 28.974,
  'b1000000-0000-0000-0000-000000000001',
  '2026-05-14T17:30:00Z', 20,
  'a1b2c3d4-e5f6-7890-abcd-ef1234567801',
  'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1600&q=80',
  'public'
),
(
  'f1000000-0000-0000-0000-000000000002',
  'Shibuya Long Exposure Night',
  'Technical walk covering neutral density, manual exposure, and crowd composition. Beginners welcome; we''ll share tripods.',
  'Street · Night',
  'Tokyo', 35.6595, 139.7005,
  'b1000000-0000-0000-0000-000000000002',
  '2026-05-22T20:00:00Z', 12,
  'a1b2c3d4-e5f6-7890-abcd-ef1234567802',
  'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=1600&q=80',
  'public'
),
(
  'f1000000-0000-0000-0000-000000000003',
  'Alfama at 6am',
  'Quiet walk through Alfama before anyone''s up. End with pastel de nata. Limited spots.',
  'Street · Sunrise',
  'Lisbon', 38.7128, -9.13,
  'b1000000-0000-0000-0000-000000000009',
  '2026-06-01T05:30:00Z', 8,
  'a1b2c3d4-e5f6-7890-abcd-ef1234567805',
  'https://images.unsplash.com/photo-1528702748617-c64d49f918af?auto=format&fit=crop&w=1600&q=80',
  'invite'
),
(
  'f1000000-0000-0000-0000-000000000004',
  'Lofoten Aurora Workshop',
  'Full weekend: aurora forecasting, field shooting, processing. Transport from Bodø included.',
  'Landscape · Aurora',
  'Lofoten', 67.9327, 13.1142,
  'b1000000-0000-0000-0000-000000000003',
  '2026-07-12T22:00:00Z', 6,
  'a1b2c3d4-e5f6-7890-abcd-ef1234567803',
  'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=80',
  'public'
);

-- ── EVENT ATTENDEES ──────────────────────────────────────────
insert into event_attendees (event_id, user_id) values
('f1000000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567801'),
('f1000000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567804'),
('f1000000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567805'),
('f1000000-0000-0000-0000-000000000002', 'a1b2c3d4-e5f6-7890-abcd-ef1234567802'),
('f1000000-0000-0000-0000-000000000002', 'a1b2c3d4-e5f6-7890-abcd-ef1234567804'),
('f1000000-0000-0000-0000-000000000003', 'a1b2c3d4-e5f6-7890-abcd-ef1234567805'),
('f1000000-0000-0000-0000-000000000003', 'a1b2c3d4-e5f6-7890-abcd-ef1234567804'),
('f1000000-0000-0000-0000-000000000004', 'a1b2c3d4-e5f6-7890-abcd-ef1234567803');
