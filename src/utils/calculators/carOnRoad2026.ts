export type CarVehicleType =
  | 'passenger_under_9' // Ô tô chở người từ 9 chỗ trở xuống
  | 'pickup_van' // Xe bán tải / Tải VAN (mức trước bạ = 60% xe con)
  | 'battery_ev'; // Ô tô điện chạy pin (0% lệ phí trước bạ lần đầu)

export type CarRegistrationRegion =
  | 'hanoi' // Hà Nội (Khu vực I - trước bạ 12%, biển số 14.000.000đ)
  | 'hcmc' // TP. Hồ Chí Minh (Khu vực I - trước bạ 10%, biển số 14.000.000đ)
  | 'high_tax_province' // Tỉnh/TP áp trần trước bạ 12% ngoài Khu vực I (vd: Hải Phòng, Quảng Ninh, Cần Thơ...)
  | 'other_province'; // Tỉnh/TP khác thuộc Khu vực II (trước bạ 10%, biển số 140.000đ)

export type CarOwnerType = 'individual' | 'organization';

export interface CarOnRoadInput {
  /** Giá niêm yết hoặc giá tính lệ phí trước bạ của Bộ Tài chính (VNĐ) */
  listedPrice: number;
  /** Ưu đãi giảm giá trực tiếp từ đại lý (VNĐ) - chỉ giảm tiền thanh toán thực tế, không giảm giá tính trước bạ */
  dealerDiscount?: number;
  vehicleType: CarVehicleType;
  region: CarRegistrationRegion;
  ownerType?: CarOwnerType;
  /** Bao gồm bảo hiểm vật chất thân xe tự nguyện (~1.5% giá trị xe) */
  includeHullInsurance?: boolean;
  /** Tùy chỉnh tỷ lệ bảo hiểm vật chất thân xe (mặc định 0.015 = 1.5%) */
  hullInsuranceRate?: number;
}

export interface CarFeeLineItem {
  key: string;
  labelVi: string;
  labelEn: string;
  amount: number;
  noteVi: string;
  noteEn: string;
}

export interface CarOnRoadResult {
  listedPrice: number;
  dealerDiscount: number;
  actualCarPayment: number;
  registrationFeeRate: number;
  registrationFee: number;
  licensePlateFee: number;
  roadMaintenanceFee: number;
  inspectionFee: number;
  compulsoryInsuranceFee: number;
  hullInsuranceFee: number;
  totalRegistrationCost: number;
  totalOnRoadPrice: number;
  breakdown: CarFeeLineItem[];
}

/**
 * Tỷ lệ lệ phí trước bạ lần đầu năm 2026 (Nghị định 10/2022/NĐ-CP & Nghị định 51/2025/NĐ-CP)
 */
function getRegistrationFeeRate(
  vehicleType: CarVehicleType,
  region: CarRegistrationRegion
): number {
  if (vehicleType === 'battery_ev') {
    return 0; // 0% đến hết ngày 28/02/2027
  }

  const basePassengerRate =
    region === 'hanoi' || region === 'high_tax_province' ? 0.12 : 0.1;

  if (vehicleType === 'pickup_van') {
    return Number((basePassengerRate * 0.6).toFixed(4)); // 7.2% hoặc 6.0%
  }

  return basePassengerRate;
}

/**
 * Lệ phí cấp mới giấy đăng ký kèm biển số ô tô năm 2026 (Thông tư 155/2025/TT-BTC)
 * Khu vực I (Hà Nội, TP.HCM): 14.000.000 VNĐ | Khu vực II (Tỉnh/TP khác): 140.000 VNĐ
 */
function getLicensePlateFee(region: CarRegistrationRegion): number {
  return region === 'hanoi' || region === 'hcmc' ? 14_000_000 : 140_000;
}

/**
 * Phí sử dụng đường bộ 12 tháng (xe dưới 9 chỗ: cá nhân 1.560.000đ/năm, tổ chức 2.160.000đ/năm)
 */
function getRoadMaintenanceFee(ownerType: CarOwnerType): number {
  return ownerType === 'organization' ? 2_160_000 : 1_560_000;
}

/**
 * Bảo hiểm TNDS bắt buộc 1 năm đã bao gồm 10% VAT (Thông tư 04/2021/TT-BTC & Nghị định 67/2023/NĐ-CP)
 */
function getCompulsoryInsuranceFee(vehicleType: CarVehicleType): number {
  if (vehicleType === 'pickup_van') {
    return 1_026_300; // Xe bán tải / Van chở hàng
  }
  return 480_700; // Xe chở người dưới 6 chỗ không kinh doanh (xe 7-9 chỗ: 873.400đ)
}

