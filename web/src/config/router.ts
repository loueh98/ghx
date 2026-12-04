import type { QueryClient } from "@tanstack/react-query"
import { createRouter } from "@tanstack/react-router"
import { queryClient } from "@/config/query"
import { routeTree } from "@/routeTree.gen"

export const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: "intent",
  defaultViewTransition: true,
  scrollRestoration: true,
})

export type RouterContext = {
  queryClient: QueryClient
}

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
