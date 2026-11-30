-- ====================================================================
-- TANTUKALA DESIGNS - SEED DATA
-- Authentic handcrafted collections, artisan profiles, and products
-- ====================================================================

-- 1. CATEGORIES
INSERT INTO categories (id, name, slug, description, image_url, sort_order) VALUES
('c1111111-1111-1111-1111-111111111111', 'Artisanal Dupattas & Stoles', 'artisanal-dupattas-stoles', 'Hand-painted Tussar silk and linen-silk stoles featuring Kachni & Bharni Mithila motifs, sacred fish, banyan groves, and jharokha arches.', '/media/p/birdcage-1.jpg', 1),
('c2222222-2222-2222-2222-222222222222', 'Heritage Handloom Sarees', 'heritage-handloom-sarees', 'Heirloom handwoven Tussar and silk-cotton drapes hand-painted by master Mithila artists with ceremonial elephant and lotus borders.', '/media/p/saree-1.jpg', 2),
('c3333333-3333-3333-3333-333333333333', 'Madhubani Art Panels', 'madhubani-art-panels', 'Sacred Mithila textile tapestries, hoop artworks, and Kalpavriksha studies rendered with fine bamboo nibs and earth pigments.', '/media/p/elephant-2.jpg', 3),
('c4444444-4444-4444-4444-444444444444', 'Living & Interior Craft', 'living-interior-textiles', 'Hand-painted woven bamboo winnowing platters (Soop), carved wooden folk-fauna coasters, and artisanal tabletop heirlooms.', '/media/p/sikki-1.jpg', 4)
ON CONFLICT (slug) DO NOTHING;

-- 2. COLLECTIONS
INSERT INTO collections (id, title, slug, subtitle, description, editorial_story, image_url, is_featured, sort_order) VALUES
('b1111111-1111-1111-1111-111111111111', 'Vriksha & Jharokha Stoles', 'madhubani-reverie', 'Sacred Groves & Temple Arches on Silk', 'Hand-painted Tussar and Kora linen-silk stoles depicting banyan trees, jackfruit clusters, and flying parakeets in moss, ochre, and clay.', 'Each stole in this capsule is painted freehand on unbleached handloom silk and linen. Using fine nibs and natural mineral washes, our artists render the Vriksha (Sacred Tree) and traditional Jharokha domes with thousands of parallel Kachni strokes.', '/media/p/bird-stole-2.jpg', true, 1),
('b2222222-2222-2222-2222-222222222222', 'Matsya Riverine Silks', 'sujni-kantha-whispers', 'Sacred Fish & Flowing Waters', 'Monumental Kachni fish motifs swimming across warm peach, moss pistachio, and raw kora tussar silk drapes.', 'In Mithila cosmology, the Matsya (sacred fish) embodies auspicious flow, abundance, and eternal movement. Our artisans hand-draw every scale and ripple on featherlight wild Tussar silk finished with hand-knotted raw fringes.', '/media/p/peach-fish-2.jpg', true, 2),
('b3333333-3333-3333-3333-333333333333', 'Gaja-Kamal Bridal & Ceremonial', 'kutch-nomad-weaves', 'Hand-Painted Sarees & Lotus Mandalas', 'Ceremonial sarees and textile yardages adorned with sacred elephants, blooming lotus ponds, and checked Mithila pallus.', 'Created collaboratively in our atelier over weeks of patient brush and nib work, these ceremonial drapes celebrate the royal Airavata elephant and the thousand-petaled Kamal lotus.', '/media/p/saree-1.jpg', true, 3),
('b4444444-4444-4444-4444-444444444444', 'Earthy Home & Bamboo Craft', 'bela-block-chronicle', 'Hand-Painted Bamboo Soop & Wood Tableware', 'Woven bamboo winnowing platters and solid wood coaster sets hand-painted with folk fauna and blossoming trees.', 'Extending Mithila brushwork beyond wearable textiles, our artisans transform woven bamboo platters and seasoned wood squares into functional art objects for warm, earthy interiors.', '/media/p/sikki-1.jpg', true, 4)
ON CONFLICT (slug) DO NOTHING;

