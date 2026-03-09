-- Add DELETE policy for shop_orders table to allow authenticated users to delete orders
CREATE POLICY "shop_orders_delete_auth" ON "public"."shop_orders"
FOR DELETE
TO authenticated
USING (true);
