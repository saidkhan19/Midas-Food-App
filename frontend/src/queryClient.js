import { QueryClient } from "@tanstack/react-query";

import { menuItemQuery } from "../utils/queries";

export const queryClient = new QueryClient();

queryClient.prefetchQuery(menuItemQuery);
