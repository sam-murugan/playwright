import { Page } from '@playwright/test';
import { defineTest } from '../../core/testWrapper';
import { user } from '../../flows/entry';
import { env } from '../../config/env';


defineTest(
    {
        id: "TC_REBEL_001",
        module: "cart",
        feature: "click_and_collect_checkout_flow",
        brand: ["rebel"],
        tags: ["regression"],
        steps: [
            "open_homepage",
            "login",
            "search_plu",
            "verify_search_suggestions",
            "open_pdp",
            "add_to_cart",
            "verify_cart_popup",
            "go_to_cart",
            "verify_cart",
            "click_and_collect",
            "checkout_navigation",
            "back_navigation_validation"
        ]
    },

    async (page: Page) => {

    const session = user(page, "rebel")
    .openHomePage(env.baseUrl)
    .loginAsUser("Dev_Rebel-AU@4mrubuea.mailosaur.net", "Password__1");

     await session.execute();
  }
);