export function calculateCarOnRoad2026(input: CarOnRoadInput): CarOnRoadResult {
  const listedPrice = Math.max(0, Math.round(input.listedPrice));
  const dealerDiscount = Math.min(listedPrice, Math.max(0, Math.round(input.dealerDiscount ?? 0)));
  const ownerType: CarOwnerType = input.ownerType ?? 'individual';
  const hullInsuranceRate = input.hullInsuranceRate ?? 0.015;

  const actualCarPayment = listedPrice - dealerDiscount;

  // Lệ phí trước bạ luôn tính trên giá niêm yết (bảng giá tính LPTB của Bộ Tài chính)
  const registrationFeeRate = getRegistrationFeeRate(input.vehicleType, input.region);
  const registrationFee = Math.round(listedPrice * registrationFeeRate);

  const licensePlateFee = getLicensePlateFee(input.region);
  const roadMaintenanceFee = getRoadMaintenanceFee(ownerType);
  const inspectionFee = 90_000; // Lệ phí cấp giấy chứng nhận kiểm định (xe mới miễn kiểm định lần đầu)
  const compulsoryInsuranceFee = getCompulsoryInsuranceFee(input.vehicleType);
  const hullInsuranceFee = input.includeHullInsurance
    ? Math.round(listedPrice * hullInsuranceRate)
    : 0;

  const totalRegistrationCost =
    registrationFee +
    licensePlateFee +
    roadMaintenanceFee +
    inspectionFee +
    compulsoryInsuranceFee +
    hullInsuranceFee;

  const totalOnRoadPrice = actualCarPayment + totalRegistrationCost;

  const ratePercentDisplay = `${(registrationFeeRate * 100).toFixed(1).replace(/\.0$/, '').replace('.', ',')}%`;

  const breakdown: CarFeeLineItem[] = [
    {
      key: 'actualCarPayment',
      labelVi: 'Giá xe thực tế sau ưu đãi',
      labelEn: 'Net Vehicle Price After Discount',
      amount: actualCarPayment,
      noteVi: dealerDiscount > 0 ? 'Đã trừ ưu đãi đại lý' : 'Theo giá niêm yết',
      noteEn: dealerDiscount > 0 ? 'Includes dealer discount' : 'Listed retail price',
    },
    {
      key: 'registrationFee',
      labelVi: `Lệ phí trước bạ (${ratePercentDisplay})`,
      labelEn: `Registration Fee (${ratePercentDisplay})`,
      amount: registrationFee,
      noteVi:
        input.vehicleType === 'battery_ev'
          ? 'Miễn 100% lệ phí trước bạ lần đầu cho ô tô điện chạy pin'
          : 'Tính trên giá niêm yết theo biểu thuế hiện hành',
      noteEn:
        input.vehicleType === 'battery_ev'
          ? '0% first-time registration incentive for battery EVs'
          : 'Calculated on official listed price',
    },
    {
      key: 'licensePlateFee',
      labelVi: 'Lệ phí cấp biển số (Thông tư 155/2025)',
      labelEn: 'License Plate Issuance Fee (2026)',
      amount: licensePlateFee,
      noteVi:
        input.region === 'hanoi' || input.region === 'hcmc'
          ? 'Khu vực I (Hà Nội & TP.HCM): 14.000.000đ'
          : 'Khu vực II (Các tỉnh/TP khác): 140.000đ',
      noteEn:
        input.region === 'hanoi' || input.region === 'hcmc'
          ? 'Region I (Hanoi & HCMC): 14,000,000 VND'
          : 'Region II (Other provinces): 140,000 VND',
    },
    {
      key: 'roadMaintenanceFee',
      labelVi: 'Phí bảo trì đường bộ (12 tháng)',
      labelEn: 'Road Maintenance Fee (12 Months)',
      amount: roadMaintenanceFee,
      noteVi: ownerType === 'organization' ? '180.000đ/tháng (Tổ chức)' : '130.000đ/tháng (Cá nhân)',
      noteEn:
        ownerType === 'organization'
          ? '180,000 VND/month (Corporate)'
          : '130,000 VND/month (Individual)',
    },
    {
      key: 'inspectionFee',
      labelVi: 'Lệ phí cấp sổ đăng kiểm',
      labelEn: 'Vehicle Inspection Certificate Fee',
      amount: inspectionFee,
      noteVi: 'Xe mới được miễn phí kiểm định kỹ thuật lần đầu',
      noteEn: 'New cars are exempt from initial technical inspection fee',
    },
    {
      key: 'compulsoryInsuranceFee',
      labelVi: 'Bảo hiểm TNDS bắt buộc (1 năm)',
      labelEn: 'Compulsory Civil Liability Insurance (1 Yr)',
      amount: compulsoryInsuranceFee,
      noteVi: 'Đã bao gồm 10% thuế GTGT',
      noteEn: 'Includes 10% VAT',
    },
  ];

  if (hullInsuranceFee > 0) {
    breakdown.push({
      key: 'hullInsuranceFee',
      labelVi: `Bảo hiểm vật chất thân xe (${(hullInsuranceRate * 100).toFixed(1).replace('.', ',')}%)`,
      labelEn: `Comprehensive Hull Insurance (${(hullInsuranceRate * 100).toFixed(1)}%)`,
      amount: hullInsuranceFee,
      noteVi: 'Tự nguyện (thường bắt buộc nếu mua xe trả góp ngân hàng)',
      noteEn: 'Optional (usually required for bank-financed purchases)',
    });
  }

  return {
    listedPrice,
    dealerDiscount,
    actualCarPayment,
    registrationFeeRate,
    registrationFee,
    licensePlateFee,
    roadMaintenanceFee,
    inspectionFee,
    compulsoryInsuranceFee,
    hullInsuranceFee,
    totalRegistrationCost,
    totalOnRoadPrice,
    breakdown,
  };
}
