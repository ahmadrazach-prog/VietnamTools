export type CarVehicleType = 'passenger_under_9' | 'pickup_van' | 'battery_ev';
export type CarRegion = 'hanoi' | 'hcm' | 'other';

export interface CarOnRoadInput {
  listedPrice: number; // Giá niêm yết (VNĐ)
  dealerDiscount: number; // Ưu đãi giảm giá đại lý (VNĐ)
  vehicleType: CarVehicleType;
  region: CarRegion;
  evZeroRegFee: boolean; // Áp dụng ưu đãi 0% trước bạ cho xe điện chạy pin
  includeHullInsurance: boolean; // Bảo hiểm vật chất thân xe (1,5%)
}

export interface CarOnRoadResult {
  listedPrice: number;
  dealerDiscount: number;
  effectiveCarPrice: number; // Giá mua thực tế sau ưu đãi
  registrationFeeRate: number; // %
  registrationFee: number; // Lệ phí trước bạ
  licensePlateFee: number; // Phí cấp biển số
  roadMaintenanceFee: number; // Phí bảo trì đường bộ 1 năm
  inspectionFee: number; // Phí đăng kiểm
  civilLiabilityInsurance: number; // BH TNDS bắt buộc (đã gồm VAT)
  hullInsuranceRate: number; // 1.5% nếu chọn
  hullInsurance: number; // BH vật chất thân xe
  totalFeesAndTaxes: number; // Tổng phí & thuế lăn bánh
  totalOnRoadPrice: number; // Tổng giá lăn bánh
  feeSharePercent: number; // Tỷ trọng thuế phí trên tổng lăn bánh
}

export const CAR_CONSTANTS_2026 = {
  PLATE_FEE_BIG_CITY: 20_000_000, // Hà Nội & TP.HCM
  PLATE_FEE_PROVINCE: 1_000_000, // Tỉnh/TP khác
  ROAD_FEE_INDIVIDUAL_UNDER_9: 1_560_000, // 130.000 đ/tháng × 12 tháng
  ROAD_FEE_PICKUP: 2_160_000, // 180.000 đ/tháng × 12 tháng
  INSPECTION_FEE: 90_000, // Phí cấp giấy chứng nhận kiểm định (Thông tư 55)
  CIVIL_INSURANCE_UNDER_9: 480_700, // 437.000 đ + 10% VAT
  HULL_INSURANCE_RATE: 1.5, // 1.5% giá trị xe
};

export function calculateCarOnRoad2026(input: CarOnRoadInput): CarOnRoadResult {
  const listedPrice = Math.max(0, Math.round(input.listedPrice));
  const dealerDiscount = Math.max(0, Math.min(listedPrice, Math.round(input.dealerDiscount)));
  const effectiveCarPrice = Math.max(0, listedPrice - dealerDiscount);

  let registrationFeeRate = 10;
  if (input.vehicleType === 'passenger_under_9') {
    registrationFeeRate = input.region === 'hanoi' ? 12 : 10;
  } else if (input.vehicleType === 'pickup_van') {
    registrationFeeRate = input.region === 'hanoi' ? 7.2 : 6;
  } else if (input.vehicleType === 'battery_ev') {
    registrationFeeRate = input.evZeroRegFee ? 0 : input.region === 'hanoi' ? 12 : 10;
  }

  // Lệ phí trước bạ tại Việt Nam tính trên giá tính lệ phí trước bạ (giá niêm yết của Bộ Tài chính)
  const registrationFee = Math.round(listedPrice * (registrationFeeRate / 100));

  const licensePlateFee =
    input.region === 'hanoi' || input.region === 'hcm'
      ? CAR_CONSTANTS_2026.PLATE_FEE_BIG_CITY
      : CAR_CONSTANTS_2026.PLATE_FEE_PROVINCE;

  const roadMaintenanceFee =
    input.vehicleType === 'pickup_van'
      ? CAR_CONSTANTS_2026.ROAD_FEE_PICKUP
      : CAR_CONSTANTS_2026.ROAD_FEE_INDIVIDUAL_UNDER_9;

  const inspectionFee = CAR_CONSTANTS_2026.INSPECTION_FEE;
  const civilLiabilityInsurance = CAR_CONSTANTS_2026.CIVIL_INSURANCE_UNDER_9;

  const hullInsuranceRate = input.includeHullInsurance ? CAR_CONSTANTS_2026.HULL_INSURANCE_RATE : 0;
  const hullInsurance = input.includeHullInsurance
    ? Math.round(effectiveCarPrice * (CAR_CONSTANTS_2026.HULL_INSURANCE_RATE / 100))
    : 0;

  const totalFeesAndTaxes =
    registrationFee +
    licensePlateFee +
    roadMaintenanceFee +
    inspectionFee +
    civilLiabilityInsurance +
    hullInsurance;

  const totalOnRoadPrice = effectiveCarPrice + totalFeesAndTaxes;
  const feeSharePercent = totalOnRoadPrice > 0 ? (totalFeesAndTaxes / totalOnRoadPrice) * 100 : 0;

  return {
    listedPrice,
    dealerDiscount,
    effectiveCarPrice,
    registrationFeeRate,
    registrationFee,
    licensePlateFee,
    roadMaintenanceFee,
    inspectionFee,
    civilLiabilityInsurance,
    hullInsuranceRate,
    hullInsurance,
    totalFeesAndTaxes,
    totalOnRoadPrice,
    feeSharePercent,
  };
}
