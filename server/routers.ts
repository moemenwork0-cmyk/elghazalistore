import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  products: router({
    list: publicProcedure.query(async () => {
      return await db.getAllProducts();
    }),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getProductById(input.id);
    }),
    getByCategory: publicProcedure.input(z.object({ categoryId: z.number() })).query(async ({ input }) => {
      return await db.getProductsByCategory(input.categoryId);
    }),
    create: adminProcedure.input(z.object({
      name: z.string(),
      description: z.string().optional(),
      categoryId: z.number(),
      price: z.number(),
      stock: z.number(),
      image: z.string().optional(),
      images: z.array(z.string()).optional(),
    })).mutation(async ({ input }) => {
      return await db.createProduct(input);
    }),
    update: adminProcedure.input(z.object({
      id: z.number(),
      name: z.string().optional(),
      description: z.string().optional(),
      categoryId: z.number().optional(),
      price: z.number().optional(),
      stock: z.number().optional(),
      image: z.string().optional(),
      images: z.array(z.string()).optional(),
    })).mutation(async ({ input }) => {
      const { id, ...data } = input;
      return await db.updateProduct(id, data);
    }),
    delete: adminProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      return await db.deleteProduct(input.id);
    }),
  }),

  categories: router({
    list: publicProcedure.query(async () => {
      return await db.getAllCategories();
    }),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getCategoryById(input.id);
    }),
    create: adminProcedure.input(z.object({
      name: z.string(),
      description: z.string().optional(),
      image: z.string().optional(),
    })).mutation(async ({ input }) => {
      return await db.createCategory(input);
    }),
    update: adminProcedure.input(z.object({
      id: z.number(),
      name: z.string().optional(),
      description: z.string().optional(),
      image: z.string().optional(),
    })).mutation(async ({ input }) => {
      const { id, ...data } = input;
      return await db.updateCategory(id, data);
    }),
    delete: adminProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      return await db.deleteCategory(input.id);
    }),
  }),

  offers: router({
    list: publicProcedure.query(async () => {
      return await db.getAllOffers();
    }),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getOfferById(input.id);
    }),
    create: adminProcedure.input(z.object({
      title: z.string(),
      description: z.string().optional(),
      discountPercentage: z.number(),
      productIds: z.array(z.number()).optional(),
      isActive: z.boolean().optional(),
      startDate: z.date().optional(),
      endDate: z.date().optional(),
    })).mutation(async ({ input }) => {
      return await db.createOffer(input);
    }),
    update: adminProcedure.input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      discountPercentage: z.number().optional(),
      productIds: z.array(z.number()).optional(),
      isActive: z.boolean().optional(),
      startDate: z.date().optional(),
      endDate: z.date().optional(),
    })).mutation(async ({ input }) => {
      const { id, ...data } = input;
      return await db.updateOffer(id, data);
    }),
    delete: adminProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      return await db.deleteOffer(input.id);
    }),
  }),

  cart: router({
    getItems: protectedProcedure.query(async ({ ctx }) => {
      return await db.getCartItems(ctx.user.id);
    }),
    addItem: protectedProcedure.input(z.object({
      productId: z.number(),
      quantity: z.number().min(1),
    })).mutation(async ({ ctx, input }) => {
      return await db.addToCart(ctx.user.id, input.productId, input.quantity);
    }),
    updateItem: protectedProcedure.input(z.object({
      productId: z.number(),
      quantity: z.number().min(1),
    })).mutation(async ({ ctx, input }) => {
      return await db.updateCartItem(ctx.user.id, input.productId, input.quantity);
    }),
    removeItem: protectedProcedure.input(z.object({
      productId: z.number(),
    })).mutation(async ({ ctx, input }) => {
      return await db.removeFromCart(ctx.user.id, input.productId);
    }),
    clear: protectedProcedure.mutation(async ({ ctx }) => {
      return await db.clearCart(ctx.user.id);
    }),
  }),

  orders: router({
    create: protectedProcedure.input(z.object({
      items: z.array(z.object({
        productId: z.number(),
        quantity: z.number(),
        price: z.number(),
      })),
      subtotal: z.number(),
      total: z.number(),
      customerName: z.string(),
      customerPhone: z.string(),
      customerAddress: z.string(),
      notes: z.string().optional(),
    })).mutation(async ({ ctx, input }) => {
      const order = await db.createOrder({
        userId: ctx.user.id,
        ...input,
      });
      for (const item of input.items) {
        const product = await db.getProductById(item.productId);
        if (product) {
          const newStock = Math.max(0, product.stock - item.quantity);
          await db.updateProductStock(item.productId, newStock);
        }
      }
      await db.clearCart(ctx.user.id);
      return order;
    }),
    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getOrderById(input.id);
    }),
    getUserOrders: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserOrders(ctx.user.id);
    }),
    getAllOrders: adminProcedure.query(async () => {
      return await db.getAllOrders();
    }),
    updateStatus: adminProcedure.input(z.object({
      id: z.number(),
      status: z.enum(["pending", "completed", "cancelled"]),
    })).mutation(async ({ input }) => {
      return await db.updateOrder(input.id, { status: input.status });
    }),
  }),
});

export type AppRouter = typeof appRouter;
