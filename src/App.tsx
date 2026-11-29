/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SiteLayout } from './components/SiteLayout';
import { normalizePathname } from './data/calculatorsRegistry';
import { BankLoanPage } from './pages/BankLoanPage';
import { BhxhOneTimePage } from './pages/BhxhOneTimePage';
import { BmiCalculatorPage } from './pages/BmiCalculatorPage';
import { CompoundInterestPage } from './pages/CompoundInterestPage';
import { EvnElectricityPage } from './pages/EvnElectricityPage';
import { GrossNetPage } from './pages/GrossNetPage';
import { HomePage } from './pages/HomePage';
import { LunarCalendarPage } from './pages/LunarCalendarPage';
import { PitPage } from './pages/PitPage';
import { ShopeeFeePage } from './pages/ShopeeFeePage';
import { ThptScorePage } from './pages/ThptScorePage';
import { TikTokFeePage } from './pages/TikTokFeePage';
import { LanguageProvider } from './context/LanguageContext';
import { RouterProvider, useRouter } from './router/RouterContext';

function RouteView() {
  const { pathname } = useRouter();
  const route = normalizePathname(pathname);

  switch (route) {
    case '/':
      return <HomePage />;
    case '/tinh-luong-gross-sang-net/':
      return <GrossNetPage />;
    case '/tinh-thue-thu-nhap-ca-nhan/':
      return <PitPage />;
    case '/tinh-phi-ban-hang-shopee/':
      return <ShopeeFeePage />;
    case '/tinh-phi-san-tiktok-shop/':
      return <TikTokFeePage />;
    case '/tinh-lai-suat-vay-ngan-hang/':
      return <BankLoanPage />;
    case '/tinh-lai-suat-kep-online/':
      return <CompoundInterestPage />;
    case '/tinh-bao-hiem-xa-hoi-1-lan/':
      return <BhxhOneTimePage />;
    case '/tinh-tien-dien-sinh-hoat/':
      return <EvnElectricityPage />;
    case '/doi-ngay-duong-sang-am/':
      return <LunarCalendarPage />;
    case '/tinh-diem-xet-tot-nghiep-thpt/':
      return <ThptScorePage />;
    case '/tinh-chi-so-bmi-online/':
      return <BmiCalculatorPage />;
    default:
      return <HomePage />;
  }
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  return (
    <LanguageProvider initialLang="vi">
      <RouterProvider initialPath={initialPath}>
        <SiteLayout>
          <RouteView />
        </SiteLayout>
      </RouterProvider>
    </LanguageProvider>
  );
}
