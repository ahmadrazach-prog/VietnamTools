/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SiteLayout } from './components/SiteLayout';
import { LanguageProvider } from './context/LanguageContext';
import { normalizePathname } from './data/calculatorsRegistry';
import { AcBtuPage } from './pages/AcBtuPage';
import { AgeCalculatorPage } from './pages/AgeCalculatorPage';
import { DateDiffPage } from './pages/DateDiffPage';
import { HouseConstructionPage } from './pages/HouseConstructionPage';
import { PasswordGeneratorPage } from './pages/PasswordGeneratorPage';
import { TextTransformPage } from './pages/TextTransformPage';
import { WordCounterPage } from './pages/WordCounterPage';
import { BankLoanPage } from './pages/BankLoanPage';
import { BhxhOneTimePage } from './pages/BhxhOneTimePage';
import { BmiCalculatorPage } from './pages/BmiCalculatorPage';
import { CarOnRoadPage } from './pages/CarOnRoadPage';
import { ChinaImportPage } from './pages/ChinaImportPage';
import { CompoundInterestPage } from './pages/CompoundInterestPage';
import { DiscountCalcPage } from './pages/DiscountCalcPage';
import { EvnElectricityPage } from './pages/EvnElectricityPage';
import { GpaCalculatorPage } from './pages/GpaCalculatorPage';
import { GrossNetPage } from './pages/GrossNetPage';
import { HomePage } from './pages/HomePage';
import { LunarCalendarPage } from './pages/LunarCalendarPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { NumberToWordsPage } from './pages/NumberToWordsPage';
import { PitPage } from './pages/PitPage';
import { PregnancyCalcPage } from './pages/PregnancyCalcPage';
import { RealEstateTaxPage } from './pages/RealEstateTaxPage';
import { SavingsInterestPage } from './pages/SavingsInterestPage';
import { ShopeeFeePage } from './pages/ShopeeFeePage';
import { ThptScorePage } from './pages/ThptScorePage';
import { TikTokFeePage } from './pages/TikTokFeePage';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsOfUsePage,
} from './pages/TrustPages';
import { VietQrPage } from './pages/VietQrPage';
import { RouterProvider, useRouter } from './router/RouterContext';

export function RouteView() {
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
    case '/tinh-gia-lan-banh-o-to/':
      return <CarOnRoadPage />;
    case '/tinh-thue-chuyen-nhuong-nha-dat/':
      return <RealEstateTaxPage />;
    case '/tinh-gia-nhap-hang-trung-quoc/':
      return <ChinaImportPage />;
    case '/doc-so-thanh-chu/':
      return <NumberToWordsPage />;
    case '/tinh-lai-suat-tiet-kiem/':
      return <SavingsInterestPage />;
    case '/tinh-tuoi-thai-ngay-du-sinh/':
      return <PregnancyCalcPage />;
    case '/tinh-diem-trung-binh-mon/':
      return <GpaCalculatorPage />;
    case '/tinh-chiet-khau-phan-tram/':
      return <DiscountCalcPage />;
    case '/tao-ma-qr-ngan-hang/':
      return <VietQrPage />;
    case '/chuyen-chu-thuong-sang-chu-hoa/':
      return <TextTransformPage />;
    case '/dem-so-tu-online/':
      return <WordCounterPage />;
    case '/tinh-tuoi-online/':
      return <AgeCalculatorPage />;
    case '/tinh-so-ngay-giua-hai-ngay/':
      return <DateDiffPage />;
    case '/tinh-cong-suat-dieu-hoa/':
      return <AcBtuPage />;
    case '/tinh-chi-phi-xay-nha/':
      return <HouseConstructionPage />;
    case '/tao-mat-khau-ngau-nhien/':
      return <PasswordGeneratorPage />;
    case '/gioi-thieu/':
      return <AboutPage />;
    case '/chinh-sach-bao-mat/':
      return <PrivacyPolicyPage />;
    case '/dieu-khoan-su-dung/':
      return <TermsOfUsePage />;
    case '/lien-he/':
      return <ContactPage />;
    default:
      return <NotFoundPage />;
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
