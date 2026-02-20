-- Insert sample colours data
INSERT INTO colours (sku, name, palette_id, hex, rgb_r, rgb_g, rgb_b, lab_l, lab_a, lab_b, lrv, finish, tags, active, sort_order) VALUES
('HEM-W001', 'Arctic White', 1, '#F8F8F6', 248, 248, 246, 97.4, -0.3, 0.8, 92, 'matte', '["Whites","Neutrals"]', true, 1),
('HEM-W002', 'Warm Linen', 1, '#EDE8DC', 237, 232, 220, 91.8, 0.5, 6.1, 80, 'matte', '["Whites","Neutrals","Warm"]', true, 2),
('HEM-W003', 'Pale Stone', 1, '#D9D4C7', 217, 212, 199, 84.3, 0.3, 5.9, 69, 'matte', '["Neutrals","Greys"]', true, 3),
('HEM-B001', 'Nordic Sky', 2, '#BFCFE3', 191, 207, 227, 81.5, -2.2, -10.2, 62, 'matte', '["Blues"]', true, 1),
('HEM-B002', 'Coastal Blue', 2, '#7FA3C8', 127, 163, 200, 64.4, -4.1, -19.6, 36, 'satin', '["Blues"]', true, 2),
('HEM-B003', 'Ocean Deep', 2, '#3D6FA3', 61, 111, 163, 45.0, -5.2, -31.5, 16, 'matte', '["Blues"]', true, 3),
('HEM-G001', 'Morning Sage', 3, '#C2CDB0', 194, 205, 176, 80.5, -7.0, 10.6, 60, 'matte', '["Greens"]', true, 1),
('HEM-G002', 'Sage Whisper', 3, '#A3B898', 163, 184, 152, 72.1, -9.7, 11.2, 47, 'matte', '["Greens"]', true, 2),
('HEM-G003', 'Fern Green', 3, '#5C8050', 92, 128, 80, 50.0, -18.8, 17.6, 20, 'satin', '["Greens"]', true, 3)
ON CONFLICT (sku) DO NOTHING;