-- 3. ARTISAN STORIES
INSERT INTO artisan_stories (id, name, slug, craft_specialty, village_region, state, experience_years, bio, quote, portrait_image, is_featured, sort_order) VALUES
('a1111111-1111-1111-1111-111111111111', 'Radhika Devi', 'radhika-devi', 'Master Gaja-Kamal Saree & Silk Painter', 'Jitwarpur Village, Madhubani', 'Bihar', 32, 'Radhika began learning Mithila brushwork at age eight under her grandmother’s watchful eye. Over three decades, she has mentored over 60 women artisans in our collective, specializing in ceremonial Gaja-Kamal elephant sarees and multi-artisan lotus mandalas on raw Tussar silk.', 'When my brush touches the silk, it does not merely draw a line — it carries the prayers and songs of our courtyard into the cloth.', '/media/p/saree-1.jpg', true, 1),
('a2222222-2222-2222-2222-222222222222', 'Aarav & The Mural Guild', 'govindbhai-khatri', 'Kalpavriksha Muralist & Bamboo Craft Master', 'Ranti & Darbhanga', 'Bihar', 19, 'Leading our architectural mural and natural-fiber workshops, Aarav and our young master guild bring traditional Kalpavriksha Tree of Life compositions to terracotta walls, hand-plaited bamboo Soop platters, and carved wood tableware.', 'Whether on an earthen clay wall, a woven bamboo basket, or a silk stole, the Tree of Life reminds us that roots and branches belong to one breath.', '/media/p/mural-1.jpg', true, 2),
('a3333333-3333-3333-3333-333333333333', 'Parvati Paswan', 'parvati-paswan', 'Kachni Linework & Matsya Silk Master', 'Benipatti, Madhubani', 'Bihar', 28, 'Renowned for her extraordinary freehand nib drawing and rhythmic Kachni cross-hatching, Parvati creates our signature Matsya (Sacred Fish) and Jharokha parakeet stoles on gossamer Tussar and Kora silk.', 'We draw the fish because it knows the river intimately. We draw the lotus because it rises untouched from the mire. Our art is our offering to life.', '/media/p/tracing-1.jpg', true, 3)
ON CONFLICT (slug) DO NOTHING;

-- 4. JOURNAL POSTS
INSERT INTO journal_posts (id, title, slug, excerpt, content, cover_image, author, reading_time, category, is_published) VALUES
('j1111111-1111-1111-1111-111111111111', 'The Living Brush: How Freehand Kachni Nib Work Brings Tussar Silk to Life', 'living-thread-handloom-longevity', 'Inside our Mithila studio where fine metal nibs, bamboo twigs, and mineral pigments transform unbleached handloom silk into wearable poetry.', 'A machine prints uniformity; an artisan breathes soul into every millimeter of silk. When you hold a Tantukala hand-painted Tussar stole, you are holding days of meditative focus, freehand nib strokes, and centuries of living Mithila iconography.', '/media/p/tracing-1.jpg', 'Tantukala Archive', '6 min read', 'Textile Philosophy', true),
('j2222222-2222-2222-2222-222222222222', 'From Earthen Clay Walls to Silk Drapes: The Kalpavriksha Tree of Life', 'sacred-geometry-madhubani', 'Tracing the journey of the sacred Tree of Life from terracotta courtyard murals to our Vriksha & Twin Parrots linen-silk stoles.', 'Historically, Mithila art began on freshly plastered terracotta-clay walls of village courtyards (Kohbar and Aripan) during weddings and harvest festivals. Even today, our studio artists paint monumental white-and-ochre Kalpavriksha trees directly onto warm clay walls to honor that ancestral lineage.', '/media/p/mural-1.jpg', 'Tantukala Curatorial', '8 min read', 'Craft Heritage', true)
ON CONFLICT (slug) DO NOTHING;

-- 5. SITE SETTINGS
INSERT INTO site_settings (key, value, description) VALUES
('general', '{"brand_name": "Tantukala Designs", "tagline": "Where Heritage Becomes Art", "support_phone": "+91 93199 27100", "support_email": "care@tantukaladesigns.com", "currency": "INR", "currency_symbol": "₹"}', 'General store information'),
('shipping', '{"free_shipping_threshold": 4999, "standard_shipping_rate": 199, "express_shipping_rate": 450, "estimated_days_min": 3, "estimated_days_max": 7}', 'Shipping calculation rules'),
('banner', '{"is_active": true, "message": "Complimentary Pan-India Shipping on Curated Orders Above ₹4,999 • Authentic Hand-Painted Heirlooms", "link": "/shop"}', 'Header top banner announcement')
ON CONFLICT (key) DO NOTHING;
