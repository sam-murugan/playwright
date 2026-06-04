import { test, expect } from '../BaseTests'
import HomePage from '../../../model/pages/HomePage'
import ProductListPage from '../../../model/pages/ProductListPage'
import ProductDetailPage from '../../../model/pages/ProductDetailPage'
import CartPage from '../../../model/pages/CartPage'
import getTestCredentials from '../../../model/components/data/LoginUserData'
import LoginFlyout from '../../../model/components/account/LoginFlyout'

test.describe('SCA Smoke Tests', () => {
  test(
    'Login, search headlight, add first product to cart, verify order summary',
    {
      tag: '@smoke',
    },
    async ({ open }) => {
      const credentials = getTestCredentials()

      // 1. Login to dev
      const homePage = await test.step('Login to SCA', async () => {
        const page = await open(HomePage)
        const loginFlyout = await page.clickSignInClub()
        await page.waitForDomLoaded()
        await loginFlyout.setEmail(credentials.email)
        await loginFlyout.setPassword(credentials.password)
        expect(await loginFlyout.isLoginButtonEnabled()).toBe(true)
        await loginFlyout.clickLogin()
        return page
      })

      // Close flyout if it doesn't close automatically after login
      await test.step('Close login flyout', async () => {
        const loginFlyoutCloseable = new LoginFlyout(homePage.getPage, homePage)
        await homePage.waitForDomLoaded(4000)
        await loginFlyoutCloseable.closeLoginFlyout()
      })

      // 2. Search headlight
      await test.step('Search for headlight', async () => {
        const productListPage = new ProductListPage(homePage.getPage)
        await productListPage.searchForProduct('headlight')
      })

      // 3. Click first product in results
      await test.step('Click first product in results', async () => {
        const productListPage = new ProductListPage(homePage.getPage)
        await productListPage.clickFirstProduct()
      })

      // 4. On PDP, click add to cart
      await test.step('Add product to cart', async () => {
        const productDetailPage = new ProductDetailPage(homePage.getPage)
        await productDetailPage.addToCart()
      })

      // 5. View cart
      await test.step('Navigate to cart', async () => {
        const cartPage = new CartPage(homePage.getPage)
        await cartPage.navigateToCart()
      })

      // 6. Optional popup: click 'I understand'
      await test.step('Dismiss popup if present', async () => {
        const cartPage = new CartPage(homePage.getPage)
        await cartPage.dismissUnderstandPopup()
      })

      // 7. Check order summary
      await test.step('Verify order summary', async () => {
        const cartPage = new CartPage(homePage.getPage)
        const summaryText = await cartPage.getOrderSummaryText()
        expect(summaryText.length).toBeGreaterThan(0)
      })
    },
  )
})
