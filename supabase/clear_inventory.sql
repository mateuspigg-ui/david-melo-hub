-- =============================================
-- LIMPAR TODOS OS ITENS DO ALMOXARIFADO
-- Execute este SQL no Supabase SQL Editor
-- Dashboard > SQL Editor > New query > Colar > Run
-- =============================================

-- 1. Deletar fotos dos itens
DELETE FROM public.inventory_item_photos;

-- 2. Deletar movimentações de estoque
DELETE FROM public.stock_movements;

-- 3. Desvincular itens dos eventos (manter reservas, só remove o link)
UPDATE public.event_inventory_items SET inventory_item_id = NULL;

-- 4. Deletar todos os itens de estoque
DELETE FROM public.inventory_items;

-- Verificação
SELECT 'Itens restantes: ' || COUNT(*)::text FROM public.inventory_items;
SELECT 'Fotos restantes: ' || COUNT(*)::text FROM public.inventory_item_photos;
SELECT 'Movimentações restantes: ' || COUNT(*)::text FROM public.stock_movements;
